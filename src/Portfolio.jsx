import emailjs from "@emailjs/browser";
import React, { useState, useRef } from "react"; // <-- Ajout de useRef ici !
import "./App.css";
// Assure-toi que ton image est bien dans src/assets/tanjona.jpeg
import myphoto from "./assets/Tanjona.jpeg"; 

// IMPORT DES ICÔNES LOCALES (Fonctionnent sans connexion internet !)
import { 
  FaCode, FaTerminal, FaDatabase, FaToolbox, FaSun, FaBars, FaChevronUp,
  FaLinkedin, FaWhatsapp, FaFacebook, FaInstagram, FaGithub, FaPaperPlane,
  FaUsers, FaHeart, FaComments, FaLightbulb, FaBookOpen, FaGamepad, 
  FaSeedling, FaBook, FaSchool, FaGraduationCap, FaEnvelope, FaMapMarkerAlt
} from "react-icons/fa";
import { FaReact } from "react-icons/fa6";

/* ==========================================
   1. SOUS-COMPOSANT : NAVBAR (Responsive)
   ========================================== */
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark container py-4">
      <div className="container-fluid p-0 d-flex justify-content-between align-items-center">
        {/* Logo / Nom */}
        <div className="d-flex align-items-center">
          <div className="rounded-circle border border-info d-flex align-items-center justify-content-center me-2" style={{width: '40px', height: '40px'}}>
            <small className="text-info fw-bold">TR</small>
          </div>
          <h5 className="mb-0 text-info fw-bold">Tanjona.R</h5>
        </div>

        {/* Bouton Toggle Mobile */}
        <button 
          className="btn btn-outline-light border-0 d-lg-none" 
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaBars size={20} />
        </button>

        {/* Liens de navigation responsives */}
        <div className={`collapse navbar-collapse justify-content-end ${isOpen ? "show d-block" : "d-none d-lg-flex"}`}>
          <div className="d-flex flex-column flex-lg-row gap-3 mt-3 mt-lg-0 align-items-center">
            <a href="#about" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>À propos</a>
            <a href="#competences" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>Compétences</a>
            <a href="#parcours" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>Parcours & Projets</a>
            <a href="#contact" className="text-decoration-none text-white opacity-75 hover-info px-2" onClick={() => setIsOpen(false)}>Contact</a>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

/* ==========================================
   2. SOUS-COMPOSANT : HERO (Introduction)
   ========================================== */
const Hero = () => {
  return (
    <section className="hero-container container text-center">
      <h3 className="fw-light mb-1 text-white">Bonjour ! moi c'est...</h3>
      <h1 className="display-3 fw-bold text-info mb-4">Tanjona RAZAFY</h1>
      
      {/* Liens rapides Réseaux Sociaux */}
      <div className="d-flex justify-content-center gap-4 mb-4 fs-3 text-info opacity-75">
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-info"><FaLinkedin /></a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-info"><FaGithub /></a>
        <a href="https://wa.me/261342717371" target="_blank" rel="noreferrer" className="text-info"><FaWhatsapp /></a>
      </div>

      <p className="text-secondary mb-5 fs-5">Passionné par le Développement Web / Logiciel |</p>

      <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 mb-5">
        <a href="#parcours" className="btn btn-info text-white shadow px-4 py-2">Voir mes projets</a>
        <a href="#contact" className="btn btn-outline-info text-white px-4 py-2">Me contacter</a>
      </div>

      {/* PHOTO AVEC BADGES FLOTTANTS */}
      <div className="profile-img-container mx-auto">
        <img src={myphoto} alt="Profil" className="main-profile-img" />
        
        <div className="floating-badge badge-web">
          <FaCode className="me-2" /> 
          <div>Développeur <br/> <small>Web/Mobile</small></div>
        </div>
        
        <div className="floating-badge badge-front">
          <FaTerminal className="me-2" /> 
          <div>Développeur <br/> <small>Back-end</small></div>
        </div>
        
        <div className="floating-badge badge-collab">
          <FaUsers className="me-2" /> Prêt à collaborer
        </div>
      </div>
    </section>
  );
};

/* ==========================================
   3. SOUS-COMPOSANT : À PROPOS (Avec Soft Skills)
   ========================================== */
const About = () => {
  const softSkills = [
    { name: "Travail d'équipe", icone: <FaUsers className="text-info" /> },
    { name: "Empathie", icone: <FaHeart className="text-danger" /> },
    { name: "Communication", icone: <FaComments className="text-warning" /> },
    { name: "Créativité", icone: <FaLightbulb className="text-success" /> },
    { name: "Apprendre", icone: <FaBookOpen className="text-primary" /> },
    { name: "Jeux Vidéo", icone: <FaGamepad className="text-secondary" /> }
  ];

  return (
    <section id="about" className="container py-5 mt-5">
      <div className="text-center">
        <h2 className="about-title mb-4">À PROPOS DE MOI</h2>
        
        <div className="row justify-content-center">
          <div className="col-lg-9 text-start">
            <p className="lead text-secondary lh-lg mb-5">
              Je m'appelle <span className="name-box">Tanjona</span>, développeur front-end en formation. 
              Passionné par la création d'interfaces modernes, je me spécialise dans l'utilisation 
              de <b>React</b>, <b>Bootstrap CSS</b> et <b>Vite</b> pour concevoir des expériences web fluides. 
              Curieux et motivé, j'aime progresser continuellement.
            </p>

            {/* Grille des Soft Skills & Passions */}
            <h4 className="text-white mb-4">Mes forces & intérêts</h4>
            <div className="row g-3 mb-5">
              {softSkills.map((skill, index) => (
                <div key={index} className="col-6 col-md-4">
                  <div className="card bg-dark border-secondary p-3 d-flex align-items-center gap-3 flex-row h-100">
                    <div className="fs-4">{skill.icone}</div>
                    <span className="text-light fw-semibold">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Carte Vision du Développement */}
            <div className="philosophy-card shadow-lg mt-4">
              <div className="philosophy-line"></div>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h4 className="text-info fw-bold mb-0">Ma vision du développement</h4>
                <FaGraduationCap className="text-warning fs-3" />
              </div>
              <p className="text-secondary fs-5">
                Je considère le développement comme un art structuré : comprendre le problème avant 
                d’écrire la moindre ligne, privilégier la clarté à la complexité, et construire des solutions durables plutôt
                <span className="highlight-blue"> que rapides.</span> Chaque projet est pour moi une opportunité d’apprendre,
                d’améliorer ma logique <span className="highlight-blue">et de renforcer mes bases.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================
   4. SOUS-COMPOSANT : COMPÉTENCES
   ========================================== */
const Competences = () => {
  const categoriesComp = [
    { 
      titre: "Développement Web (Front-End)", 
      icone: <FaCode className="text-white" />, 
      techs: ["HTML", "CSS", "Bootstrap", "Tailwind", "JavaScript", "React JS", "Vue.js", "TypeScript"] 
    },
    { 
      titre: "Cadre Back-End", 
      icone: <FaTerminal className="text-white" />, 
      techs: ["PHP", "Java", "C#", "Python"] 
    },
    { 
      titre: "Bases de données & SQL", 
      icone: <FaDatabase className="text-white" />, 
      techs: ["SQL", "MySQL", "SQLite", "PostgreSQL"] 
    },
    { 
      titre: "Outils de travail", 
      icone: <FaToolbox className="text-white" />, 
      techs: ["GitHub", "Vercel", "VS Code", "GitLab", "Netlify", "Cursor"] 
    }
  ];

  return (
    <section id="competences" className="container py-5">
      <h2 className="fw-bold mb-5 border-start border-info ps-3 text-white">COMPÉTENCES</h2>
      <div className="row">
        {categoriesComp.map((cat, index) => (
          <div key={index} className="col-md-6 mb-4">
            <div className="card custom-card p-4 h-100">
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-info d-flex align-items-center justify-content-center shadow" style={{ width: '50px', height: '50px' }}>
                  {cat.icone}
                </div>
                <h4 className="ms-3 mb-0 fw-bold text-white">{cat.titre}</h4>
              </div>
              <div className="d-flex flex-wrap gap-2 mb-3">
                {cat.techs.map((t, i) => (
                  <span key={i} className="badge tech-badge rounded-2">{t}</span>
                ))}
              </div>
              <a href="#contact" className="text-info text-decoration-none small mt-auto">ME DEMANDER CONSEIL →</a>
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
const Parcours = () => {
  const projets = [
    {
      titre: "Boutique de plantes en ligne",
      techno: "PHP",
      icone: <FaSeedling className="text-success fs-3" />,
      description: "Conception et développement d'un site web e-commerce complet pour la vente et livraison de plantes d'intérieur."
    },
    {
      titre: "Gestion d'application de bibliothèque",
      techno: "Logiciel PHP",
      icone: <FaBook className="text-info fs-3" />,
      description: "Système interne de gestion permettant d'enregistrer les emprunts, de suivre le stock de livres et de gérer les abonnés."
    },
    {
      titre: "Gestion de centre de formation (PHP)",
      techno: "PHP & Base de données",
      icone: <FaSchool className="text-warning fs-3" />,
      description: "Application web facilitant le suivi des formateurs, l'émargement des étudiants et la planification des modules de cours."
    },
    {
      titre: "Gestion de centre de formation (JAVA)",
      techno: "JAVA & Base de données",
      icone: <FaReact className="text-warning fs-3" />,
      description: "Application web facilitant le suivi des formateurs, l'émargement des étudiants et la planification des modules de cours."
    },
    {
      titre: "Gestion de centre de formation (C#)",
      techno: "Application Desktop C#",
      icone: <FaTerminal className="text-primary fs-3" />,
      description: "Développement d'une application lourde (.apk / .exe) optimisée pour la gestion administrative hors-ligne d'un établissement d'enseignement."
    }
  ];

  return (
    <section id="parcours" className="container py-5">
      <h2 className="fw-bold mb-5 border-start border-info ps-3 text-white">MON PARCOURS & RÉALISATIONS</h2>
      <div className="row">
        {projets.map((projet, index) => (
          <div key={index} className="col-md-6 mb-4">
            <div className="card custom-card p-4 h-100 border border-secondary bg-opacity-10">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="p-3 bg-dark rounded-3 border border-secondary">
                  {projet.icone}
                </div>
                <div>
                  <h4 className="mb-0 fw-bold text-white">{projet.titre}</h4>
                  <span className="badge bg-info text-white mt-1">{projet.techno}</span>
                </div>
              </div>
              <p className="text-secondary">{projet.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ==========================================
   6. SOUS-COMPOSANT : CONTACT (Design 2 Cartes)
   ========================================== */
const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState(""); // Pour afficher un message de succès ou d'erreur

  const socialLinks = [
    { nom: "LinkedIn", icone: <FaLinkedin />, url: "https://linkedin.com", badgeClass: "bg-primary" },
    { nom: "WhatsApp", icone: <FaWhatsapp />, url: "https://wa.me/261342717371", badgeClass: "bg-success" },
    { nom: "GitHub", icone: <FaGithub />, url: "https://github.com", badgeClass: "bg-secondary" }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    const SERVICE_ID = "service_4cq4zfi"; 
    const TEMPLATE_ID = "template_oo7elas";
    const PUBLIC_KEY = "Kob9tQiN0GkjQmDrK";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
          setStatus("success");
          formRef.current.reset(); // Vide le formulaire après envoi
      }, (error) => {
          setStatus("error");
          console.log(error.text);
      });
  };

  return (
    <section id="contact" className="container py-5 mt-5">
      <div className="text-center mb-5">
        <h5 className="text-info text-uppercase fw-bold" style={{ letterSpacing: "2px" }}>CONTACTS</h5>
        <h2 className="text-white fw-bold">Entrons en contact et collaborons ensemble</h2>
      </div>

      <div className="row g-4 justify-content-center">
        
        {/* CARTE DE GAUCHE : COORDONNÉES */}
        <div className="col-lg-6">
          <div className="card h-100 p-4 border-0 rounded-4 shadow" style={{ backgroundColor: "#111a36", color: "#fff" }}>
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
                  Entrons en contact, échangeons nos idées et collaborons ensemble pour créer des projets innovants.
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
          <div className="card h-100 p-4 border-0 rounded-4 shadow" style={{ backgroundColor: "#111a36", color: "#fff" }}>
            <h4 className="text-center mb-4 fw-bold text-white">Envoie-moi un message</h4>
            
            <form ref={formRef} onSubmit={sendEmail} className="contact-form">
              <div className="row g-3">
                
                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Nom complet </label>
                  <input type="text" name="user_name" className="form-control" placeholder="Votre nom et prenom" required />
                </div>
                
                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Email </label>
                  <input type="email" name="user_email" className="form-control" placeholder="exemple@gmail.com" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Téléphone </label>
                  <input type="text" name="user_phone" className="form-control" placeholder="+261 XX XX XXX XX" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Sujet </label>
                  <input type="text" name="subject" className="form-control" placeholder="Sujet" required />
                </div>

                <div className="col-12">
                  <label className="form-label small text-secondary fw-semibold">Message </label>
                  <textarea name="message" className="form-control" rows="4" placeholder="Votre message..." required></textarea>
                </div>

                <div className="col-12 mt-4">
                  <button 
                    type="submit" 
                    disabled={status === "sending"}
                    className="btn btn-info w-100 py-2.5 text-white fw-bold d-flex align-items-center justify-content-center gap-2 rounded-3"
                    style={{ backgroundColor: "#0e1ce5", border: "none" }}
                  >
                    {status === "sending" ? "Envoi en cours..." : "Envoyer le message"} <FaPaperPlane />
                  </button>
                </div>

                {/* Notifications visuelles */}
                {status === "success" && (
                  <div className="alert alert-success mt-3 text-center">Message envoyé avec succès ! </div>
                )}
                {status === "error" && (
                  <div className="alert alert-danger mt-3 text-center">Vous N'etes pas connecter sur internet , réessaie ou contacte-moi via WhatsApp.</div>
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
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container-fluid p-0 text-white" style={{ backgroundColor: '#0b132b', minHeight: '100vh' }}>
      
      <Navigation />

      <Hero />

      <About />

      <Competences />

      <Parcours />

      <Contact />

      <footer className="text-center py-5 opacity-50">
        <p>Toujours en apprentissage continu <span className="ms-2">📈</span></p>
      </footer>

      {/* Bouton flottant retour en haut */}
      <button 
        onClick={scrollToTop}
        className="btn btn-info rounded-circle text-white shadow-lg d-flex align-items-center justify-content-center" 
        style={{position: 'fixed', bottom: '20px', right: '20px', width: '50px', height: '50px', zIndex: 1000}}
      >
        <FaChevronUp />
      </button>

    </div>
  );
};

export default Portfolio;