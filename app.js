const PHI = 1.61803398875;

const fontSizeInput = document.querySelector("#fontSize");
const unitSelect = document.querySelector("#unit");
const smallerValue = document.querySelector("#smallerValue");
const baseValue = document.querySelector("#baseValue");
const largerValue = document.querySelector("#largerValue");
const scaleList = document.querySelector("#scaleList");
const heroPreview = document.querySelector("#heroPreview");
const footerPhi = document.querySelector("#footerPhi");
const footerCredit = document.querySelector("#footerCredit");

const steps = [
  { key: "downTwo", power: -2 },
  { key: "downOne", power: -1 },
  { key: "baseCard", power: 0 },
  { key: "upOne", power: 1 },
  { key: "upTwo", power: 2 },
];

const translations = {
  es: {
    eyebrow: "Herramienta tipografica",
    title: "Escala aurea para tus disenos",
    intro: "Ingresa un tamano base de fuente y obten la proporcion aurea hacia arriba o hacia abajo al instante.",
    baseLabel: "Tamano base",
    livePreviewLabel: "Vista real",
    livePreviewCaption: "Esta muestra usa exactamente el tamano que ingreses.",
    downTwo: "Dos pasos abajo",
    downOne: "Un paso abajo",
    baseCard: "Tamano base",
    upOne: "Un paso arriba",
    upTwo: "Dos pasos arriba",
    downFormula: "Tamano base / 1.618",
    baseReference: "Tu referencia actual",
    upFormula: "Tamano base x 1.618",
    scaleTitle: "Escala tipografica",
    scaleIntro: "Desde dos pasos abajo hasta dos pasos arriba.",
    previewText: "La proporcion aurea ordena la jerarquia visual",
    heroPreviewText: "Aa",
    footerPhi: "Proporcion aurea: 1.61803398875",
    footerCredit: "Creado por Adrian Machado",
  },
  en: {
    eyebrow: "Typography tool",
    title: "Golden scale for your designs",
    intro: "Enter a base font size and instantly get the golden ratio scale upward or downward.",
    baseLabel: "Base size",
    livePreviewLabel: "Live preview",
    livePreviewCaption: "This sample uses exactly the size you enter.",
    downTwo: "Two steps down",
    downOne: "One step down",
    baseCard: "Base size",
    upOne: "One step up",
    upTwo: "Two steps up",
    downFormula: "Base size / 1.618",
    baseReference: "Your current reference",
    upFormula: "Base size x 1.618",
    scaleTitle: "Type scale",
    scaleIntro: "From two steps down to two steps up.",
    previewText: "Golden ratio creates visual hierarchy",
    heroPreviewText: "Aa",
    footerPhi: "Golden ratio: 1.61803398875",
    footerCredit: "Created by Adrian Machado",
  },
  pt: {
    eyebrow: "Ferramenta tipografica",
    title: "Escala aurea para seus designs",
    intro: "Insira um tamanho base de fonte e obtenha instantaneamente a proporcao aurea para cima ou para baixo.",
    baseLabel: "Tamanho base",
    livePreviewLabel: "Previa real",
    livePreviewCaption: "Esta amostra usa exatamente o tamanho que voce inserir.",
    downTwo: "Dois passos abaixo",
    downOne: "Um passo abaixo",
    baseCard: "Tamanho base",
    upOne: "Um passo acima",
    upTwo: "Dois passos acima",
    downFormula: "Tamanho base / 1.618",
    baseReference: "Sua referencia atual",
    upFormula: "Tamanho base x 1.618",
    scaleTitle: "Escala tipografica",
    scaleIntro: "De dois passos abaixo ate dois passos acima.",
    previewText: "A proporcao aurea organiza a hierarquia visual",
    heroPreviewText: "Aa",
    footerPhi: "Proporcao aurea: 1.61803398875",
    footerCredit: "Criado por Adrian Machado",
  },
};

function detectLocale() {
  const language = (navigator.language || "es").toLowerCase();

  if (language.startsWith("pt")) {
    return "pt";
  }

  if (language.startsWith("en")) {
    return "en";
  }

  return "es";
}

const locale = detectLocale();
const copy = translations[locale];
const formatter = new Intl.NumberFormat(locale, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function applyTranslations() {
  document.documentElement.lang = locale;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) {
      element.textContent = copy[key];
    }
  });

  footerPhi.textContent = copy.footerPhi;
  footerCredit.textContent = copy.footerCredit;
  heroPreview.textContent = copy.heroPreviewText;
}

function formatValue(value, unit) {
  return `${formatter.format(value)} ${unit}`;
}

function getScaledValue(base, power) {
  return base * PHI ** power;
}

function renderScale(base, unit) {
  scaleList.innerHTML = "";

  steps.forEach(({ key, power }) => {
    const value = getScaledValue(base, power);
    const item = document.createElement("article");
    item.className = "scale-item";

    item.innerHTML = `
      <span class="scale-step">${copy[key]}</span>
      <div class="scale-preview-wrap">
        <span class="scale-preview" style="font-size: ${value}${unit};">
          ${copy.previewText}
        </span>
      </div>
      <span class="scale-value">${formatValue(value, unit)}</span>
    `;

    scaleList.appendChild(item);
  });
}

function updateHeroPreview(base, unit) {
  heroPreview.style.fontSize = `${base}${unit}`;
}

function updateValues() {
  const base = Number.parseFloat(fontSizeInput.value);
  const unit = unitSelect.value;

  if (!Number.isFinite(base) || base <= 0) {
    smallerValue.textContent = "--";
    baseValue.textContent = "--";
    largerValue.textContent = "--";
    scaleList.innerHTML = "";
    heroPreview.style.fontSize = "";
    return;
  }

  smallerValue.textContent = formatValue(getScaledValue(base, -1), unit);
  baseValue.textContent = formatValue(base, unit);
  largerValue.textContent = formatValue(getScaledValue(base, 1), unit);

  updateHeroPreview(base, unit);
  renderScale(base, unit);
}

applyTranslations();
fontSizeInput.addEventListener("input", updateValues);
unitSelect.addEventListener("change", updateValues);
updateValues();
