import { pipeline, RawImage } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3";

let segmenterPromise = null;

async function createSegmenter() {
  const candidates = ["briaai/RMBG-1.4", "Xenova/modnet"];
  for (const modelId of candidates) {
    try {
      return await pipeline("background-removal", modelId, {
        device: "wasm",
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
      console.warn(`Worker model ${modelId} failed, trying next...`, err);
    }
  }
  throw new Error("No segmentation model available.");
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
    const output = await segmenter(rawImg);
    const cutItem = Array.isArray(output) ? output[0] : output;

    let outWidth = width;
    let outHeight = height;
    let outData = null;

    if (cutItem && cutItem.data && cutItem.width && cutItem.height) {
      outWidth = cutItem.width;
      outHeight = cutItem.height;
      if (cutItem.channels === 4) {
        outData = new Uint8ClampedArray(cutItem.data);
      } else if (cutItem.channels === 1) {
        outData = new Uint8ClampedArray(outWidth * outHeight * 4);
        const orig = new Uint8ClampedArray(rgbaBuffer);
        for (let i = 0, p = 0; i < cutItem.data.length; i++, p += 4) {
          outData[p] = orig[p] ?? 0;
          outData[p + 1] = orig[p + 1] ?? 0;
          outData[p + 2] = orig[p + 2] ?? 0;
          outData[p + 3] = cutItem.data[i];
        }
      }
    }

    if (!outData && cutItem && typeof cutItem.toBlob === "function") {
      const blob = await cutItem.toBlob();
      const buffer = await blob.arrayBuffer();
      self.postMessage(
        { type: "result-blob", buffer, mime: blob.type || "image/png" },
        [buffer]
      );
      return;
    }

    if (!outData) {
      throw new Error("Empty segmentation output.");
    }

    const transferable = outData.buffer;
    self.postMessage(
      { type: "result-rgba", rgbaBuffer: transferable, width: outWidth, height: outHeight },
      [transferable]
    );
  } catch (err) {
    self.postMessage({
      type: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
});
