import { useEffect, useRef, useState } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.mjs?url";
import { Loader2, AlertTriangle } from "lucide-react";

GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfViewer({ src }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;

    const render = async () => {
      setStatus("loading");

      try {
        const pdf = await getDocument({ url: src }).promise;

        if (cancelled) return;

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const baseViewport = page.getViewport({ scale: 1 });
          const targetWidth = container.clientWidth || 800;
          const scale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = "100%";
          canvas.style.height = "auto";

          const ctx = canvas.getContext("2d");
          await page.render({ canvasContext: ctx, viewport }).promise;

          if (cancelled) return;
          container.appendChild(canvas);
        }

        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    };

    render();

    return () => {
      cancelled = true;
      if (container) container.innerHTML = "";
    };
  }, [src]);

  return (
    <div className="relative h-full w-full">
      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a0e17]">
          <Loader2 size={28} className="animate-spin text-blue-400" />
          <p className="text-sm text-gray-400">Loading certificate...</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex h-full min-h-[40vh] flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0a0e17] p-8 text-center">
          <AlertTriangle size={30} className="text-amber-400" />
          <p className="text-sm text-gray-400">
            Could not preview this certificate in the browser.
          </p>
          <p className="text-xs text-gray-500">
            Use the Download button below to view the full certificate.
          </p>
        </div>
      )}

      <div
        ref={containerRef}
        className={`flex h-full flex-col gap-3 overflow-y-auto rounded-2xl border border-white/[0.08] bg-black p-3 ${
          status !== "ready" ? "invisible" : "visible"
        }`}
      />
    </div>
  );
}