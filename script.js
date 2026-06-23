const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
document.documentElement.dataset.motion = hasGsap ? "gsap" : "fallback";

const pageMeta = {
  en: {
    lang: "en",
    title: "PickParts Metals | Precision Stamping & Sheet Metal Fabrication",
    description:
      "PickParts Metals is a professional stamping die and sheet metal fabrication manufacturer in Shunde, Foshan, with 30+ years of mold design and production experience.",
  },
  zh: {
    lang: "zh-CN",
    title: "贝格柏五金 | 精密冲压模具与钣金加工制造商",
    description:
      "贝格柏始创于1993年，专注五金模具开发、冲压加工、焊接加工与组件加工，拥有ISO9001和IATF16949认证体系。",
  },
};

const languageButtons = document.querySelectorAll("[data-lang-target]");
const translatableItems = document.querySelectorAll("[data-i18n]");
const localizedImages = document.querySelectorAll("[data-src-en][data-src-zh]");
const descriptionMeta = document.querySelector('meta[name="description"]');
const assetVersion = "20260623-3";
let activeLanguage = "en";

function versionedAsset(source) {
  if (!source || source.includes("?")) {
    return source;
  }

  return `${source}?v=${assetVersion}`;
}

function getInitialLanguage() {
  const savedLanguage = localStorage.getItem("pickparts-language");
  if (savedLanguage === "en" || savedLanguage === "zh") {
    return savedLanguage;
  }

  return navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function setLanguage(language) {
  const currentLanguage = pageMeta[language] ? language : "en";
  const meta = pageMeta[currentLanguage];
  activeLanguage = currentLanguage;

  document.documentElement.lang = meta.lang;
  document.title = meta.title;
  descriptionMeta?.setAttribute("content", meta.description);
  document.documentElement.dataset.language = currentLanguage;

  translatableItems.forEach((item) => {
    const value = item.dataset[currentLanguage];
    if (value) {
      item.textContent = value;
    }
  });

  localizedImages.forEach((image) => {
    const source = image.dataset[`src${currentLanguage === "zh" ? "Zh" : "En"}`];
    const versionedSource = versionedAsset(source);
    if (versionedSource && image.getAttribute("src") !== versionedSource) {
      image.setAttribute("src", versionedSource);
    }
  });

  document.querySelectorAll("[data-image-en][data-image-zh]").forEach((item) => {
    item.dataset.image = versionedAsset(currentLanguage === "zh" ? item.dataset.imageZh : item.dataset.imageEn);
  });

  const activeStep = document.querySelector(".process-step.is-active");
  const processImage = document.querySelector("#process-image");
  if (activeStep && processImage) {
    processImage.setAttribute("src", activeStep.dataset.image);
    processImage.setAttribute("alt", activeStep.querySelector("h3")?.textContent || "");
  }

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.langTarget === currentLanguage);
    button.setAttribute("aria-pressed", button.dataset.langTarget === currentLanguage ? "true" : "false");
  });

  localStorage.setItem("pickparts-language", currentLanguage);

  if (hasGsap) {
    ScrollTrigger.refresh();
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langTarget));
});

setLanguage(getInitialLanguage());

document.querySelectorAll("[data-image-en], [data-image-zh], [data-src-en], [data-src-zh]").forEach((item) => {
  ["imageEn", "imageZh", "srcEn", "srcZh"].forEach((key) => {
    if (!item.dataset[key]) {
      return;
    }

    const image = new Image();
    image.src = versionedAsset(item.dataset[key]);
  });
});

if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".progress", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  gsap.from(".hero-media", {
    scale: 1.18,
    duration: 1.8,
    ease: "power3.out",
  });

  gsap.from(".reveal", {
    y: 36,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out",
  });

  gsap.utils.toArray(".reveal-card").forEach((card, index) => {
    gsap.from(card, {
      y: 42,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.04,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 82%",
      },
    });
  });

  gsap.utils.toArray(".reveal-image").forEach((frame) => {
    gsap.from(frame.querySelector("img"), {
      scale: 1.12,
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: frame,
        start: "top 80%",
      },
    });
  });

  gsap.to(".factory-visual", {
    yPercent: -12,
    scale: 1.04,
    ease: "none",
    scrollTrigger: {
      trigger: ".factory",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  const steps = gsap.utils.toArray(".process-step");
  const processImage = document.querySelector("#process-image");
  let activeProcessIndex = -1;

  ScrollTrigger.create({
    trigger: ".process-section",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      const index = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
      setActiveStep(steps[index], index);
    },
  });

  steps.forEach((step, index) => {
    step.addEventListener("mouseenter", () => setActiveStep(step, index));
    step.addEventListener("focusin", () => setActiveStep(step, index));
  });

  setActiveStep(steps[0], 0);

  function setActiveStep(activeStep, index = steps.indexOf(activeStep)) {
    if (!activeStep || index === activeProcessIndex) {
      return;
    }

    activeProcessIndex = index;
    const image = activeStep.dataset.image;
    steps.forEach((step) => step.classList.toggle("is-active", step === activeStep));

    if (processImage.getAttribute("src") === image) {
      return;
    }

    gsap.to(processImage, {
      opacity: 0,
      scale: 1.04,
      duration: 0.22,
      ease: "power1.out",
      onComplete: () => {
        processImage.setAttribute("src", image);
        processImage.setAttribute("alt", activeStep.querySelector("h3").textContent);
        gsap.fromTo(
          processImage,
          { opacity: 0, scale: 1.02 },
          { opacity: 1, scale: 1, duration: 0.48, ease: "power2.out" }
        );
      },
    });
  }
} else {
  document.querySelector(".progress").style.width = "100%";
}
