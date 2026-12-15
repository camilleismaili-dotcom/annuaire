import { equipe } from "./equipe.js";

const zoneEquipe = document.querySelector("#equipe");

function afficherEquipe(liste) {
    zoneEquipe.innerHTML = "";

    liste.forEach(function (membre) {
        const { prenom, poste, competences, disponible, referent } = membre;

        const carte = document.createElement("li");
        carte.textContent = prenom + " · " + poste;
        const ligneCompetences = document.createElement("p");
        ligneCompetences.textContent = `Compétences : ${competences.join(", ")}`;
        const ligneStatut = document.createElement("p");
        ligneStatut.textContent = disponible ? "🟢 Disponible" : "🔴 En congé";
        const badge = document.createElement("p");
        badge.textContent = "⭐ Référent";
        referent && carte.append(badge);
        carte.append(ligneStatut);
        carte.append(ligneCompetences);
        zoneEquipe.append(carte);
    });
}

const champRecherche = document.querySelector("#recherche");

champRecherche.addEventListener("input", function () {
    const texte = champRecherche.value.toLowerCase();
    const resultats = equipe.filter((membre) => membre.prenom.toLowerCase().includes(texte));
    afficherEquipe(resultats);
});
const filtrePoste = document.querySelector("#filtre-poste");
filtrePoste.addEventListener("change", function () {
    champRecherche.value = "";

    const poste = filtrePoste.value;
    if (poste === "") {
        afficherEquipe(equipe);
    } else {
        const resultats = equipe.filter((membre) => membre.poste === poste);
        afficherEquipe(resultats);
    }
});

afficherEquipe(equipe);
