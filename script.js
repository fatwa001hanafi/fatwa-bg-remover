import { pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3";

const langDropdown = document.getElementById("langDropdown");
const langTrigger = document.getElementById("langTrigger");
const langMenu = document.getElementById("langMenu");
const langCurrentLabel = document.getElementById("langCurrentLabel");
const langCurrentFlag = document.getElementById("langCurrentFlag");

const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const fileNameText = document.getElementById("fileNameText");
const modeSelect = document.getElementById("modeSelect");
const enhanceSelect = document.getElementById("enhanceSelect");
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
    subtitle: "Remove backgrounds & enhance images directly in your browser, free and unlimited.",
    dropTitle: "Click or drag an image here",
    dropHint: "Supports PNG, JPG, WEBP",
    modeLabel: "Image Type",
    modeAuto: "Auto (General)",
    modePhoto: "Real Photo",
    modeIllus: "Illustration / Anime",
    enhanceLabel: "Enhance",
    enhanceLight: "Light",
    enhanceVivid: "Sharp & Vivid",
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
    stepCache: "Model {model} ready from cache...",
    stepDownload: "Downloading / loading model {model}...",
    stepAssets: "Loading model assets ({pct}%)...",
    stepModelReady: "Model loaded.",
    stepResize: "Adjusting image resolution...",
    stepRemoveBg: "Removing background with AI...",
    stepClean: "Cleaning edges & building result...",
    stepApplyBg: "Applying background & enhancement...",
    stepDone: "Done!",
    stepFailed: "Failed to process image.",
    alertError: "Failed to process image. Check Console (F12) for details.",
  },
  id: {
    langLabel: "Bahasa",
    subtitle: "Hapus background & perjelas gambar langsung di browser, gratis tanpa batas.",
    dropTitle: "Pilih atau tarik gambar ke sini",
    dropHint: "Mendukung PNG, JPG, WEBP",
    modeLabel: "Tipe Gambar",
    modeAuto: "Auto (General)",
    modePhoto: "Foto Nyata",
    modeIllus: "Ilustrasi / Anime",
    enhanceLabel: "Enhance",
    enhanceLight: "Ringan",
    enhanceVivid: "Tajam & Cerah",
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
    stepCache: "Model {model} siap dari cache...",
    stepDownload: "Mengunduh / memuat model {model}...",
    stepAssets: "Memuat aset model ({pct}%)...",
    stepModelReady: "Model selesai dimuat.",
    stepResize: "Menyesuaikan resolusi gambar...",
    stepRemoveBg: "Menghapus background dengan AI...",
    stepClean: "Membersihkan tepi & menyusun hasil...",
    stepApplyBg: "Menerapkan background & enhance...",
    stepDone: "Selesai!",
    stepFailed: "Gagal memproses gambar.",
    alertError: "Gagal proses gambar. Cek Console (F12) buat liat detailnya.",
  },
  ja: {
    langLabel: "言語",
    subtitle: "ブラウザ上で直接背景を削除＆高画質化。無料で無制限に使えます。",
    dropTitle: "クリックまたは画像をここにドラッグ",
    dropHint: "PNG、JPG、WEBP に対応",
    modeLabel: "画像タイプ",
    modeAuto: "自動（汎用）",
    modePhoto: "実写写真",
    modeIllus: "イラスト / アニメ",
    enhanceLabel: "補正",
    enhanceLight: "ナチュラル",
    enhanceVivid: "くっきり鮮明",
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
    stepCache: "キャッシュからモデル {model} を読み込みました...",
    stepDownload: "モデル {model} をダウンロード / 読み込み中...",
    stepAssets: "モデルデータを読み込み中 ({pct}%)...",
    stepModelReady: "モデルの読み込みが完了しました。",
    stepResize: "解像度を調整中...",
    stepRemoveBg: "AIで背景を削除中...",
    stepClean: "輪郭を補正して仕上げ中...",
    stepApplyBg: "背景と補正を適用中...",
    stepDone: "完了！",
    stepFailed: "画像の処理に失敗しました。",
    alertError: "画像の処理に失敗しました。詳細はConsole (F12) を確認してください。",
  },
  es: {
    langLabel: "Idioma",
    subtitle: "Elimina fondos y mejora imágenes directamente en tu navegador, gratis y sin límites.",
    dropTitle: "Haz clic o arrastra una imagen aquí",
    dropHint: "Compatible con PNG, JPG, WEBP",
    modeLabel: "Tipo de Imagen",
    modeAuto: "Auto (General)",
    modePhoto: "Foto Real",
    modeIllus: "Ilustración / Anime",
    enhanceLabel: "Mejora",
    enhanceLight: "Suave",
    enhanceVivid: "Nítido y Vívido",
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
    stepCache: "Modelo {model} listo desde caché...",
    stepDownload: "Descargando / cargando modelo {model}...",
    stepAssets: "Cargando recursos del modelo ({pct}%)...",
    stepModelReady: "Modelo cargado.",
    stepResize: "Ajustando resolución de imagen...",
    stepRemoveBg: "Eliminando fondo con IA...",
    stepClean: "Limpiando bordes y generando resultado...",
    stepApplyBg: "Aplicando fondo y mejora...",
    stepDone: "¡Listo!",
    stepFailed: "Error al procesar la imagen.",
    alertError: "Error al procesar la imagen. Revisa la Consola (F12) para más detalles.",
  },
};

let currentLang = localStorage.getItem("appLang") || "en";
if (!TRANSLATIONS[currentLang]) currentLang = "en";

let loadedImage = null;
let selectedFileName = "";
let lastCutoutImage = null;
let lastWidth = 0;
let lastHeight = 0;
const modelCache = {};

const MODEL_MAP = {
  auto: "briaai/RMBG-1.4",
  photo: "Xenova/modnet",
  illustration: "briaai/RMBG-1.4",
};

const BG_PRESET_COLORS = {
  red: "#dc2626",
  blue: "#2563eb",
  white: "#ffffff",
};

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

function getSafeSize(width, height, maxSide = 1024) {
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

async function getSegmenter(mode) {
  const primaryModel = MODEL_MAP[mode] || MODEL_MAP.auto;
  const fallbackModel =
    primaryModel === "briaai/RMBG-1.4" ? "Xenova/modnet" : "briaai/RMBG-1.4";

  for (const modelId of [primaryModel, fallbackModel]) {
    if (modelCache[modelId]) {
      setProgress(35, t("stepCache", { model: modelId }));
      return modelCache[modelId];
    }
    try {
      setProgress(15, t("stepDownload", { model: modelId }));
      const instance = await pipeline("background-removal", modelId, {
        device: "wasm",
        progress_callback: (info) => {
          if (info && typeof info.progress === "number") {
            const mapped = 15 + info.progress * 0.35;
            setProgress(mapped, t("stepAssets", { pct: Math.round(info.progress) }));
          }
        },
      });
      modelCache[modelId] = instance;
      setProgress(50, t("stepModelReady"));
      return instance;
    } catch (err) {
      console.warn(`Failed to load model ${modelId}, trying fallback...`, err);
    }
  }

  throw new Error("All segmentation models failed to load.");
}

function cleanEdgeAlpha(ctx, width, height, alphaThreshold = 40, cleanWhiteFringe = false) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const alpha = data[i + 3];

    if (alpha <= alphaThreshold) {
      data[i + 3] = 0;
      continue;
    }

    if (cleanWhiteFringe && alpha < 230 && r > 225 && g > 225 && b > 225) {
      data[i + 3] = 0;
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function getEnhanceFilter(enhanceMode) {
  if (enhanceMode === "vivid") {
    return "contrast(1.1) saturate(1.14) brightness(1.03)";
  }
  return "contrast(1.04) saturate(1.04) brightness(1.01)";
}

async function itemToImage(item) {
  let sourceUrl = "";
  let revokeAfterLoad = false;

  if (item && typeof item.toBlob === "function") {
    const blob = await item.toBlob();
    sourceUrl = URL.createObjectURL(blob);
    revokeAfterLoad = true;
  } else if (item && typeof item.toDataURL === "function") {
    sourceUrl = item.toDataURL();
  } else if (typeof item === "string") {
    sourceUrl = item;
  } else {
    throw new Error("Unrecognized segmentation output format.");
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      if (revokeAfterLoad) {
        URL.revokeObjectURL(sourceUrl);
      }
      resolve(img);
    };
    img.onerror = () => {
      if (revokeAfterLoad) {
        URL.revokeObjectURL(sourceUrl);
      }
      reject(new Error("Failed to load segmentation output."));
    };
    img.src = sourceUrl;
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

  ctx.filter = getEnhanceFilter(enhanceSelect.value);
  ctx.drawImage(lastCutoutImage, 0, 0, lastWidth, lastHeight);
  ctx.filter = "none";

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

enhanceSelect.addEventListener("change", () => {
  renderFinalCanvas();
});

formatSelect.addEventListener("change", () => {
  updateDownloadLink();
});

processBtn.addEventListener("click", async () => {
  if (!loadedImage) return;

  const selectedMode = modeSelect.value;

  processBtn.disabled = true;
  processBtn.textContent = t("processingBtn");
  setProgress(5, t("stepStart"));

  try {
    const segmenter = await getSegmenter(selectedMode);

    setProgress(58, t("stepResize"));
    const { width, height } = getSafeSize(
      loadedImage.naturalWidth || loadedImage.width,
      loadedImage.naturalHeight || loadedImage.height,
      1024
    );

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(loadedImage, 0, 0, width, height);

    setProgress(72, t("stepRemoveBg"));
    const inputDataUrl = tempCanvas.toDataURL("image/png");
    const output = await segmenter(inputDataUrl);
    const cutItem = Array.isArray(output) ? output[0] : output;

    setProgress(86, t("stepClean"));
    const rawCutImg = await itemToImage(cutItem);

    const cleanCanvas = document.createElement("canvas");
    cleanCanvas.width = width;
    cleanCanvas.height = height;
    const cleanCtx = cleanCanvas.getContext("2d");
    cleanCtx.drawImage(rawCutImg, 0, 0, width, height);

    if (selectedMode === "illustration") {
      cleanEdgeAlpha(cleanCtx, width, height, 130, true);
    } else {
      cleanEdgeAlpha(cleanCtx, width, height, 45, false);
    }

    const cleanedImg = new Image();
    await new Promise((resolve, reject) => {
      cleanedImg.onload = resolve;
      cleanedImg.onerror = reject;
      cleanedImg.src = cleanCanvas.toDataURL("image/png");
    });

    lastCutoutImage = cleanedImg;
    lastWidth = width;
    lastHeight = height;

    setProgress(96, t("stepApplyBg"));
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