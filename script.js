// Sélectionne le bouton du mode sombre
const boutonModeSombre = document.getElementById("bouton-mode-sombre");
const boutonTelecharger = document.getElementById("bouton-telecharger");
const menuTelechargement = document.getElementById("menu-telechargement");
const PHOTO_DATA_URI = "PROFILE_IMAGE_BASE64";

// Active ou désactive le mode sombre au clic
boutonModeSombre.addEventListener("click", function () {
    document.body.classList.toggle("mode-sombre");

    // Change le texte du bouton selon le mode actif
    if (document.body.classList.contains("mode-sombre")) {
        boutonModeSombre.textContent = "Mode clair";
    } else {
        boutonModeSombre.textContent = "Mode sombre";
    }
});

// Affiche les options de téléchargement
boutonTelecharger.addEventListener("click", function () {
    const menuOuvert = !menuTelechargement.hidden;
    menuTelechargement.hidden = menuOuvert;
    boutonTelecharger.setAttribute("aria-expanded", String(!menuOuvert));
});

// Télécharge le CV au format choisi
menuTelechargement.addEventListener("click", function (event) {
    const option = event.target.closest("[data-format]");
    if (!option) {
        return;
    }

    menuTelechargement.hidden = true;
    boutonTelecharger.setAttribute("aria-expanded", "false");

    if (option.dataset.format === "pdf") {
        window.print();
    } else if (option.dataset.format === "word") {
        telechargerWord();
    }
});

document.addEventListener("click", function (event) {
    if (!event.target.closest(".menu-telechargement")) {
        menuTelechargement.hidden = true;
        boutonTelecharger.setAttribute("aria-expanded", "false");
    }
});

function telechargerWord() {
    const colonneGauche = document.querySelector(".colonne-gauche").cloneNode(true);
    const colonneDroite = document.querySelector(".colonne-droite").cloneNode(true);
    const photo = colonneGauche.querySelector("img");
    photo.src = PHOTO_DATA_URI;

    const contenuWord = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <title>CV - CHAIMAE TANTANI</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 10pt; line-height: 1.35; color: #333333; }
        table { width: 100%; border-collapse: collapse; table-layout: fixed; }
        td { vertical-align: top; }
        .gauche { width: 33%; padding: 20px; background: #e9edf2; }
        .droite { width: 67%; padding: 20px; background: #ffffff; }
        img { display: block; width: 195px; height: 195px; margin: 0 auto 30px; border-radius: 50%; object-fit: cover; }
        h1, h2, h3 { color: #17375e; }
        h1 { font-size: 22pt; margin: 0 0 10px; }
        h2 { font-size: 12pt; border-bottom: 1px solid #17375e; padding-bottom: 3px; }
        h3 { font-size: 10pt; margin-bottom: 5px; }
        p { margin-top: 0; }
        section { margin-bottom: 20px; }
        ul { padding-left: 18px; }
        li { margin-bottom: 4px; }
        a { color: #0000EE; text-decoration: none; }
    </style>
</head>
<body>
    <table>
        <tr>
            <td class="gauche">${colonneGauche.innerHTML}</td>
            <td class="droite">${colonneDroite.innerHTML}</td>
        </tr>
    </table>
</body>
</html>`;

    const blob = new Blob(["\ufeff", contenuWord], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = "CV_Chaimae_Tantani.doc";
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
}