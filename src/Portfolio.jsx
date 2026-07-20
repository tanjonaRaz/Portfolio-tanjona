import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

// Importations des images depuis le dossier assets
import myphoto from "./assets/Tanjona.jpeg";
import planteImg from "./assets/plante.png";
import biblioImg from "./assets/biblio.png";
import centreImg from "./assets/centre.png";
import portfolioImg from "./assets/potfolio.png";

// Importations des icônes react-icons
import { 
  FaCode, FaDatabase, FaPaintBrush, FaWrench, FaBars, FaChevronUp,
  FaLinkedin, FaWhatsapp, FaGithub, FaPaperPlane,
  FaUsers, FaHeart, FaComments, FaLightbulb, FaBookOpen, FaGamepad, 
  FaMapMarkerAlt, FaUser, FaCalendarAlt, FaPhoneAlt, FaLanguage, 
  FaCheckCircle, FaDownload, FaEnvelope 
} from "react-icons/fa";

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
          <div 
            className="rounded-circle border border-info d-flex align-items-center justify-content-center me-2" 
            style={{ width: '40px', height: '40px' }}
          >
            <small className="text-info fw-bold">TR</small>
          </div>
          <h5 className="mb-0 text-info fw-bold">Tanjona.R</h5>
        </div>

        {/* Bouton Toggle Mobile */}
        <button 
          className="btn btn-outline-light border-0 d-lg-none" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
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
   2. SOUS-COMPOSANT : HERO
   ========================================== */
const Hero = () => {
  return (
    <section className="hero-container container py-5">
      <div className="row align-items-center g-5">
        
        {/* COLONNE GAUCHE : Textes, boutons et réseaux sociaux */}
        <div className="col-lg-7 text-start pe-lg-5">
          <h5 className="fw-light mb-2 text-info">Bonjour, je suis</h5>
          
          <h1 className="display-3 fw-bold text-white mb-2">
            Tanjona <span className="text-info">RAZAFY</span>
          </h1>
          
          <h3 className="fw-semibold text-secondary mb-4">
            Développeur Web & Logiciel
          </h3>

          <p className="text-secondary fs-5 mb-5" style={{ maxWidth: "540px", lineHeight: "1.7" }}>
            Passionné par la création d'applications modernes, performantes et intuitives. Capable de mener un projet de la conception à la réalisation.
          </p>

          {/* Boutons d'action */}
          <div className="d-flex flex-wrap align-items-center gap-3 mb-5">
            <a href="#parcours" className="btn btn-info text-white shadow btn-custom">
              Voir mes projets &rarr;
            </a>
            <a href="#contact" className="btn btn-outline-info text-white btn-custom">
              Me contacter
            </a>
          </div>

          {/* Réseaux sociaux */}
          <div className="d-flex align-items-center gap-4 fs-4 text-info opacity-75 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-info hover-info" aria-label="GitHub"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-info hover-info" aria-label="LinkedIn"><FaLinkedin /></a>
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
   3. SOUS-COMPOSANT : À PROPOS (AVEC TIMELINE VERTICALE)
   ========================================== */
const About = () => {
  const softSkills = [
    { name: "Travail d'équipe", desc: "Collaboration efficace et esprit du collectif.", icone: <FaUsers /> },
    { name: "Empathie", desc: "À l'écoute des besoins des utilisateurs et des collaborateurs.", icone: <FaHeart /> },
    { name: "Communication", desc: "Échanges clairs, constructifs et transparents.", icone: <FaComments /> },
    { name: "Créativité", desc: "Recherche de solutions innovantes et designs soignés.", icone: <FaLightbulb /> },
    { name: "Apprentissage continu", desc: "Veille technologique constante et curiosité naturelle.", icone: <FaBookOpen /> },
    { name: "Jeux Vidéo & Passion", desc: "Développement de la logique, de la stratégie et des réflexes.", icone: <FaGamepad /> }
  ];

  return (
    <section id="about" className="container py-5 mt-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-white border-start border-info ps-3 d-inline-block">À PROPOS DE MOI</h2>
      </div>

      <div className="row g-4 align-items-stretch">
        
        {/* COLONNE GAUCHE : PRÉSENTATION + STATS + BOUTON CV */}
        <div className="col-lg-7 d-flex flex-column justify-content-between">
          <div>
            <p className="lead text-secondary lh-lg mb-4">
              Je suis un <b className="text-info">Développeur Passionné</b> spécialisé dans la création d'interfaces modernes et performantes. Curieux et rigoureux, je me consacre à la conception d'expériences web fluides avec <b>React</b>, <b>Bootstrap CSS</b> et <b>Vite</b>, tout en renforçant constamment mes compétences en back-end et bases de données.
            </p>
            <p className="text-secondary fs-5 mb-4">
              Mon objectif est d'allier clarté du code et efficacité pour concevoir des applications fiables et évolutives.
            </p>
          </div>

          {/* CHIFFRES / STATISTIQUES */}
          <div className="row text-center my-4 g-3">
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">2+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>Années de formation</small>
            </div>
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">5+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>Projets réalisés</small>
            </div>
            <div className="col-4">
              <h2 className="display-6 fw-bold text-info mb-0">8+</h2>
              <small className="text-secondary text-uppercase fw-semibold" style={{ fontSize: "0.75rem" }}>Technologies</small>
            </div>
          </div>

          {/* BOUTON TÉLÉCHARGER CV */}
          <div className="mb-4">
            <a 
              href="/cv.pdf" 
              download="CV_RAZAFIMAPIANDRIARIVELO_Tanjoniaina.pdf" 
              className="btn btn-info text-white fw-bold px-4 py-3 rounded-pill shadow-lg d-inline-flex align-items-center gap-2"
              style={{ backgroundColor: "#00b4d8", border: "none" }}
            >
              <FaDownload /> Télécharger mon CV
            </a>
          </div>
        </div>

        {/* COLONNE DROITE : CARTE INFORMATIONS PERSONNELLES */}
        <div className="col-lg-5">
          <div className="card h-100 p-4 border-0 rounded-4 shadow-lg" style={{ backgroundColor: "#111a36", color: "#fff" }}>
            <h4 className="fw-bold mb-4 text-info border-bottom border-secondary pb-3">Informations</h4>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li className="d-flex align-items-start gap-3">
                <FaUser className="text-info mt-1 fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Nom complet</strong>
                  <span className="fw-semibold">RAZAFIMAPIANDRIARIVELO Tanjoniaina David Fracklin</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaCalendarAlt className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Âge</strong>
                  <span className="fw-semibold">21 ans</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaMapMarkerAlt className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Ville</strong>
                  <span className="fw-semibold">Antsirabe</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaEnvelope className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Email</strong>
                  <a href="mailto:tanjonarazafy12@gmail.com" className="text-white text-decoration-none fw-semibold hover-info">
                    tanjonarazafy12@gmail.com
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaPhoneAlt className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Tél</strong>
                  <a href="tel:+261342717371" className="text-white text-decoration-none fw-semibold">
                    034 27 173 71
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaBookOpen className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Niveau d'études</strong>
                  <span className="fw-semibold">BAC +2 en Informatique</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3">
                <FaLanguage className="text-info fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Langues</strong>
                  <span className="fw-semibold">Anglais, Français, Malagasy</span>
                </div>
              </li>

              <li className="d-flex align-items-center gap-3 pt-2 border-top border-secondary">
                <FaCheckCircle className="text-success fs-5" />
                <div>
                  <strong className="text-secondary d-block small">Disponibilité</strong>
                  <span className="badge bg-success text-white">Immédiate</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* TIMELINE VERTICALE DES FORCES & INTÉRÊTS */}
      <div className="mt-5 pt-4">
        <h4 className="text-white mb-5 text-center fw-bold">Mes forces & intérêts</h4>

        <div className="vertical-timeline position-relative mx-auto" style={{ maxWidth: "750px" }}>
          
          {/* Ligne verticale néon */}
          <div className="timeline-line"></div>

          {/* Liste des éléments en vertical */}
          {softSkills.map((skill, index) => (
            <div key={index} className="timeline-item position-relative mb-4 ps-5">
              
              {/* Point lumineux sur la ligne */}
              <div className="timeline-dot d-flex align-items-center justify-content-center">
                <div className="timeline-dot-inner"></div>
              </div>

              {/* Carte de contenu */}
              <div className="timeline-card p-4 rounded-4">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="timeline-icon text-info fs-4">
                    {skill.icone}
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
  const categories = [
    {
      titre: "Frontend",
      icone: <FaCode />,
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vue.js", "Tailwind CSS", "Bootstrap5"]
    },
    {
      titre: "Backend",
      icone: <FaDatabase />,
      skills: ["PHP", "MySQL", "Node.js", "Python", "C#"]
    },
    {
      titre: "Design",
      icone: <FaPaintBrush />,
      skills: ["Canva", "Photoshop", "Figma", "Illustrator"]
    },
    {
      titre: "Outils",
      icone: <FaWrench />,
      skills: ["Git", "GitHub", "Xamp", "Node.js", "VS Code"]
    }
  ];

  return (
    <section id="competences" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-white mb-2">Mes Compétences</h2>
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
const Parcours = () => {
  const projets = [
    {
      titre: "Boutique de plantes en ligne",
      description: "Conception et développement d'un site web e-commerce complet pour la vente et la livraison de plantes d'intérieur.",
      techs: ["PHP", "HTML", "CSS", "Bootstrap", "JavaScript"],
      image: planteImg,
    },
    {
      titre: "Gestion de bibliothèque",
      description: "Système interne de gestion permettant d'enregistrer les emprunts, de suivre le stock de livres et d'administrer les abonnés.",
      techs: ["PHP", "CSS", "MySQL"],
      image: biblioImg,
    },
    {
      titre: "Gestion de centre de formation",
      description: "Application C# facilitant le suivi des formateurs, l'émargement des étudiants et la gestion administrative du centre de formation.",
      techs: ["C#", ".NET", "SQL Server"],
      image: centreImg,
    },
    {
      titre: "Mon Portfolio React",
      description: "Création d'un portfolio moderne, interactif et responsive pour présenter mes compétences, mes projets et mon parcours.",
      techs: ["React", "Vite", "Bootstrap", "CSS"],
      image: portfolioImg,
    }
  ];

  return (
    <section id="parcours" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-white border-start border-info ps-3 d-inline-block">
          MES PROJETS
        </h2>
      </div>

      <div className="row g-4">
        {projets.map((projet, index) => (
          <div key={index} className="col-md-6 col-lg-4">
            {/* Ajout de la classe project-card-custom pour fixer la hauteur */}
            <div className="card project-card project-card-custom h-100 border-0 rounded-4 overflow-hidden shadow-lg">
              
              <div className="project-img-wrapper">
                <img 
                  src={projet.image} 
                  alt={projet.titre} 
                  className="project-img"
                />
              </div>

              <div className="card-body p-4 d-flex flex-column justify-content-between" style={{ backgroundColor: "#111a36" }}>
                <div>
                  <h4 className="fw-bold text-white mb-2 fs-5">{projet.titre}</h4>
                  <p className="text-secondary small mb-3" style={{ lineHeight: "1.6" }}>
                    {projet.description}
                  </p>
                </div>

                {/* Badges des technologies (sans la section GitHub sous la ligne) */}
                <div className="d-flex flex-wrap gap-2 mt-auto">
                  {projet.techs.map((t, i) => (
                    <span key={i} className="badge project-tech-badge">
                      {t}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ==========================================
   6. SOUS-COMPOSANT : CONTACT
   ========================================== */
const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");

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
                  <label className="form-label small text-secondary fw-semibold">Nom complet</label>
                  <input type="text" name="user_name" className="form-control" placeholder="Votre nom et prénom" required />
                </div>
                
                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Email</label>
                  <input type="email" name="user_email" className="form-control" placeholder="exemple@gmail.com" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Téléphone</label>
                  <input type="text" name="user_phone" className="form-control" placeholder="+261 XX XX XXX XX" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label small text-secondary fw-semibold">Sujet</label>
                  <input type="text" name="subject" className="form-control" placeholder="Sujet" required />
                </div>

                <div className="col-12">
                  <label className="form-label small text-secondary fw-semibold">Message</label>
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

                {status === "success" && (
                  <div className="alert alert-success mt-3 text-center">Message envoyé avec succès !</div>
                )}
                {status === "error" && (
                  <div className="alert alert-danger mt-3 text-center">Vous n'êtes pas connecté à internet, réessayez ou contactez-moi via WhatsApp.</div>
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
        <p>Toujours en apprentissage continuous <span className="ms-2">📈</span></p>
      </footer>

      {/* Bouton flottant retour en haut */}
      <button 
        onClick={scrollToTop}
        className="btn btn-info rounded-circle text-white shadow-lg d-flex align-items-center justify-content-center" 
        style={{ position: 'fixed', bottom: '20px', right: '20px', width: '50px', height: '50px', zIndex: 1000 }}
        aria-label="Retour en haut"
      >
        <FaChevronUp />
      </button>

    </div>
  );
};

export default Portfolio;