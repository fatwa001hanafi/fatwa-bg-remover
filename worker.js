import { pipeline, RawImage } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3";

let segmenterPromise = null;

async function createSegmenter() {
  const modelId = "Xenova/modnet"; // Ganti ke modnet yang jauh lebih cepat di CPU
  try {
    return await pipeline("background-removal", modelId, {
      device: "wasm",
      // Opsi ini membantu mempercepat loading dan eksekusi di beberapa browser
      // Ganti 'true' ke 'false' jika terjadi masalah kompatibilitas
      use_local_storage: true,
      progress_callback: (info) => {
        if (info && typeof info.progress === "number") {
          self.postMessage({
            type: "progress",
            percent: 15 + info.progress * 0.45,
            pct: Math.round(info.progress),
          });
        }
      },
    });
  } catch (err) {
    console.error(`Worker model ${modelId} failed to load.`, err);
    throw new Error(`Failed to load model ${modelId}.`);
  }
}

async function getSegmenter() {
  if (!segmenterPromise) {
    segmenterPromise = createSegmenter();
  }
  return segmenterPromise;
}

self.addEventListener("message", async (event) => {
  const { rgbaBuffer, width, height } = event.data;

  try {
    self.postMessage({ type: "status", step: "load" });
    const segmenter = await getSegmenter();

    self.postMessage({ type: "status", step: "infer" });
    const rawImg = new RawImage(new Uint8ClampedArray(rgbaBuffer), width, height, 4);
    const output = await segmenter(rawImg, {
      // Opsi inferensi untuk kecepatan ekstra
      background: [255, 255, 255, 255], // Putih pekat sebagai mask background
      format: "png", // Output sebagai blob PNG (sering lebih cepat di-handle)
    });
    
    // Ambil hasil sebagai blob untuk transfer lebih cepat ke main thread
    const blob = await output.toBlob();
    const buffer = await blob.arrayBuffer();
    
    self.postMessage(
      { type: "result-blob", buffer, mime: blob.type || "image/png" },
      [buffer]
    );

  } catch (err) {
    self.postMessage({
      type: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
});
