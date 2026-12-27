import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import clientShot from "./assets/yaya-client.jpg";
import courierShot from "./assets/yaya-courier.jpg";
import iseraHome from "./assets/isera-home.webp";
import iseraPublish from "./assets/isera-publish.webp";
import iseraNews from "./assets/isera-news.webp";
import iseraProfile from "./assets/isera-profile.webp";
import campusHome from "./assets/campus-home.webp";
import campusAssistant from "./assets/campus-assistant.webp";
import campusTimetable from "./assets/campus-timetable.webp";
import campusStats from "./assets/campus-stats.webp";

const YAYA = {
  fr: {
    kicker: "Étude de cas",
    title: "YAYA : livrer en négociant le prix",
    status: "En test sur Android, pas encore publiée",
    problemTitle: "Le problème",
    problem:
      "À Madagascar, le prix d'une livraison se discute souvent par téléphone, sans suivi ni garantie. Les clients ne savent pas combien payer, et les livreurs ne savent pas à qui se fier.",
    solutionTitle: "La solution",
    solution:
      "Le client décrit sa course et propose son prix. Les livreurs vérifiés envoient leurs offres, le client choisit, puis suit la livraison en direct jusqu'au paiement en espèces.",
    features: [
      "Connexion par code SMS, en français et en anglais",
      "Recherche d'adresses sur carte (OpenStreetMap) et lieux enregistrés",
      "Négociation du prix, suivi GPS en direct et chat",
      "Confirmation du paiement en espèces des deux côtés, notes et litiges",
      "Validation des livreurs : pièce d'identité, permis et photos du véhicule",
      "Administration web : vérification, suspension, litiges, journal d'activité",
    ],
    roleTitle: "Mon rôle",
    role: "Projet réalisé seul : conception, développement des deux applications mobiles et de l'administration web, base de données et sécurité.",
    archTitle: "Architecture",
    arch: [
      { title: "Applications mobiles", lines: ["Client et livreur", "React Native, Expo, TypeScript", "Cartes MapLibre"] },
      { title: "Backend Supabase", lines: ["PostgreSQL", "Authentification par SMS", "Temps réel et stockage privé"] },
      { title: "Administration web", lines: ["React, Vite, Tailwind", "Vérification des livreurs", "Double authentification"] },
      { title: "Notifications", lines: ["Firebase Cloud Messaging", "Fonctions serveur Supabase"] },
    ],
    securityTitle: "Sécurité",
    security: [
      "Règles d'accès (RLS) dans la base : chaque utilisateur ne voit que ses données",
      "Aucune clé secrète dans les applications mobiles",
      "Pièces d'identité dans un stockage privé, ouvertes par liens temporaires",
      "Administration protégée par double authentification et déconnexion automatique",
      "Journal d'activité de toutes les actions sensibles",
    ],
    learnedTitle: "Ce que j'ai appris",
    learned: [
      "Penser la sécurité dans la base de données, pas seulement dans l'application",
      "Composer avec les limites d'Android pour le GPS et les notifications",
      "Organiser un monorepo partagé entre trois applications",
      "Prévoir le coût et les contraintes d'une connexion par SMS",
    ],
    clientApp: "Application client",
    courierApp: "Application livreur",
  },
  en: {
    kicker: "Case study",
    title: "YAYA: delivery with negotiated prices",
    status: "Testing on Android, not published yet",
    problemTitle: "The problem",
    problem:
      "In Madagascar, delivery prices are often haggled over the phone, with no tracking and no guarantee. Clients don't know what to pay, and couriers don't know whom to trust.",
    solutionTitle: "The solution",
    solution:
      "The client describes the errand and proposes a price. Verified couriers send their offers, the client picks one, then follows the delivery live until the cash payment.",
    features: [
      "Sign-in with an SMS code, in French and English",
      "Address search on a map (OpenStreetMap) and saved places",
      "Price negotiation, live GPS tracking and chat",
      "Cash payment confirmed by both sides, ratings and disputes",
      "Courier verification: ID card, driving licence and vehicle photos",
      "Web admin: verification, suspension, disputes, activity log",
    ],
    roleTitle: "My role",
    role: "Solo project: design, development of both mobile apps and the web admin, database and security.",
    archTitle: "Architecture",
    arch: [
      { title: "Mobile apps", lines: ["Client and courier", "React Native, Expo, TypeScript", "MapLibre maps"] },
      { title: "Supabase backend", lines: ["PostgreSQL", "SMS authentication", "Realtime and private storage"] },
      { title: "Web admin", lines: ["React, Vite, Tailwind", "Courier verification", "Two-factor authentication"] },
      { title: "Notifications", lines: ["Firebase Cloud Messaging", "Supabase server functions"] },
    ],
    securityTitle: "Security",
    security: [
      "Row-level security (RLS) in the database: each user only sees their own data",
      "No secret keys inside the mobile apps",
      "ID documents in private storage, opened through temporary links",
      "Admin protected by two-factor authentication and automatic sign-out",
      "Activity log of every sensitive action",
    ],
    learnedTitle: "What I learned",
    learned: [
      "Designing security in the database, not only in the app",
      "Working within Android's limits for GPS and notifications",
      "Organizing a monorepo shared by three applications",
      "Planning the cost and constraints of SMS sign-in",
    ],
    clientApp: "Client app",
    courierApp: "Courier app",
  },
};

const ISERA = {
  fr: {
    kicker: "Étude de cas",
    title: "i-sera : petites annonces à Madagascar",
    status: "En ligne (version web)",
    problemTitle: "Le problème",
    problem:
      "Vendre ou acheter d'occasion se fait souvent dans des groupes de réseaux sociaux : annonces noyées dans le flux, peu de confiance entre inconnus, photos et descriptions à rédiger à la main.",
    solutionTitle: "La solution",
    solution:
      "Une application où l'on publie une annonce en quelques secondes : on prend une photo et l'assistant IA remplit le titre, la description et la catégorie. Acheteurs et vendeurs se contactent par messagerie intégrée.",
    features: [
      "Annonces avec photos, catégories, recherche et filtres",
      "Remplissage automatique de l'annonce à partir d'une photo (IA)",
      "Messagerie en temps réel entre acheteur et vendeur",
      "Fil d'actualités avec publications, mentions J'aime et commentaires",
      "Favoris, notifications (Firebase) et profil avec avis",
      "Partage d'annonces et enregistrement des photos dans la galerie",
      "Appels audio et vidéo (expérimental)",
    ],
    roleTitle: "Mon rôle",
    role: "Projet réalisé seul : conception de l'interface, développement de l'application Flutter, base de données Supabase et mise en ligne.",
    archTitle: "Architecture",
    arch: [
      { title: "Application", lines: ["Flutter et Dart", "Version web et Android", "Cache d'images et stockage local"] },
      { title: "Backend Supabase", lines: ["Authentification", "PostgreSQL", "Stockage des photos"] },
      { title: "Temps réel", lines: ["Messagerie instantanée", "Notifications push (Firebase)", "WebRTC pour les appels"] },
      { title: "Fonctions serveur", lines: ["Assistant IA (Gemini)", "Suppression de compte", "Envoi d'emails (Brevo)"] },
    ],
    securityTitle: "Sécurité",
    security: [
      "Règles d'accès (RLS) dans la base de données",
      "Clés secrètes uniquement dans les fonctions serveur, jamais dans l'application",
      "Validation des mots de passe et réinitialisation par email",
      "Suppression de compte gérée côté serveur",
    ],
    learnedTitle: "Ce que j'ai appris",
    learned: [
      "Compiler une application Flutter pour le web et la mettre en ligne",
      "Intégrer les notifications push avec Firebase Cloud Messaging",
      "Concevoir la messagerie et les notifications en temps réel",
      "Appeler une IA depuis le serveur sans exposer la clé",
      "Relire les alertes de sécurité de la base de données avant la mise en ligne",
    ],
    liveLabel: "Voir le site",
    codeLabel: "Voir le code",
    shots: ["Accueil", "Publier une annonce", "Actualités", "Profil"],
  },
  en: {
    kicker: "Case study",
    title: "i-sera: classified ads in Madagascar",
    status: "Live (web version)",
    problemTitle: "The problem",
    problem:
      "Buying and selling second-hand items often happens in social media groups: ads get buried in the feed, there is little trust between strangers, and photos and descriptions must be written by hand.",
    solutionTitle: "The solution",
    solution:
      "An app where you post a listing in seconds: take a photo and the AI assistant fills in the title, description and category. Buyers and sellers talk through built-in messaging.",
    features: [
      "Listings with photos, categories, search and filters",
      "Automatic listing fill-in from a photo (AI)",
      "Real-time messaging between buyer and seller",
      "News feed with posts, likes and comments",
      "Favorites, notifications (Firebase) and profile with reviews",
      "Listing sharing and saving photos to the gallery",
      "Audio and video calls (experimental)",
    ],
    roleTitle: "My role",
    role: "Solo project: interface design, Flutter app development, Supabase database and deployment.",
    archTitle: "Architecture",
    arch: [
      { title: "App", lines: ["Flutter and Dart", "Web and Android builds", "Image cache and local storage"] },
      { title: "Supabase backend", lines: ["Authentication", "PostgreSQL", "Photo storage"] },
      { title: "Realtime", lines: ["Instant messaging", "Push notifications (Firebase)", "WebRTC for calls"] },
      { title: "Server functions", lines: ["AI assistant (Gemini)", "Account deletion", "Email sending (Brevo)"] },
    ],
    securityTitle: "Security",
    security: [
      "Row-level security (RLS) in the database",
      "Secret keys only in server functions, never in the app",
      "Password validation and reset by email",
      "Account deletion handled on the server",
    ],
    learnedTitle: "What I learned",
    learned: [
      "Building a Flutter app for the web and putting it online",
      "Integrating push notifications with Firebase Cloud Messaging",
      "Designing real-time messaging and notifications",
      "Calling an AI from the server without exposing the key",
      "Reviewing database security alerts before going live",
    ],
    liveLabel: "Visit the site",
    codeLabel: "View the code",
    shots: ["Home", "Create a listing", "News", "Profile"],
  },
};

const CAMPUS = {
  fr: {
    kicker: "Étude de cas",
    title: "Campus Razafy : gérer une université au même endroit",
    status: "Démo en ligne, en cours de finalisation",
    problemTitle: "Le problème",
    problem:
      "Dans beaucoup d'établissements, l'emploi du temps, les notes, les demandes administratives et les stages vivent dans des outils séparés, des tableurs ou des messages. Chacun cherche l'information au mauvais endroit.",
    solutionTitle: "La solution",
    solution:
      "Une seule plateforme, avec un espace adapté à chaque rôle : l'étudiant consulte son emploi du temps et ses notes, l'enseignant saisit ses évaluations, l'administration pilote les classes, les salles et les comptes. Un assistant IA répond aux questions sur les cours de la personne connectée.",
    features: [
      "Trois rôles (étudiant, enseignant, administrateur) avec des espaces séparés",
      "Emplois du temps par classe, groupe, enseignant et salle",
      "Évaluations, notes et statistiques de réussite",
      "Demandes des étudiants, offres et candidatures de stage",
      "Notifications et paramètres de l'établissement",
      "Assistant IA (Gemini) qui connaît les matières et l'emploi du temps de l'utilisateur",
      "Démo en ligne : compte étudiant etudiant1.demo@smartcampus.com, mot de passe Demo2026Campus (le premier chargement peut prendre une minute)",
    ],
    roleTitle: "Mon rôle",
    role: "Projet personnel : conception, base de données, API, interface et tests, du premier écran jusqu'au script de déploiement.",
    archTitle: "Architecture",
    arch: [
      { title: "Interface web", lines: ["React 19 et TypeScript", "Tailwind CSS 4, Vite", "Tests Vitest et MSW"] },
      { title: "API", lines: ["FastAPI", "SQLAlchemy 2 et Alembic", "Architecture en couches"] },
      { title: "Base de données", lines: ["PostgreSQL", "Migrations versionnées", "Sauvegarde et restauration"] },
      { title: "Assistant IA", lines: ["API Gemini", "Contexte limité à l'utilisateur", "Clé uniquement côté serveur"] },
    ],
    securityTitle: "Sécurité",
    security: [
      "Jetons d'accès courts et jetons de rafraîchissement renouvelés, stockés dans un cookie HttpOnly",
      "Mots de passe hachés, limitation des tentatives de connexion",
      "Mot de passe oublié par lien à usage unique et à durée limitée",
      "Changement obligatoire du mot de passe temporaire à la première connexion",
      "Accès contrôlé par rôle sur chaque route de l'API",
    ],
    learnedTitle: "Ce que j'ai appris",
    learned: [
      "Organiser un backend en couches testables (routeurs, services, dépôts)",
      "Écrire plus de 950 tests côté serveur et plus de 450 côté interface",
      "Faire évoluer une base de données en production avec des migrations",
      "Donner du contexte à une IA sans exposer de données d'autres utilisateurs",
    ],
    shots: ["Accueil", "Assistant IA", "Emploi du temps", "Statistiques"],
  },
  en: {
    kicker: "Case study",
    title: "Campus Razafy: running a university in one place",
    status: "Live demo, being finalized",
    problemTitle: "The problem",
    problem:
      "In many institutions, timetables, grades, administrative requests and internships live in separate tools, spreadsheets or messages. Everyone looks for information in the wrong place.",
    solutionTitle: "The solution",
    solution:
      "One platform with a space for each role: students check their timetable and grades, teachers enter their assessments, administration manages classes, rooms and accounts. An AI assistant answers questions about the signed-in person's courses.",
    features: [
      "Three roles (student, teacher, administrator) with separate spaces",
      "Timetables by class, group, teacher and room",
      "Assessments, grades and success statistics",
      "Student requests, internship offers and applications",
      "Notifications and institution settings",
      "AI assistant (Gemini) that knows the user's subjects and timetable",
      "Live demo: student account etudiant1.demo@smartcampus.com, password Demo2026Campus (the first load can take a minute)",
    ],
    roleTitle: "My role",
    role: "Personal project: design, database, API, interface and tests, from the first screen to the deployment script.",
    archTitle: "Architecture",
    arch: [
      { title: "Web interface", lines: ["React 19 and TypeScript", "Tailwind CSS 4, Vite", "Vitest and MSW tests"] },
      { title: "API", lines: ["FastAPI", "SQLAlchemy 2 and Alembic", "Layered architecture"] },
      { title: "Database", lines: ["PostgreSQL", "Versioned migrations", "Backup and restore"] },
      { title: "AI assistant", lines: ["Gemini API", "Context limited to the user", "Key kept server-side only"] },
    ],
    securityTitle: "Security",
    security: [
      "Short-lived access tokens and rotated refresh tokens in an HttpOnly cookie",
      "Hashed passwords, login attempt rate limiting",
      "Password reset through a single-use, time-limited link",
      "Temporary passwords must be replaced at first sign-in",
      "Role-based access control on every API route",
    ],
    learnedTitle: "What I learned",
    learned: [
      "Structuring a backend in testable layers (routers, services, repositories)",
      "Writing over 950 server-side tests and over 450 interface tests",
      "Evolving a production database with migrations",
      "Giving an AI context without exposing other users' data",
    ],
    shots: ["Home", "AI assistant", "Timetable", "Statistics"],
  },
};

const CONTENT = { yaya: YAYA, isera: ISERA, campus: CAMPUS };
const LIVE = { isera: "https://tanzynova-isera.netlify.app/", campus: "https://campus-razafy.vercel.app/" };
const CODE = { isera: "https://github.com/tanjonaRaz/marketplace-app", campus: "https://github.com/tanjonaRaz/campus-razafy" };
const ISERA_SHOTS = [iseraHome, iseraPublish, iseraNews, iseraProfile];
const CAMPUS_SHOTS = [campusHome, campusAssistant, campusTimetable, campusStats];

const Block = ({ title, children }) => (
  <div className="mb-4">
    <h4 className="h5 fw-bold text-info mb-2">{title}</h4>
    {children}
  </div>
);

const CheckList = ({ items }) => (
  <div>
    {items.map((item) => (
      <div key={item} className="cs-item">
        <FaCheckCircle className="text-info flex-shrink-0 mt-1" />
        <span className="text-secondary">{item}</span>
      </div>
    ))}
  </div>
);

const CaseStudy = ({ lang, project = "yaya" }) => {
  const set = CONTENT[project];
  const c = set[lang] || set.fr;
  const isYaya = project === "yaya";

  return (
    <section id={project} className="container py-5">
      <div className="text-center mb-5">
        <h5 className="text-info text-uppercase fw-bold" style={{ letterSpacing: "2px" }}>{c.kicker}</h5>
        <h2 className="text-white fw-bold mb-3">{c.title}</h2>
        <span className="badge project-tech-badge px-3 py-2">{c.status}</span>
        {LIVE[project] && (
          <div className="mt-3 d-flex justify-content-center gap-3 flex-wrap">
            <a href={LIVE[project]} target="_blank" rel="noopener noreferrer" className="cs-link mt-0">{c.liveLabel} &rarr;</a>
            {CODE[project] && (
              <a href={CODE[project]} target="_blank" rel="noopener noreferrer" className="cs-link mt-0">{c.codeLabel} &rarr;</a>
            )}
          </div>
        )}
      </div>

      <div className="row g-5 align-items-start">
        <div className="col-lg-7">
          <Block title={c.problemTitle}>
            <p className="text-secondary mb-0" style={{ lineHeight: "1.7" }}>{c.problem}</p>
          </Block>
          <Block title={c.solutionTitle}>
            <p className="text-secondary mb-3" style={{ lineHeight: "1.7" }}>{c.solution}</p>
            <CheckList items={c.features} />
          </Block>
          <Block title={c.roleTitle}>
            <p className="text-secondary mb-0" style={{ lineHeight: "1.7" }}>{c.role}</p>
          </Block>
        </div>

        <div className="col-lg-5">
          {isYaya ? (
            <div className="cs-phones">
              <figure className="cs-fig">
                <div className="cs-phone"><img src={clientShot} alt={c.clientApp} loading="lazy" /></div>
                <figcaption>{c.clientApp}</figcaption>
              </figure>
              <figure className="cs-fig cs-fig-low">
                <div className="cs-phone"><img src={courierShot} alt={c.courierApp} loading="lazy" /></div>
                <figcaption>{c.courierApp}</figcaption>
              </figure>
            </div>
          ) : project === "campus" ? (
            <div className="d-flex flex-column gap-3">
              {CAMPUS_SHOTS.map((src, i) => (
                <figure key={i} className="m-0">
                  <div className="rounded-3 overflow-hidden shadow">
                    <img src={src} alt={c.shots[i]} loading="lazy" className="img-fluid d-block w-100" />
                  </div>
                  <figcaption className="text-secondary small text-center mt-1">{c.shots[i]}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="cs-phones cs-phones-grid">
              {ISERA_SHOTS.map((src, i) => (
                <figure key={i} className={"cs-fig" + (i % 2 ? " cs-fig-low" : "")}>
                  <div className="cs-phone"><img src={src} alt={c.shots[i]} loading="lazy" /></div>
                  <figcaption>{c.shots[i]}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5">
        <h4 className="h5 fw-bold text-info mb-3">{c.archTitle}</h4>
        <div className="row g-3">
          {c.arch.map((box) => (
            <div key={box.title} className="col-12 col-sm-6 col-lg-3">
              <div className="skills-card cs-arch p-4 h-100">
                <h5 className="h6 fw-bold text-white mb-3">{box.title}</h5>
                {box.lines.map((line) => (
                  <p key={line} className="text-secondary small mb-1">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="row g-5 mt-1">
        <div className="col-lg-6">
          <Block title={c.securityTitle}>
            <CheckList items={c.security} />
          </Block>
        </div>
        <div className="col-lg-6">
          <Block title={c.learnedTitle}>
            <CheckList items={c.learned} />
          </Block>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
