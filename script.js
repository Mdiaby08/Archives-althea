
// ==========================================
// LES ARCHIVES D'ALTHÉA
// Fonctionnalités JavaScript — V1.0
// ==========================================


// 1. Configuration des catégories

const categories = {
    personnages: "Personnages",
    civilisations: "Civilisations",
    cosmologie: "Cosmologie",
    bestiaire: "Bestiaire",
    chronologie: "Chronologie",
    religion: "Religions"
};


// 2. Noms lisibles des informations

const labels = {
    nature: "Nature",
    cheveux: "Cheveux",
    yeux: "Yeux",
    pouvoir: "Pouvoir",
    alias: "Alias",
    statut: "Statut",
    famille: "Famille",
    particularite: "Particularité",
    elementaire: "Élémentaire",
    element: "Élément",
    partenaire: "Partenaire",
    caractere: "Caractère",
    domaine: "Domaine",
    principe: "Principe",
    enfants: "Enfants",
    rang: "Rang",
    fonction: "Fonction",
    affiliation: "Affiliation",
    dureeRegence: "Durée de régence",
    gouvernement: "Gouvernement",
    conseil: "Conseil",
    dirigeantSecret: "Dirigeant secret",
    esclavage: "Esclavage",
    politique: "Politique",
    capitale: "Capitale",
    societe: "Société",
    nomOfficiel: "Nom officiel",
    climat: "Climat",
    population: "Population",
    type: "Type",
    alimentation: "Alimentation",
    resonance: "Résonance",
    grace: "Grâce",
    divinites: "Divinités",
    influence: "Influence",
    occupation: "Occupation",
    pere: "Père",
    mere: "Mère",
    soeurJumelle: "Sœur jumelle",
    frereAine: "Frère aîné"
};


// 3. Fonction de création d'un élément HTML

function creerElement(balise, classe, texte) {

    const element = document.createElement(balise);

    if (classe) {
        element.className = classe;
    }

    if (texte !== undefined) {
        element.textContent = texte;
    }

    return element;
}


// 4. Création d'une fiche

function creerFiche(entree, categorie) {

    const carte = creerElement("article", "card");

    carte.id = "fiche-" + entree.id;

    const etiquette = creerElement(
        "span",
        "category-label",
        categories[categorie]
    );

    const nom = creerElement(
        "h3",
        "",
        entree.nom
    );

    const titre = creerElement(
        "p",
        "card-subtitle",
        entree.titre
    );

    const description = creerElement(
        "p",
        "",
        entree.description
    );

    carte.append(etiquette, nom, titre, description);


    // Informations détaillées

    if (entree.details) {

        const details = creerElement(
            "details",
            "fiche-details"
        );

        const bouton = creerElement(
            "summary",
            "",
            "Consulter la fiche"
        );

        details.appendChild(bouton);

        const liste = creerElement(
            "dl",
            "details-list"
        );

        for (const [cle, valeur] of Object.entries(entree.details)) {

            const ligne = creerElement(
                "div",
                "detail-row"
            );

            const label = creerElement(
                "dt",
                "",
                labels[cle] || cle
            );

            const contenu = creerElement(
                "dd",
                "",
                valeur
            );

            ligne.append(label, contenu);
            liste.appendChild(ligne);
        }

        details.appendChild(liste);
        carte.appendChild(details);
    }


    // Mots-clés

    if (entree.motsCles) {

        const tags = creerElement("div", "tags");

        entree.motsCles.forEach(mot => {

            const tag = creerElement(
                "span",
                "tag",
                mot
            );

            tags.appendChild(tag);
        });

        carte.appendChild(tags);
    }

    return carte;
}


// 5. Affichage des différentes catégories

function afficherArchives() {

    for (const categorie of Object.keys(categories)) {

        if (categorie === "chronologie") {
            continue;
        }

        const conteneur = document.getElementById(
            categorie + "-list"
        );

        if (!conteneur) {
            continue;
        }

        conteneur.replaceChildren();

        archives[categorie].forEach(entree => {

            const carte = creerFiche(
                entree,
                categorie
            );

            conteneur.appendChild(carte);
        });
    }
}


// 6. Création de la chronologie

function afficherChronologie() {

    const conteneur = document.getElementById(
        "chronologie-list"
    );

    conteneur.replaceChildren();

    archives.chronologie.forEach(evenement => {

        const bloc = creerElement(
            "article",
            "timeline-item"
        );

        bloc.id = "fiche-" + evenement.id;

        const periode = creerElement(
            "span",
            "timeline-date",
            evenement.titre
        );

        const titre = creerElement(
            "h3",
            "",
            evenement.nom
        );

        const description = creerElement(
            "p",
            "",
            evenement.description
        );

        bloc.append(periode, titre, description);

        conteneur.appendChild(bloc);
    });
}


// 7. Normalisation du texte
// Permet de rechercher sans accents ni majuscules

function normaliser(texte) {

    return String(texte)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}


// 8. Moteur de recherche

function rechercher(terme) {

    const recherche = normaliser(terme);

    if (recherche === "") {
        return [];
    }

    const mots = recherche.split(/\s+/);
    const filtre = document.getElementById("category-filter").value;

    const resultats = [];

    for (const [categorie, entrees] of Object.entries(archives)) {

        if (filtre !== "all" && filtre !== categorie) continue;
        entrees.forEach(entree => {

            const texte = normaliser([

                entree.nom,
                entree.titre,
                entree.description,
                categories[categorie],
                ...(entree.motsCles || []),
                ...Object.values(entree.details || {})

            ].join(" "));

            const correspondance = mots.every(
                mot => texte.includes(mot)
            );

            if (correspondance) {

                resultats.push({
                    ...entree,
                    categorie: categorie
                });
            }
        });
    }

    return resultats;
}


// 9. Affichage des résultats de recherche

function afficherResultats(terme) {

    const conteneur = document.getElementById(
        "search-results"
    );

    conteneur.replaceChildren();

    if (terme.trim() === "") {
        return;
    }

    const resultats = rechercher(terme);

    const compteur = creerElement(
        "p",
        "search-count",
        resultats.length + " résultat(s) trouvé(s)"
    );

    conteneur.appendChild(compteur);

    if (resultats.length === 0) {

        const message = creerElement(
            "p",
            "empty-results",
            "Aucune archive ne correspond à votre recherche."
        );

        conteneur.appendChild(message);

        return;
    }

    resultats.forEach(entree => {

        const lien = creerElement(
            "a",
            "search-result"
        );

        lien.href = "#fiche-" + entree.id;

        const nom = creerElement(
            "h3",
            "",
            entree.nom
        );

        const categorie = creerElement(
            "span",
            "category-label",
            categories[entree.categorie]
        );

        const description = creerElement(
            "p",
            "",
            entree.description
        );

        lien.append(categorie, nom, description);

        lien.addEventListener("click", () => {

            const fiche = document.getElementById(
                "fiche-" + entree.id
            );

            if (fiche) {

                const details = fiche.querySelector("details");

                if (details) {
                    details.open = true;
                }
            }
        });

        conteneur.appendChild(lien);
    });
}


// 10. Démarrage du site

document.addEventListener("DOMContentLoaded", () => {

    afficherArchives();

    afficherChronologie();

    const champRecherche = document.getElementById(
        "search"
    );

    champRecherche.addEventListener("input", () => {

        afficherResultats(champRecherche.value);
    });

    console.log("Les Archives d'Althéa sont ouvertes.");

});

// Finitions V1.0
 document.addEventListener("DOMContentLoaded", () => {
    const champ = document.getElementById("search");
    const filtre = document.getElementById("category-filter");
    const retour = document.getElementById("back-to-top");
    const total = Object.values(archives).reduce((n, liste) => n + liste.length, 0);
    document.getElementById("archives-count").textContent = `${total} entrées dans les Archives d'Althéa`;
    filtre.addEventListener("change", () => afficherResultats(champ.value));
    document.getElementById("clear-search").addEventListener("click", () => {
        champ.value = "";
        filtre.value = "all";
        afficherResultats("");
        champ.focus();
    });
    const actualiserRetour = () => retour.classList.toggle("visible", window.scrollY > 500);
    window.addEventListener("scroll", actualiserRetour, { passive: true });
    actualiserRetour();
    retour.addEventListener("click", () => window.scrollTo({top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}));
    document.getElementById("export-data").addEventListener("click", () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(archives, null, 4)], {type: "application/json"}));
        const lien = document.createElement("a");
        lien.href = url;
        lien.download = "archives-althea-publiques-v1.json";
        document.body.appendChild(lien);
        lien.click();
        lien.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
});
