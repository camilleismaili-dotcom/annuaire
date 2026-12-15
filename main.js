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
afficherEquipe(equipe);
