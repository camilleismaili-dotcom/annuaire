import { equipe } from "./equipe.js";

const zoneEquipe = document.querySelector("#equipe");

function afficherEquipe(liste) {
    zoneEquipe.innerHTML = "";

    liste.forEach(function (membre) {
        const { prenom, poste, competence, disponibilite, referent } = membre;

        const carte = document.createElement("li");
        carte.textContent = prenom + " · " + poste;
        zoneEquipe.append(carte);
    });
}
afficherEquipe(equipe);
