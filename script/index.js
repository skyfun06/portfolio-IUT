// ---------- reveal on scroll ----------
const els = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
els.forEach((el) => io.observe(el));

// ---------- contact form (EmailJS) ----------
const sendEmail = document.getElementById("send-email");

function sendMail(e) {
    e.preventDefault();

    let parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    }

    emailjs.send("service_omlj705", "template_n68ovfl", parms)
    .then(() => {
        console.log("Email just send !")
    })
    .catch((err) => console.log("Erreur : ", err))
}

sendEmail.addEventListener("click", sendMail);

// ---------- détail projets (modale) ----------
const PROJECTS = {
    whatitcost: {
        status: "🟢 En production · whatitcost.fr",
        title: "WhatItCost?",
        tagline: "Un jeu web multijoueur où l'on devine le budget de production de films connus.",
        brief: "Mon premier projet vraiment déployé, avec de vrais joueurs. Mode solo, parties entre amis via des lobbies, et un défi quotidien avec classement mondial — jusqu'à 25 000 points par partie. Interface bilingue FR/EN et données de films réelles.",
        learn: [
            "Déployer et maintenir un projet en production, utilisé par de vrais joueurs.",
            "Intégrer une API externe (TMDB) et gérer ses limites et ses données réelles.",
            "Construire une expérience multijoueur : création de lobbies et parties partagées.",
            "Gérer l'internationalisation (i18n) d'un site complet en FR et EN.",
            "Concevoir un système de score et de classement équilibré et motivant."
        ],
        hard: [
            "Synchroniser l'état d'une partie entre plusieurs joueurs en temps réel.",
            "Calibrer le scoring pour qu'il reste juste quel que soit le film tiré.",
            "Gérer le rythme des appels à l'API TMDB sans dépasser les quotas.",
            "Mettre en place le défi quotidien à durée limitée et son classement global."
        ],
        stack: ["Next.js", "TypeScript", "API TMDB", "i18n", "Temps réel", "Déploiement"],
        link: "https://whatitcost.fr/",
        linkText: "Jouer sur whatitcost.fr ↗"
    },
    bamboorush: {
        status: "Site web complet",
        title: "BambooRush",
        tagline: "Un site GPT (Get-Paid-To) au design soigné et animé.",
        brief: "Un site complet avec une structure ambitieuse : composants réutilisables, animations fluides et design entièrement responsive. Le formulaire de contact est fonctionnel grâce à EmailJS.",
        learn: [
            "Structurer un site complet avec des composants réutilisables et un code propre.",
            "Créer des animations fluides qui rendent l'interface vivante.",
            "Rendre un site parfaitement responsive sur tous les écrans.",
            "Connecter un formulaire à un vrai service d'envoi d'e-mails (EmailJS)."
        ],
        hard: [
            "Garder des animations fluides sans nuire aux performances.",
            "Adapter une mise en page riche du mobile au grand écran.",
            "Organiser le code pour éviter les répétitions et rester maintenable."
        ],
        stack: ["HTML", "JavaScript", "TypeScript", "EmailJS", "Responsive"],
        link: "https://bamboorush.com",
        linkText: "Visiter bamboorush.com ↗"
    },
    framestudio: {
        status: "Vitrine digitale",
        title: "FrameStudio",
        tagline: "Une vitrine digitale pensée pour mettre en valeur des restaurants.",
        brief: "Un site vitrine orienté client, conçu pour présenter une activité de restauration de façon élégante et lisible. L'accent est mis sur le design, la clarté du message et l'expérience utilisateur.",
        learn: [
            "Concevoir une vitrine qui valorise l'image d'un client.",
            "Traduire un besoin concret en une interface claire et attractive.",
            "Soigner la hiérarchie visuelle et l'expérience de lecture.",
            "Adapter le design à une cible précise (restaurateurs)."
        ],
        hard: [
            "Trouver un design à la fois attractif et sobre pour un usage pro.",
            "Assurer une présentation nette sur mobile comme sur ordinateur.",
            "Mettre en avant l'essentiel sans surcharger la page."
        ],
        stack: ["HTML", "JavaScript", "TypeScript", "Responsive", "UI/UX"],
        link: "https://framestudioo.netlify.app/",
        linkText: "Visiter FrameStudio ↗"
    },
    scanavis: {
        status: "Application SaaS B2B",
        title: "ScanAvis",
        tagline: "Une application SaaS de collecte d'avis clients pour les restaurateurs.",
        brief: "Mon premier vrai projet orienté produit : une application complète en Next.js, TypeScript et Supabase. Authentification, tableau de bord, génération de QR codes et gestion des abonnements pour aider les restaurateurs à collecter des avis.",
        learn: [
            "Penser un produit SaaS de bout en bout, de l'inscription à l'usage.",
            "Mettre en place une authentification et des espaces utilisateurs sécurisés.",
            "Concevoir et interroger une base de données avec Supabase.",
            "Construire un tableau de bord clair pour un utilisateur non technique.",
            "Générer des QR codes et gérer un système d'abonnements."
        ],
        hard: [
            "Sécuriser l'authentification et l'accès aux données de chaque client.",
            "Structurer la base de données pour un usage multi-comptes.",
            "Gérer la logique d'abonnements et les différents niveaux d'accès.",
            "Relier proprement le front, le back et la base de données."
        ],
        stack: ["Next.js", "TypeScript", "Supabase", "Auth", "QR codes", "SaaS"],
        link: "https://qr-optimiser.vercel.app/",
        linkText: "Voir ScanAvis ↗"
    }
};

const modal = document.getElementById("proj-modal");
const pmClose = document.getElementById("pm-close");

function fillList(id, items) {
    const ul = document.getElementById(id);
    ul.innerHTML = "";
    items.forEach((txt) => {
        const li = document.createElement("li");
        li.textContent = txt;
        ul.appendChild(li);
    });
}

function fillTags(id, items) {
    const box = document.getElementById(id);
    box.innerHTML = "";
    items.forEach((txt) => {
        const span = document.createElement("span");
        span.textContent = txt;
        box.appendChild(span);
    });
}

function openProject(key) {
    const p = PROJECTS[key];
    if (!p) return;

    document.getElementById("pm-status").textContent = p.status;
    document.getElementById("pm-title").textContent = p.title;
    document.getElementById("pm-tagline").textContent = p.tagline;
    document.getElementById("pm-brief").textContent = p.brief;
    fillList("pm-learn", p.learn);
    fillList("pm-hard", p.hard);
    fillTags("pm-stack", p.stack);

    const link = document.getElementById("pm-link");
    link.href = p.link;
    link.textContent = p.linkText;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeProject() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", (e) => {
        // laisser les liens externes fonctionner normalement
        if (e.target.closest("a")) return;
        openProject(card.dataset.project);
    });
    card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProject(card.dataset.project);
        }
    });
});

pmClose.addEventListener("click", closeProject);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProject();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeProject();
});
