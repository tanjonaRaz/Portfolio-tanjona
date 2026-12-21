import React, { useState, useRef, useEffect, useLayoutEffect, useMemo, createContext, useContext } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";
import "./effects.css";
import Intro from "./Intro";
import FloatingCode from "./FloatingCode";
import CaseStudy from "./CaseStudy";
import TiltCard from "./TiltCard";

// Importations des images depuis le dossier assets
import myphoto from "./assets/Tanjona.webp";
import planteImg from "./assets/plante.webp";
import biblioImg from "./assets/biblio.webp";
import centreImg from "./assets/centre.webp";
import portfolioImg from "./assets/potfolio.webp";
import yayaImg from "./assets/yaya.webp";
import iseraImg from "./assets/isera.webp";

// Importations des icônes react-icons
import {
  FaCode, FaDatabase, FaPaintBrush, FaWrench, FaBars, FaChevronUp,
  FaLinkedin, FaWhatsapp, FaGithub, FaPaperPlane,
  FaUsers, FaHeart, FaComments, FaLightbulb, FaBookOpen, FaGamepad,
  FaMapMarkerAlt, FaUser, FaPhoneAlt, FaLanguage,
  FaCheckCircle, FaDownload, FaEnvelope, FaSun, FaMoon
} from "react-icons/fa";

/* ==========================================
   0. TRADUCTIONS (FR / EN)
   ========================================== */
const translations = {
  fr: {
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Parcours & Projets",
      contact: "Contact",
      toLight: "Passer en mode clair",
      toDark: "Passer en mode sombre",
      toggleMenu: "Ouvrir ou fermer le menu",
      language: "Langue",
    },
    hero: {
      hello: "Bonjour, je suis",
      role: "Développeur Web, Mobile & Logiciel",
      intro: "Passionné par la création d'applications modernes, performantes et intuitives. Capable de mener un projet de la conception à la réalisation.",
      seeProjects: "Voir mes projets",
      contactMe: "Me contacter",
    },
    about: {
      title: "À PROPOS DE MOI",
      p1: (
        <>
          Je suis un <b className="text-info">Développeur Passionné</b> spécialisé dans la création d'interfaces modernes et performantes. Curieux et rigoureux, je me consacre à la conception d'expériences web et mobiles fluides avec <b>React</b>, <b>React Native</b>, <b>Supabase</b> et <b>Vite</b>, tout en renforçant constamment mes compétences en back-end et bases de données.
        </>
      ),
      p2: "Mon objectif est d'allier clarté du code et efficacité pour concevoir des applications fiables et évolutives.",
      statYears: "Années de formation",
      statProjects: "Projets réalisés",
      statTechs: "Technologies",
      downloadCv: "Télécharger mon CV",
      infoTitle: "Informations",
      fullName: "Nom complet",
      city: "Ville",
      email: "Email",
      phone: "Tél",
      studies: "Niveau d'études",
      studiesValue: "L3 en Informatique",
      languages: "Langues",
      languagesValue: "Anglais, Français, Malagasy",
      availability: "Disponibilité",
      availabilityValue: "Immédiate",
      strengthsTitle: "Mes forces & intérêts",
      softSkills: [
        { name: "Travail d'équipe", desc: "Collaboration efficace et esprit du collectif." },
        { name: "Empathie", desc: "À l'écoute des besoins des utilisateurs et des collaborateurs." },
        { name: "Communication", desc: "Échanges clairs, constructifs et transparents." },
        { name: "Créativité", desc: "Recherche de solutions innovantes et designs soignés." },
        { name: "Apprentissage continu", desc: "Veille technologique constante et curiosité naturelle." },
        { name: "Jeux Vidéo & Passion", desc: "Développement de la logique, de la stratégie et des réflexes." },
      ],
    },
    skills: {
      title: "Mes Compétences",
      frontend: "Frontend",
      backend: "Backend",
      design: "Design",
      tools: "Outils",
    },
    projects: {
      title: "MES PROJETS",
      items: {
        yaya: {
          titre: "YAYA – Plateforme de livraison",
          description: "Plateforme de livraison pour Madagascar avec négociation du prix entre clients et livreurs : deux applications mobiles (client et livreur), connexion par SMS, suivi GPS en direct, chat et tableau de bord d'administration sécurisé avec double authentification.",
        },
        isera: {
          titre: "i-sera – Petites annonces",
          description: "Application de petites annonces pour Madagascar, en ligne sur le web : publication d'annonces avec photos, remplissage automatique par IA à partir d'une photo, messagerie en temps réel, fil d'actualités, favoris et profils.",
        },
        plantes: {
          titre: "Boutique de plantes en ligne",
          description: "Conception et développement d'un site web e-commerce complet pour la vente et la livraison de plantes d'intérieur.",
        },
        biblio: {
          titre: "Gestion de bibliothèque",
          description: "Système interne de gestion permettant d'enregistrer les emprunts, de suivre le stock de livres et d'administrer les abonnés.",
        },
        centre: {
          titre: "Gestion de centre de formation",
          description: "Application C# facilitant le suivi des formateurs, l'émargement des étudiants et la gestion administrative du centre de formation.",
        },
        portfolio: {
          titre: "Mon Portfolio React",
          description: "Création d'un portfolio moderne, interactif et responsive pour présenter mes compétences, mes projets et mon parcours.",
        },
      },
    },
    contact: {
      kicker: "CONTACTS",
      title: "Entrons en contact et collaborons ensemble",
      text: "Entrons en contact, échangeons nos idées et collaborons ensemble pour créer des projets innovants.",
      formTitle: "Envoie-moi un message",
      name: "Nom complet",
      namePh: "Votre nom et prénom",
      email: "Email",
      phone: "Téléphone",
      subject: "Sujet",
      subjectPh: "Sujet",
      message: "Message",
      messagePh: "Votre message...",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès !",
      error: "Vous n'êtes pas connecté à internet, réessayez ou contactez-moi via WhatsApp.",
    },
    footer: "Toujours en apprentissage continu",
    backToTop: "Retour en haut",
    caseLink: "Voir l'étude de cas",
    liveLink: "Voir le site",
    intro: { skip: "Passer" },
  },

  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      toggleMenu: "Open or close the menu",
      language: "Language",
    },
    hero: {
      hello: "Hello, I'm",
      role: "Web, Mobile & Software Developer",
      intro: "Passionate about building modern, high-performance and intuitive applications. Able to carry a project from design to delivery.",
      seeProjects: "See my projects",
      contactMe: "Contact me",
    },
    about: {
      title: "ABOUT ME",
      p1: (
        <>
          I am a <b className="text-info">Passionate Developer</b> specialized in building modern, high-performance interfaces. Curious and rigorous, I design smooth web and mobile experiences with <b>React</b>, <b>React Native</b>, <b>Supabase</b> and <b>Vite</b>, while constantly strengthening my back-end and database skills.
        </>
      ),
      p2: "My goal is to combine clean code and efficiency to build reliable, scalable applications.",
      statYears: "Years of study",
      statProjects: "Projects completed",
      statTechs: "Technologies",
      downloadCv: "Download my CV",
      infoTitle: "Information",
      fullName: "Full name",
      city: "City",
      email: "Email",
      phone: "Phone",
      studies: "Education level",
      studiesValue: "Bachelor's, year 3 (L3), Computer Science",
      languages: "Languages",
      languagesValue: "English, French, Malagasy",
      availability: "Availability",
      availabilityValue: "Immediate",
      strengthsTitle: "My strengths & interests",
      softSkills: [
        { name: "Teamwork", desc: "Effective collaboration and team spirit." },
        { name: "Empathy", desc: "Attentive to the needs of users and teammates." },
        { name: "Communication", desc: "Clear, constructive and transparent exchanges." },
        { name: "Creativity", desc: "Looking for innovative solutions and polished designs." },
        { name: "Continuous learning", desc: "Constant technology watch and natural curiosity." },
        { name: "Video Games & Passion", desc: "Building logic, strategy and reflexes." },
      ],
    },
    skills: {
      title: "My Skills",
      frontend: "Frontend",
      backend: "Backend",
      design: "Design",
      tools: "Tools",
    },
    projects: {
      title: "MY PROJECTS",
      items: {
        yaya: {
          titre: "YAYA – Delivery platform",
          description: "Delivery platform for Madagascar with price negotiation between clients and couriers: two mobile apps (client and courier), SMS sign-in, live GPS tracking, chat and a secure admin dashboard with two-factor authentication.",
        },
        isera: {
          titre: "i-sera – Classified ads",
          description: "Classified-ads app for Madagascar, live on the web: listings with photos, AI auto-fill from a photo, real-time messaging, news feed, favorites and profiles.",
        },
        plantes: {
          titre: "Online plant shop",
          description: "Design and development of a complete e-commerce website for selling and delivering indoor plants.",
        },
        biblio: {
          titre: "Library management",
          description: "Internal management system to record loans, track the book stock and manage members.",
        },
        centre: {
          titre: "Training center management",
          description: "C# application to track trainers, record student attendance and handle the center's administration.",
        },
        portfolio: {
          titre: "My React Portfolio",
          description: "A modern, interactive and responsive portfolio showcasing my skills, projects and background.",
        },
      },
    },
    contact: {
      kicker: "CONTACT",
      title: "Let's get in touch and work together",
      text: "Let's connect, exchange ideas and work together to create innovative projects.",
      formTitle: "Send me a message",
      name: "Full name",
      namePh: "Your first and last name",
      email: "Email",
      phone: "Phone",
      subject: "Subject",
      subjectPh: "Subject",
      message: "Message",
      messagePh: "Your message...",
      send: "Send message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "You are not connected to the internet. Please try again or contact me on WhatsApp.",
    },
    footer: "Always learning",
    backToTop: "Back to top",
    caseLink: "View the case study",
    liveLink: "Visit the site",
    intro: { skip: "Skip" },
  },
};

/* ==========================================
   0 bis. THÈME + LANGUE (mémorisés dans le navigateur)
   ========================================== */
const SiteContext = createContext(null);
const useSite = () => useContext(SiteContext);

const readStored = (key, allowed, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

const writeStored = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* navigation privée : on ignore */
  }
};

const systemTheme = () =>
  window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

/* ==========================================
   1. SOUS-COMPOSANT : NAVBAR (Responsive)
   ========================================== */
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, lang, setLang, theme, toggleTheme } = useSite();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark container py-4">
      <div className="container-fluid p-0 d-flex justify-content-between align-items-center">
        {/* Logo / Nom */}
        <div className="d-flex align-items-center">
          <div
            className="rounded-circle border border-info d-flex align-items-center justify-content-center me-2"
            style={{ width: "40px", height: "40px" }}
          >
            <small className="text-info fw-bold">TR</small>
          </div>
          <h5 className="mb-0 text-info fw-bold">Tanjona.R</h5>
        </div>

        {/* Langue, thème et bouton menu mobile */}
        <div className="d-flex align-items-center gap-2 order-lg-last">
          <div className="lang-switch" role="group" aria-label={t.nav.language}>
            <button
              type="button"
              className={lang === "fr" ? "active" : ""}
              onClick={() => setLang("fr")}
              aria-pressed={lang === "fr"}
            >
              FR
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}
            title={theme === "dark" ? t.nav.toLight : t.nav.toDark}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <button
            className="btn btn-outline-light border-0 d-lg-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={t.nav.toggleMenu}
          >
            <FaBars size={20} />
          </button>
        </div>

        {/* Liens de navigation responsives */}
        <div className={`collapse navbar-collapse justify-content-end ${isOpen ? "show d-block" : "d-none d-lg-flex"}`}>
          <div className="d-flex flex-column flex-lg-row gap-3 mt-3 mt-lg-0 align-items-center me-lg-3">
            <a href="#about" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>{t.nav.about}</a>
            <a href="#competences" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>{t.nav.skills}</a>
            <a href="#parcours" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>{t.nav.projects}</a>
            <a href="#contact" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>{t.nav.contact}</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

/* ==========================================
   2. SOUS-COMPOSANT : HERO
   ========================================== */
const Hero = () => {
  const { t } = useSite();

  return (
    <section className="hero-container container py-5">
      <FloatingCode />
      <div className="row align-items-center g-5">

        {/* COLONNE GAUCHE : Textes, boutons et réseaux sociaux */}
        <div className="col-lg-7 text-start pe-lg-5">
          <h5 className="hero-kicker fw-light mb-2 text-info">{t.hero.hello}</h5>

          <h1 className="hero-name display-3 fw-bold mb-2">
            Tanjona <span>RAZAFY</span>
          </h1>

          <h3 className="fw-semibold text-secondary mb-4">
            {t.hero.role}
          </h3>

          <p className="text-secondary fs-5 mb-5" style={{ maxWidth: "540px", lineHeight: "1.7" }}>
            {t.hero.intro}
          </p>

          {/* Boutons d'action */}
          <div className="d-flex flex-wrap align-items-center gap-3 mb-5">
            <a href="#parcours" className="btn btn-info text-white shadow btn-custom">
              {t.hero.seeProjects} &rarr;
            </a>
            <a href="#contact" className="btn btn-outline-info text-white btn-custom">
              {t.hero.contactMe}
            </a>
          </div>

          {/* Réseaux sociaux */}
          <div className="d-flex align-items-center gap-4 fs-4 text-info opacity-75 pt-2">
            <a href="https://github.com/tanjonaRaz" target="_blank" rel="noreferrer" className="text-info hover-info" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/tanjona-razafy-602955457/" target="_blank" rel="noreferrer" className="text-info hover-info" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://wa.me/261342717371" target="_blank" rel="noreferrer" className="text-info hover-info" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>

        {/* COLONNE DROITE : Photo de profil */}
        <div className="col-lg-5 text-center d-flex justify-content-center justify-content-lg-end">
          <div className="profile-img-container">
            <img src={myphoto} alt="Tanjona RAZAFY" className="main-profile-img" />
          </div>
        </div>

      </div>
    </section>
  );
};

/* ==========================================
   3. SOUS-COMPOSANT : À PROPOS
   ========================================== */
const softSkillIcons = [<FaUsers />, <FaHeart />, <FaComments />, <FaLightbulb />, <FaBookOpen />, <FaGamepad />];

const About = () => {
  const { t } = useSite();
  const a = t.about;

  return (
    <section id="about" className="container py-5 mt-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-white border-start border-info ps-3 d-inline-block">{a.title}</h2>
      </div>

      <div className="row g-4 align-items-stretch">

        {/* COLONNE GAUCHE : PRÉSENTATION + STATS + BOUTON CV */}
        <div className="col-lg-7 d-flex flex-column justify-content-between">
          <div>
            <p className="lead text-secondary lh-lg mb-4">{a.p1}</p>
            <p className="text-secondary fs-5 mb-4">{a.p2}</p>
          </div>

          {/* CHIFFRES / STATISTIQUES */}
          <div className="row text-center my-4 g-3">
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">3+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>{a.statYears}</small>
            </div>
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">5+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>{a.statProjects}</small>
            </div>
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">15+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>{a.statTechs}</small>
            </div>
          </div>

          {/* BOUTON TÉLÉCHARGER LE CV */}
          <div className="mb-4">
            <a
              href="/cv.pdf"
              download="CV_RAZAFIMAPIANDRIARIVELO_Tanjoniaina.pdf"
              className="btn btn-info text-white fw-bold px-4 py-3 rounded-pill shadow-lg d-inline-flex align-items-center gap-2"
             
            >
              <FaDownload /> {a.downloadCv}
            </a>
          </div>
        </div>

        {/* COLONNE DROITE : CARTE INFORMATIONS PERSONNELLES */}
        <div className="col-lg-5">
          <div className="card h-100 p-4 border-0 rounded-4 shadow-lg" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-main)" }}>
            <h4 className="fw-bold mb-4 text-info border-bottom border-secondary pb-3">{a.infoTitle}</h4>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li className="d-flex align-items-start gap-3">
                <FaUser className="text-info mt-1 fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.fullName}</strong>
                  <span className="fw-semibold">RAZAFIMAPIANDRIARIVELO Tanjoniaina David Fracklin</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaMapMarkerAlt className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.city}</strong>
                  <span className="fw-semibold">Antsirabe</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaEnvelope className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.email}</strong>
                  <a href="mailto:tanjonarazafy12@gmail.com" className="text-white text-decoration-none fw-semibold hover-info">
                    tanjonarazafy12@gmail.com
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaPhoneAlt className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.phone}</strong>
                  <a href="tel:+261342717371" className="text-white text-decoration-none fw-semibold">
                    034 27 173 71
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaBookOpen className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.studies}</strong>
                  <span className="fw-semibold">{a.studiesValue}</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaLanguage className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.languages}</strong>
                  <span className="fw-semibold">{a.languagesValue}</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3 pt-2 border-top border-secondary">
                <FaCheckCircle className="text-success fs-5" />
                <div>
                  <strong className="text-secondary d-block small">{a.availability}</strong>
                  <span className="badge bg-success text-white">{a.availabilityValue}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* TIMELINE VERTICALE DES FORCES & INTÉRÊTS */}
      <div className="mt-5 pt-4">
        <h4 className="text-white mb-5 text-center fw-bold">{a.strengthsTitle}</h4>

        <div className="vertical-timeline position-relative mx-auto" style={{ maxWidth: "750px" }}>

          {/* Ligne verticale néon */}
          <div className="timeline-line"></div>

          {/* Liste des éléments en vertical */}
          {a.softSkills.map((skill, index) => (
            <div key={index} className="timeline-item position-relative mb-4 ps-5">

              {/* Point lumineux sur la ligne */}
              <div className="timeline-dot d-flex align-items-center justify-content-center">
                <div className="timeline-dot-inner"></div>
              </div>

              {/* Carte de contenu */}
              <div className="timeline-card p-4 rounded-4">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="timeline-icon text-info fs-4">
                    {softSkillIcons[index]}
                  </div>
                  <h5 className="text-white fw-bold mb-0">{skill.name}</h5>
                </div>
                <p className="text-secondary mb-0 small">{skill.desc}</p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

/* ==========================================
   4. SOUS-COMPOSANT : COMPÉTENCES
   ========================================== */
const Competences = () => {
  const { t } = useSite();

  const categories = [
    {
      titre: t.skills.frontend,
      icone: <FaCode />,
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "React Native", "Expo", "Vue.js", "Tailwind CSS", "Bootstrap5", "MapLibre", "Flutter", "Dart"]
    },
    {
      titre: t.skills.backend,
      icone: <FaDatabase />,
      skills: ["PHP", "MySQL", "PostgreSQL", "Supabase", "Firebase", "Node.js", "Python", "C#"]
    },
    {
      titre: t.skills.design,
      icone: <FaPaintBrush />,
      skills: ["Canva", "Photoshop", "Figma", "Illustrator"]
    },
    {
      titre: t.skills.tools,
      icone: <FaWrench />,
      skills: ["Git", "GitHub", "pnpm", "Vite", "Xamp", "Node.js", "VS Code", "Android SDK", "Vercel", "Netlify"]
    }
  ];

  return (
    <section id="competences" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-white mb-2">{t.skills.title}</h2>
        <div className="title-underline mx-auto"></div>
      </div>

      <div className="row g-4 justify-content-center">
        {categories.map((cat, idx) => (
          <div key={idx} className="col-12 col-sm-6 col-lg-3">
            <div className="skills-card text-center p-4 h-100 d-flex flex-column align-items-center">

              <div className="icon-box d-flex align-items-center justify-content-center mb-3">
                {cat.icone}
              </div>

              <h3 className="h4 fw-bold text-white mb-4">{cat.titre}</h3>

              <div className="d-flex flex-wrap justify-content-center gap-2 mt-auto">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ==========================================
   5. SOUS-COMPOSANT : PARCOURS & RÉALISATIONS
   ========================================== */
const PROJECT_DATA = [
  { id: "yaya", caseStudy: "#yaya", techs: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Firebase", "React", "Vite"], image: yayaImg },
  { id: "isera", caseStudy: "#isera", live: "https://tanzynova-isera.netlify.app/", techs: ["Flutter", "Dart", "Supabase", "PostgreSQL", "WebRTC"], image: iseraImg },
  { id: "plantes", techs: ["PHP", "HTML", "CSS", "Bootstrap", "JavaScript"], image: planteImg },
  { id: "biblio", techs: ["PHP", "CSS", "MySQL"], image: biblioImg },
  { id: "centre", techs: ["C#", ".NET", "SQL Server"], image: centreImg },
  { id: "portfolio", techs: ["React", "Vite", "Bootstrap", "CSS"], image: portfolioImg },
];

const Parcours = () => {
  const { t } = useSite();

  return (
    <section id="parcours" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-white border-start border-info ps-3 d-inline-block">
          {t.projects.title}
        </h2>
      </div>

      <div className="row g-4">
        {PROJECT_DATA.map((projet) => {
          const text = t.projects.items[projet.id];
          return (
            <div key={projet.id} className="col-md-6 col-lg-4">
              <TiltCard className="card project-card project-card-custom h-100 border-0 rounded-4 overflow-hidden shadow-lg">

                <div className="project-img-wrapper">
                  <img
                    src={projet.image}
                    alt={text.titre}
                    className="project-img"
                  />
                </div>

                <div className="card-body p-4 d-flex flex-column justify-content-between" style={{ backgroundColor: "var(--bg-card)" }}>
                  <div>
                    <h4 className="fw-bold text-white mb-2 fs-5">{text.titre}</h4>
                    <p className="text-secondary small mb-3" style={{ lineHeight: "1.6" }}>
                      {text.description}
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    {projet.techs.map((tech, i) => (
                      <span key={i} className="badge project-tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {projet.caseStudy && (
                    <a href={projet.caseStudy} className="cs-link">
                      {t.caseLink} &rarr;
                    </a>
                  )}
                  {projet.live && (
                    <a href={projet.live} target="_blank" rel="noopener noreferrer" className="cs-link ms-3">
                      {t.liveLink} &rarr;
                    </a>
                  )}

                </div>

              </TiltCard>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* ==========================================
   6. SOUS-COMPOSANT : CONTACT
   ========================================== */
const Contact = () => {
  const { t } = useSite();
  const c = t.contact;
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const socialLinks = [
    { nom: "LinkedIn", icone: <FaLinkedin />, url: "https://www.linkedin.com/in/tanjona-razafy-602955457/", badgeClass: "bg-primary" },
    { nom: "WhatsApp", icone: <FaWhatsapp />, url: "https://wa.me/261342717371", badgeClass: "bg-success" },
    { nom: "GitHub", icone: <FaGithub />, url: "https://github.com/tanjonaRaz", badgeClass: "bg-secondary" }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    const SERVICE_ID = "service_4cq4zfi";
    const TEMPLATE_ID = "template_oo7elas";
    const PUBLIC_KEY = "Kob9tQiN0GkjQmDrK";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
          setStatus("success");
          formRef.current.reset();
      }, (error) => {
          setStatus("error");
          console.error("EmailJS Error:", error.text);
      });
  };

  return (
    <section id="contact" className="container py-5 mt-5">
      <div className="text-center mb-5">
        <h5 className="text-info text-uppercase fw-bold" style={{ letterSpacing: "2px" }}>{c.kicker}</h5>
        <h2 className="text-white fw-bold">{c.title}</h2>
      </div>

      <div className="row g-4 justify-content-center">

        {/* CARTE DE GAUCHE : COORDONNÉES */}
        <div className="col-lg-6">
          <div className="card h-100 p-4 border-0 rounded-4 shadow" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-main)" }}>
            <div className="row align-items-center h-100">
              <div className="col-md-5 text-center mb-3 mb-md-0">
                <img
                  src={myphoto}
                  alt="Tanjona Razafy"
                  className="img-fluid rounded-3 object-fit-cover shadow"
                  style={{ maxHeight: "250px", width: "100%" }}
                />
              </div>

              <div className="col-md-7">
                <h3 className="fw-bold mb-3 text-white">Tanjona Razafy</h3>

                <div className="mb-4">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="text-info fw-bold">+261 34 27 173 71</span>
                    <a href="https://wa.me/261342717371" target="_blank" rel="noreferrer" className="badge bg-success text-decoration-none px-2 py-1">
                      <FaWhatsapp className="me-1" /> WhatsApp
                    </a>
                  </div>
                </div>

                <p className="text-secondary mb-4" style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
                  {c.text}
                </p>

                <div className="d-flex align-items-center mb-3">
                  <div className="bg-info rounded-3 p-2 d-flex align-items-center justify-content-center me-3" style={{ width: "35px", height: "35px" }}>
                    <FaEnvelope className="text-white" />
                  </div>
                  <span className="text-secondary">tanjonarazafy12@gmail.com</span>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-3">
                  {socialLinks.map((link, i) => (
                    <a key={i} href={link.url} target="_blank" rel="noreferrer" className={`badge ${link.badgeClass} text-decoration-none px-2 py-1 d-flex align-items-center gap-1`}>
                      {link.icone} <span>{link.nom}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARTE DE DROITE : FORMULAIRE */}
        <div className="col-lg-6">
          <div className="card h-100 p-4 border-0 rounded-4 shadow" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-main)" }}>
            <h4 className="text-center mb-4 fw-bold text-white">{c.formTitle}</h4>

            <form ref={formRef} onSubmit={sendEmail} className="contact-form">
              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">{c.name}</label>
                  <input type="text" name="user_name" className="form-control" placeholder={c.namePh} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">{c.email}</label>
                  <input type="email" name="user_email" className="form-control" placeholder="exemple@gmail.com" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">{c.phone}</label>
                  <input type="text" name="user_phone" className="form-control" placeholder="+261 XX XX XXX XX" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">{c.subject}</label>
                  <input type="text" name="subject" className="form-control" placeholder={c.subjectPh} required />
                </div>

                <div className="col-12">
                  <label className="form-label small text-secondary fw-semibold">{c.message}</label>
                  <textarea name="message" className="form-control" rows="4" placeholder={c.messagePh} required></textarea>
                </div>

                <div className="col-12 mt-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-info w-100 py-2.5 text-white fw-bold d-flex align-items-center justify-content-center gap-2 rounded-3"
                   
                  >
                    {status === "sending" ? c.sending : c.send} <FaPaperPlane />
                  </button>
                </div>

                {status === "success" && (
                  <div className="alert alert-success mt-3 text-center">{c.success}</div>
                )}
                {status === "error" && (
                  <div className="alert alert-danger mt-3 text-center">{c.error}</div>
                )}

              </div>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ==========================================
   7. COMPOSANT PRINCIPAL : PORTFOLIO
   ========================================== */
const Portfolio = () => {
  const [lang, setLang] = useState(() => readStored("lang", ["fr", "en"], "fr"));
  const [theme, setTheme] = useState(() => readStored("theme", ["dark", "light"], systemTheme()));

  // Applique le thème avant l'affichage pour éviter un flash de couleur
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    writeStored("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    writeStored("lang", lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
      t: translations[lang],
    }),
    [lang, theme]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <SiteContext.Provider value={value}>
      <Intro skipLabel={value.t.intro.skip} />
      <div className="container-fluid p-0" style={{ color: "var(--text-main)", minHeight: "100vh" }}>

        <Navigation />

        <Hero />

        <About />

        <Competences />

        <Parcours />

        <CaseStudy lang={lang} project="yaya" />

        <CaseStudy lang={lang} project="isera" />

        <Contact />

        <footer className="text-center py-5 opacity-50">
          <p>{value.t.footer} <span className="ms-2">📈</span></p>
        </footer>

        {/* Bouton flottant retour en haut */}
        <button
          onClick={scrollToTop}
          className="btn btn-info rounded-circle text-white shadow-lg d-flex align-items-center justify-content-center"
          style={{ position: "fixed", bottom: "20px", right: "20px", width: "50px", height: "50px", zIndex: 1000 }}
          aria-label={value.t.backToTop}
        >
          <FaChevronUp />
        </button>

      </div>
    </SiteContext.Provider>
  );
};

export default Portfolio;
