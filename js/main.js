(function () {
  var STORAGE_KEY = "site-lang";
  var copy = {
    pt: {
      title: "Caio Elias — Portfólio",
      description: "Portfólio de Caio Elias, engenheiro de pré-vendas com foco em redes e Data Center, em migração para engenharia de IA.",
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
      heroLead: "Redes e Data Center, com migração para engenharia de IA, agentes e automações.",
      aboutTitle: "Sobre mim",
      aboutBody: "Sou engenheiro de pré-vendas com foco em redes e Data Center, trabalhando com Cisco, Meraki, Arista e Nutanix. Estou migrando para engenharia de IA e construindo agentes e automações.",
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
      contactNote: "Somente GitHub e LinkedIn. Substitua os endereços reservados pelos seus links.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      footer: "Caio Elias"
    },
    en: {
      title: "Caio Elias — Portfolio",
      description: "Portfolio of Caio Elias, a pre-sales engineer focused on networks and Data Center, moving into AI engineering.",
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
      heroLead: "Networks and Data Center, moving into AI engineering, agents, and automation.",
      aboutTitle: "About me",
      aboutBody: "I am a pre-sales engineer focused on networks and Data Center, working with Cisco, Meraki, Arista, and Nutanix. I am moving into AI engineering and building agents and automations.",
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
      contactNote: "GitHub and LinkedIn only. Replace the reserved addresses with your links.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      footer: "Caio Elias"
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
