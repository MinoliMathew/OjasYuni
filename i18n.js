const translations ={
    es: {
        "home.title": "OJAS YUNI TEST",
        "home.image": "images/BIOTIPO.svg",
        "home.imageAlt": "Ilustración que representa los doshas y temperamentos",
        "home.eyebrow": "OJAS YUNI TEST — Doshas y temperamentos hipocráticos",
        "home.heading": "Descubre tu verdadera <span>matriz</span> biológica",
        "home.intro": "Tu naturaleza real es perfecta tal como es. ¡Sé 100% fiel a ti!",
        "home.info": "Date el tiempo necesario para contestar cada pregunta y autodescubrirte.",
        "home.start": "Empezar <span>→</span>",

        "quiz.title": "Descubre tu Dosha/Biotipo",
        "quiz.eyebrow": "Descubre tu matriz biológica",
        "quiz.back": "← Regresar",
        "quiz.hint": "Escoge una respuesta para continuar",
        "result.eyebrow": "Tu matriz biológica",
        "result.restart": "Volver a empezar"
    },

    en: {
        "home.title": "OJAS YUNI TEST",
        "home.image": "images/engBIOTIPO.svg",
        "home.imageAlt": "Illustration representing the doshas and temperaments",
        "home.eyebrow": "OJAS YUNI TEST — Doshas and Hippocratic temperaments",
        "home.heading": "Discover your true biological <span>true self</span>",
        "home.intro": "Your true nature is perfect just as it is. Be 100% true to yourself!",
        "home.info": "Take all the time you need to answer each question and discover yourself.",
        "home.start": "Start <span>→</span>",

        "quiz.title": "Discover your Dosha/Biotype",
        "quiz.eyebrow": "Discover your biological matrix",
        "quiz.back": "← Back",
        "quiz.hint": "Choose an answer to continue",
        "result.eyebrow": "Your biological matrix",
        "result.restart": "Start over"
    }
}; 

function getLang() {
    try { return localStorage.getItem("lang") || "es";} catch { return "es";}
}

function applyLang(lang){
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const text = translations[lang][el.dataset.i18n];
        if (text !== undefined) el.innerHTML = text;
    });

    document.querySelectorAll("[data-i18n-src]").forEach(el => {
        const src = translations[lang][el.dataset.i18nSrc];
        if (src !== undefined) el.src = src;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
        const alt = translations[lang][el.dataset.i18nAlt];
        if (alt !== undefined) el.alt = alt;
    });

    const btn = document.getElementById("langToggle");
    if (btn) {
        btn.dataset.lang = lang;
        btn.setAttribute("aria-checked", lang === "en");
    }
    //new languafge
    document.dispatchEvent(new CustomEvent("langchange", {detail: lang}));
}

document.addEventListener("DOMContentLoaded", () => {
    applyLang(getLang());
    const btn = document.getElementById("langToggle");
    if (btn) {
        btn.addEventListener("click", () =>{
            const next = getLang() === "es" ? "en" : "es";
            try {localStorage.setItem("lang", next);} catch{}
            applyLang(next);
        });
    }
});