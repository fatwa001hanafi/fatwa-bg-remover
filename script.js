const langDropdown = document.getElementById("langDropdown");
const langTrigger = document.getElementById("langTrigger");
const langMenu = document.getElementById("langMenu");
const langCurrentLabel = document.getElementById("langCurrentLabel");
const langCurrentFlag = document.getElementById("langCurrentFlag");

const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const fileNameText = document.getElementById("fileNameText");
const bgPresetSelect = document.getElementById("bgPresetSelect");
const customColorBox = document.getElementById("customColorBox");
const bgColorPicker = document.getElementById("bgColorPicker");
const formatSelect = document.getElementById("formatSelect");
const processBtn = document.getElementById("processBtn");

const loadingBox = document.getElementById("loadingBox");
const loadingText = document.getElementById("loadingText");
const loadingPercent = document.getElementById("loadingPercent");
const progressFill = document.getElementById("progressFill");

const originalPreview = document.getElementById("originalPreview");
const origPlaceholder = document.getElementById("origPlaceholder");
const resultCanvas = document.getElementById("resultCanvas");
const resPlaceholder = document.getElementById("resPlaceholder");
const downloadLink = document.getElementById("downloadLink");

const FLAG_SVGS = {
  en: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#b22234"/><path d="M0 6.15h60M0 12.3h60M0 18.45h60M0 24.6h60M0 30.75h60M0 36.9h60" stroke="#fff" stroke-width="3.08"/><rect width="24" height="21.54" fill="#3c3b6e"/></svg>`,
  id: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#ce1126"/><rect y="20" width="60" height="20" fill="#ffffff"/></svg>`,
  ja: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#ffffff"/><circle cx="30" cy="20" r="11" fill="#bc002d"/></svg>`,
  es: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="10" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/><rect y="30" width="60" height="10" fill="#aa151b"/></svg>`,
};

const LANG_NAMES = {
  en: "English (Default)",
  id: "Indonesia",
  ja: "日本語",
  es: "Español",
};

const TRANSLATIONS = {
  en: {
    langLabel: "Language",
    subtitle: "Remove backgrounds directly in your browser, free and unlimited.",
    dropTitle: "Click or drag an image here",
    dropHint: "Supports PNG, JPG, WEBP",
    bgLabel: "Background",
    bgTransparent: "Transparent",
    bgRed: "ID Photo Red (#dc2626)",
    bgBlue: "ID Photo Blue (#2563eb)",
    bgWhite: "ID Photo White (#ffffff)",
    bgCustom: "Custom Solid Color",
    solidColorLabel: "Solid Color",
    formatLabel: "Download Format",
    formatPng: "PNG (Transparent / Lossless)",
    formatJpg: "JPG (Small File Size)",
    formatWebp: "WEBP (Light & Clear)",
    processBtn: "Process Image",
    processingBtn: "Processing...",
    originalTitle: "Original",
    origPlaceholder: "No image selected",
    resultTitle: "Result",
    resPlaceholder: "Result will appear here",
    downloadBtn: "Download",
    stepStart: "Preparing image...",
    stepLoad: "Loading fast AI model in worker...",
    stepAssets: "Loading model assets ({pct}%)...",
    stepInfer: "Removing background...",
    stepClean: "Advanced post-processing edge polish...",
    stepDone: "Done!",
    stepFailed: "Failed to process image.",
    alertError: "Failed to process image. Check Console (F12) for details.",
  },
  id: {
    langLabel: "Bahasa",
    subtitle: "Hapus background langsung di browser, gratis tanpa batas.",
    dropTitle: "Pilih atau tarik gambar ke sini",
    dropHint: "Mendukung PNG, JPG, WEBP",
    bgLabel: "Background",
    bgTransparent: "Transparan",
    bgRed: "Pas Foto Merah (#dc2626)",
    bgBlue: "Pas Foto Biru (#2563eb)",
    bgWhite: "Pas Foto Putih (#ffffff)",
    bgCustom: "Pilih Warna Sendiri",
    solidColorLabel: "Warna Solid",
    formatLabel: "Format Download",
    formatPng: "PNG (Transparan / Lossless)",
    formatJpg: "JPG (Ukuran Kecil)",
    formatWebp: "WEBP (Ringan & Jernih)",
    processBtn: "Proses Gambar",
    processingBtn: "Memproses...",
    originalTitle: "Asli",
    origPlaceholder: "Belum ada gambar",
    resultTitle: "Hasil",
    resPlaceholder: "Hasil bakal muncul di sini",
    downloadBtn: "Download",
    stepStart: "Menyiapkan gambar...",
    stepLoad: "Memuat model AI cepat di worker...",
    stepAssets: "Memuat aset model ({pct}%)...",
    stepInfer: "Menghapus background...",
    stepClean: "Pembersihan tepi & pengikisan halo putih...",
    stepDone: "Selesai!",
    stepFailed: "Gagal memproses gambar.",
    alertError: "Gagal proses gambar. Cek Console (F12) buat liat detailnya.",
  },
  ja: {
    langLabel: "言語",
    subtitle: "ブラウザ上で直接背景を削除。無料で無制限に使えます。",
    dropTitle: "クリックまたは画像をここにドラッグ",
    dropHint: "PNG、JPG、WEBP に対応",
    bgLabel: "背景",
    bgTransparent: "透明",
    bgRed: "証明写真 赤 (#dc2626)",
    bgBlue: "証明写真 青 (#2563eb)",
    bgWhite: "証明写真 白 (#ffffff)",
    bgCustom: "カスタム単色",
    solidColorLabel: "単色カラー",
    formatLabel: "保存形式",
    formatPng: "PNG（透過 / 高画質）",
    formatJpg: "JPG（軽量サイズ）",
    formatWebp: "WEBP（軽量＆鮮明）",
    processBtn: "画像を処理",
    processingBtn: "処理中...",
    originalTitle: "元画像",
    origPlaceholder: "画像が選択されていません",
    resultTitle: "結果",
    resPlaceholder: "ここに結果が表示されます",
    downloadBtn: "ダウンロード",
    stepStart: "画像を準備中...",
    stepLoad: "バックグラウンドで軽量AIモデルを読み込み中...",
    stepAssets: "モデルデータを読み込み中 ({pct}%)...",
    stepInfer: "背景を削除中...",
    stepClean: "高精度エッジクリーンアップ実行中...",
    stepDone: "完了！",
    stepFailed: "画像の処理に失敗しました。",
    alertError: "画像の処理に失敗しました。詳細はConsole (F12) を確認してください。",
  },
  es: {
    langLabel: "Idioma",
    subtitle: "Elimina fondos directamente en tu navegador, gratis y sin límites.",
    dropTitle: "Haz clic o arrastra una imagen aquí",
    dropHint: "Compatible con PNG, JPG, WEBP",
    bgLabel: "Fondo",
    bgTransparent: "Transparente",
    bgRed: "Foto Carnet Rojo (#dc2626)",
    bgBlue: "Foto Carnet Azul (#2563eb)",
    bgWhite: "Foto Carnet Blanco (#ffffff)",
    bgCustom: "Color Sólido Personalizado",
    solidColorLabel: "Color Sólido",
    formatLabel: "Formato de Descarga",
    formatPng: "PNG (Transparente / Sin pérdida)",
    formatJpg: "JPG (Archivo ligero)",
    formatWebp: "WEBP (Ligero y nítido)",
    processBtn: "Procesar Imagen",
    processingBtn: "Procesando...",
    originalTitle: "Original",
    origPlaceholder: "Ninguna imagen seleccionada",
    resultTitle: "Resultado",
    resPlaceholder: "El resultado aparecerá aquí",
    downloadBtn: "Descargar",
    stepStart: "Preparando imagen...",
    stepLoad: "Cargando modelo rápido en segundo plano...",
    stepAssets: "Cargando recursos del modelo ({pct}%)...",
    stepInfer: "Eliminando fondo...",
    stepClean: "Pulido avanzado de bordes y halo...",
    stepDone: "¡Listo!",
    stepFailed: "Error al procesar la imagen.",
    alertError: "Error al procesar la imagen. Revisa la Consola (F12) para más detalles.",
  },
};

const BG_PRESET_COLORS = {
  red: "#dc2626",
  blue: "#2563eb",
  white: "#ffffff",
};

let currentLang = localStorage.getItem("appLang") || "en";
if (!TRANSLATIONS[currentLang]) currentLang = "en";

let loadedImage = null;
let selectedFileName = "";
let lastCutoutImage = null;
let lastWidth = 0;
let lastHeight = 0;
let aiWorker = null;

function getWorker() {
  if (!aiWorker) {
    aiWorker = new Worker("./worker.js", { type: "module" });
  }
  return aiWorker;
}

function renderFlags() {
  document.querySelectorAll(".flag-icon[data-flag]").forEach((el) => {
    const code = el.getAttribute("data-flag");
    el.innerHTML = FLAG_SVGS[code] || FLAG_SVGS.en;
  });
}

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  localStorage.setItem("appLang", currentLang);
  document.documentElement.lang = currentLang;
  document.title = "Fatwa BG Remover & Enhance";

  langCurrentLabel.textContent = LANG_NAMES[currentLang] || LANG_NAMES.en;
  langCurrentFlag.innerHTML = FLAG_SVGS[currentLang] || FLAG_SVGS.en;

  document.querySelectorAll(".custom-select-option").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "dropTitle" && selectedFileName) return;
    el.textContent = t(key);
  });

  if (selectedFileName) {
    fileNameText.textContent = selectedFileName;
  }

  updateDownloadLink();
}

function setProgress(percent, text) {
  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
  loadingBox.style.display = "flex";
  progressFill.style.width = `${safePercent}%`;
  loadingPercent.textContent = `${safePercent}%`;
  if (text) {
    loadingText.textContent = text;
  }
}

function getSelectedBackgroundColor() {
  const preset = bgPresetSelect.value;
  if (preset === "transparent") return null;
  if (preset === "custom") return bgColorPicker.value;
  return BG_PRESET_COLORS[preset] || null;
}

function updateDownloadLink() {
  if (!resultCanvas.classList.contains("ready")) return;

  const mimeType = formatSelect.value;
  let ext = "png";
  let quality = 1.0;

  if (mimeType === "image/jpeg") {
    ext = "jpg";
    quality = 0.92;
  } else if (mimeType === "image/webp") {
    ext = "webp";
    quality = 0.92;
  }

  if (mimeType === "image/jpeg" && !getSelectedBackgroundColor() && lastCutoutImage) {
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = resultCanvas.width;
    exportCanvas.height = resultCanvas.height;
    const expCtx = exportCanvas.getContext("2d");
    expCtx.fillStyle = "#ffffff";
    expCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    expCtx.drawImage(resultCanvas, 0, 0);
    downloadLink.href = exportCanvas.toDataURL(mimeType, quality);
  } else {
    downloadLink.href = resultCanvas.toDataURL(mimeType, quality);
  }

  downloadLink.download = `result-fatwa.${ext}`;
  downloadLink.textContent = `${t("downloadBtn")} ${ext.toUpperCase()}`;
  downloadLink.style.display = "inline-block";
}

function getSafeSize(width, height, maxSide = 704) {
  if (width <= maxSide && height <= maxSide) {
    return { width, height };
  }
  if (width > height) {
    return {
      width: maxSide,
      height: Math.round((height * maxSide) / width),
    };
  }
  return {
    width: Math.round((width * maxSide) / height),
    height: maxSide,
  };
}

// ALGORITMA UTAMA PERBAIKAN: Advanced Matting, Erosion, & Despeckle 
function performSuperCleanEdge(ctx, width, height) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  const width4 = width * 4;
  const size = data.length;
  const tempAlpha = new Uint8ClampedArray(width * height);

  // Buffer asali alpha diisi
  for (let i = 0; i < size; i += 4) {
    tempAlpha[i / 4] = data[i + 3];
  }

  // 1. ALGORITMA EDGE EROSION AGRESIF & COLOR MATTING (Hilangkan fringe putih luar)
  const isBoundaryWhite = (idx) => {
    const r = data[idx], g = data[idx + 1], b = data[idx + 2];
    // Deteksi piksel berwarna putih samar yang berada di dekat kegelapan/kebosanan outline
    return (r > 190 && g > 190 && b > 190);
  };

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * 4;
      const alphaIdx = y * width + x;

      if (tempAlpha[alphaIdx] > 10) {
        // Cek ketetanggaan 8-arah, apakah ada area transparan atau outline tipis
        let neighborTransparent = false;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy;
            const nx = x + dx;
            if (tempAlpha[ny * width + nx] < 120) {
              neighborTransparent = true;
              break;
            }
          }
        }

        // Kalau dekat transparansi DAN warnanya cenderung putih/abu terang, sikat habis
        if (neighborTransparent && isBoundaryWhite(idx)) {
          data[idx + 3] = 0;
          tempAlpha[alphaIdx] = 0;
        } else if (neighborTransparent) {
          // Kikis tipis area tepi biar ga terlalu bergerigi (Erosion)
          data[idx + 3] = Math.max(0, data[idx + 3] - 50); 
          tempAlpha[alphaIdx] = data[idx + 3];
        }
      }
    }
  }

  // 2. DESPECKLE / REMOVE ISOLATED ARTIFACTS (BFS) 
  // Untuk menghapus bintik-bintik putih melayang yang terputus dari objek utama
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (tempAlpha[idx] > 30 && !visited[idx]) {
        // Mulai BFS untuk deteksi luas area terhubung
        let qHead = 0;
        let qTail = 0;
        queue[qTail++] = idx;
        visited[idx] = 1;

        const cluster = [];
        let isLarge = false;

        while (qHead < qTail) {
          const curr = queue[qHead++];
          cluster.push(curr);

          if (cluster.length > 50) { // Jika cluster di atas 50px terhubung, ini pasti objek asli
            isLarge = true;
            // Tandai sisanya di queue tanpa perlu memproses cluster raksasa untuk efisiensi
            while (qHead < qTail) {
              visited[queue[qHead++]] = 1;
            }
            break;
          }

          const cx = curr % width;
          const cy = Math.floor(curr / width);

          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const ny = cy + dy;
              const nx = cx + dx;
              if (ny >= 0 && ny < height && nx >= 0 && nx < width) {
                const nIdx = ny * width + nx;
                if (tempAlpha[nIdx] > 30 && !visited[nIdx]) {
                  visited[nIdx] = 1;
                  queue[qTail++] = nIdx;
                }
              }
            }
          }
        }

        // Jika area terlalu kecil (isolasian putih/bintik), jadikan transparan sepenuhnya!
        if (!isLarge) {
          for (let i = 0; i < cluster.length; i++) {
            const pIdx = cluster[i] * 4;
            data[pIdx + 3] = 0;
          }
        }
      }
    }
  }

  // 3. FINAL CONTRAST SMOOTHING 
  for (let i = 0; i < size; i += 4) {
    if (data[i + 3] > 0 && data[i + 3] < 240) {
      // Pertajam drop alpha di batas luar agar bersih
      data[i + 3] = data[i + 3] > 180 ? 255 : Math.max(0, data[i + 3] - 60);
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function runWorkerInference(rgbaBuffer, width, height) {
  return new Promise((resolve, reject) => {
    const worker = getWorker();

    const onMessage = (event) => {
      const msg = event.data;
      if (msg.type === "progress") {
        setProgress(msg.percent, t("stepAssets", { pct: msg.pct }));
      } else if (msg.type === "status") {
        if (msg.step === "load") setProgress(15, t("stepLoad"));
        if (msg.step === "infer") setProgress(65, t("stepInfer"));
      } else if (msg.type === "result-rgba") {
        cleanup();
        const c = document.createElement("canvas");
        c.width = msg.width;
        c.height = msg.height;
        const cx = c.getContext("2d");
        const id = new ImageData(new Uint8ClampedArray(msg.rgbaBuffer), msg.width, msg.height);
        cx.putImageData(id, 0, 0);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Failed to load result RGBA image."));
        img.src = c.toDataURL("image/png");
      } else if (msg.type === "result-blob") {
        cleanup();
        const blob = new Blob([msg.buffer], { type: msg.mime });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          reject(new Error("Failed to load result blob."));
        };
        img.src = url;
      } else if (msg.type === "error") {
        cleanup();
        reject(new Error(msg.message));
      }
    };

    const onError = (err) => {
      cleanup();
      reject(new Error(err.message || "Worker error."));
    };

    function cleanup() {
      worker.removeEventListener("message", onMessage);
      worker.removeEventListener("error", onError);
    }

    worker.addEventListener("message", onMessage);
    worker.addEventListener("error", onError);
    worker.postMessage({ rgbaBuffer, width, height }, [rgbaBuffer]);
  });
}

function renderFinalCanvas() {
  if (!lastCutoutImage || !lastWidth || !lastHeight) return;

  const ctx = resultCanvas.getContext("2d");
  resultCanvas.width = lastWidth;
  resultCanvas.height = lastHeight;
  ctx.clearRect(0, 0, lastWidth, lastHeight);

  const bgColor = getSelectedBackgroundColor();
  if (bgColor) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, lastWidth, lastHeight);
  }

  ctx.drawImage(lastCutoutImage, 0, 0, lastWidth, lastHeight);

  resultCanvas.classList.add("ready");
  resPlaceholder.style.display = "none";
  updateDownloadLink();
}

langTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = langDropdown.classList.toggle("open");
  langTrigger.setAttribute("aria-expanded", String(isOpen));
});

langMenu.querySelectorAll(".custom-select-option").forEach((optBtn) => {
  optBtn.addEventListener("click", () => {
    const selectedLang = optBtn.getAttribute("data-lang");
    applyLanguage(selectedLang);
    langDropdown.classList.remove("open");
    langTrigger.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", () => {
  langDropdown.classList.remove("open");
  langTrigger.setAttribute("aria-expanded", "false");
});

dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");
  const file = e.dataTransfer?.files?.[0];
  if (!file) return;

  const dt = new DataTransfer();
  dt.items.add(file);
  fileInput.files = dt.files;
  fileInput.dispatchEvent(new Event("change"));
});

fileInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  selectedFileName = file.name;
  fileNameText.textContent = selectedFileName;
  origPlaceholder.style.display = "none";
  resultCanvas.classList.remove("ready");
  resPlaceholder.style.display = "block";
  downloadLink.style.display = "none";
  lastCutoutImage = null;

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      loadedImage = img;
      originalPreview.src = img.src;
      processBtn.disabled = false;
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

bgPresetSelect.addEventListener("change", () => {
  customColorBox.style.display = bgPresetSelect.value === "custom" ? "flex" : "none";
  renderFinalCanvas();
});

bgColorPicker.addEventListener("input", () => {
  renderFinalCanvas();
});

formatSelect.addEventListener("change", () => {
  updateDownloadLink();
});

processBtn.addEventListener("click", async () => {
  if (!loadedImage) return;

  processBtn.disabled = true;
  processBtn.textContent = t("processingBtn");
  setProgress(5, t("stepStart"));

  try {
    const { width, height } = getSafeSize(
      loadedImage.naturalWidth || loadedImage.width,
      loadedImage.naturalHeight || loadedImage.height,
      704
    );

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(loadedImage, 0, 0, width, height);

    const rgba = tempCtx.getImageData(0, 0, width, height).data.buffer;
    const rawCutImg = await runWorkerInference(rgba, width, height);

    setProgress(86, t("stepClean"));
    const cleanCanvas = document.createElement("canvas");
    cleanCanvas.width = width;
    cleanCanvas.height = height;
    const cleanCtx = cleanCanvas.getContext("2d");
    cleanCtx.drawImage(rawCutImg, 0, 0, width, height);
    
    // MENJALANKAN POST PROCESSING SUPER AGRESIF
    performSuperCleanEdge(cleanCtx, width, height);

    const cleanedImg = new Image();
    await new Promise((resolve, reject) => {
      cleanedImg.onload = resolve;
      cleanedImg.onerror = reject;
      cleanedImg.src = cleanCanvas.toDataURL("image/png");
    });

    lastCutoutImage = cleanedImg;
    lastWidth = width;
    lastHeight = height;

    renderFinalCanvas();
    setProgress(100, t("stepDone"));
  } catch (err) {
    console.error("Processing error:", err);
    setProgress(0, t("stepFailed"));
    alert(t("alertError"));
  } finally {
    processBtn.disabled = false;
    processBtn.textContent = t("processBtn");
  }
});

renderFlags();
applyLanguage(currentLang);
