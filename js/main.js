(function () {
  var STORAGE_KEY = "site-lang";
  var copy = {
    pt: {
      title: "Caio EES — Portfólio",
      description: "Portfólio de Caio EES. Foco anterior em redes e Data Center; do final de 2026 em diante, foco 100% em IA.",
      skip: "Ir para o conteúdo",
      navLabel: "Seções",
      navAbout: "Sobre mim",
      navProjects: "Projetos",
      navCerts: "Certificações",
      navContact: "Contato",
      langButton: "English",
      langPressed: "false",
      heroKicker: "Portfólio",
      heroRole: "Engenheiro de Pré-vendas",
      heroLead: "Eu era focado em redes e Data Center. Do final de 2026 em diante, meu foco é 100% em IA.",
      aboutTitle: "Sobre mim",
      aboutBody: "Sou engenheiro de pré-vendas. Eu era focado em redes e Data Center, com Cisco, Meraki, Arista e Nutanix. Do final de 2026 em diante, meu foco é 100% em IA.",
      projectsTitle: "Projetos",
      projectsNote: "Espaços reservados para você preencher. Nenhum projeto foi inventado.",
      projectTitle: "Título do projeto",
      projectDesc: "Descrição curta do projeto.",
      projectTechLabel: "Tecnologias:",
      projectTech: "Tecnologia 1, Tecnologia 2",
      projectLink: "Link do projeto",
      certsTitle: "Certificações",
      certsNote: "Espaços reservados para você preencher. Nenhuma certificação foi inventada.",
      certTitle: "Nome da certificação",
      certIssuer: "Emissor",
      certLink: "Link da certificação",
      contactTitle: "Contato",
      contactNote: "GitHub, LinkedIn, X e outros links. Substitua os endereços reservados pelos seus.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      xLabel: "X",
      footer: "Caio EES"
    },
    en: {
      title: "Caio EES — Portfolio",
      description: "Portfolio of Caio EES. Previously focused on networks and Data Center; from the end of 2026 onward, 100% focused on AI.",
      skip: "Skip to content",
      navLabel: "Sections",
      navAbout: "About me",
      navProjects: "Projects",
      navCerts: "Certifications",
      navContact: "Contact",
      langButton: "Português",
      langPressed: "true",
      heroKicker: "Portfolio",
      heroRole: "Pre-sales Engineer",
      heroLead: "I used to focus on networks and Data Center. From the end of 2026 onward, my focus is 100% on AI.",
      aboutTitle: "About me",
      aboutBody: "I am a pre-sales engineer. I used to focus on networks and Data Center, working with Cisco, Meraki, Arista, and Nutanix. From the end of 2026 onward, my focus is 100% on AI.",
      projectsTitle: "Projects",
      projectsNote: "Reserved spaces for you to fill in. No projects were invented.",
      projectTitle: "Project title",
      projectDesc: "Short project description.",
      projectTechLabel: "Technologies:",
      projectTech: "Technology 1, Technology 2",
      projectLink: "Project link",
      certsTitle: "Certifications",
      certsNote: "Reserved spaces for you to fill in. No certifications were invented.",
      certTitle: "Certification name",
      certIssuer: "Issuer",
      certLink: "Certification link",
      contactTitle: "Contact",
      contactNote: "GitHub, LinkedIn, X, and other links. Replace the reserved addresses with your own.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      xLabel: "X",
      footer: "Caio EES"
    }
  };

  function currentLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    return saved === "en" ? "en" : "pt";
  }

  function applyLang(lang) {
    var strings = copy[lang];
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = strings.title;

    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", strings.description);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (strings[key]) {
        node.textContent = strings[key];
      }
    });

    document.querySelectorAll("[data-pt][data-en]").forEach(function (node) {
      var text = lang === "en" ? node.getAttribute("data-en") : node.getAttribute("data-pt");
      if (text) {
        node.textContent = text;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-aria");
      if (strings[key]) {
        node.setAttribute("aria-label", strings[key]);
      }
    });

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", strings.langPressed);
      toggle.setAttribute("aria-label", lang === "en" ? "Switch to Portuguese" : "Mudar para inglês");
    }
  }

  function setLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Keep the language change even if storage is unavailable. */
    }
    applyLang(lang);
  }

  document.addEventListener("click", function (event) {
    var placeholder = event.target.closest("[data-placeholder]");
    if (placeholder) {
      event.preventDefault();
    }
  });

  var toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      setLang(currentLang() === "en" ? "pt" : "en");
    });
  }

  applyLang(currentLang());
})();
