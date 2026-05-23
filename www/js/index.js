function calculerIMC() {
    // Récupération des valeurs
    const poids = parseFloat(document.getElementById('poids').value);
    const taille = parseFloat(document.getElementById('taille').value);
    const zonesAffichage = document.getElementById('resultat');

    // Vérification si les champs sont valides
    if (poids > 0 && taille > 0) {
        const imc = (poids / (taille * taille)).toFixed(2);
        
        let message = `Votre IMC est de ${imc}. `;

        // Petit bonus : interprétation du résultat
        if (imc < 18.5) message += "(Insuffisance pondérale)";
        else if (imc < 25) message += "(Corpulence normale)";
        else if (imc < 30) message += "(Surpoids)";
        else message += "(Obésité)";

        zonesAffichage.innerText = message;
    } else {
        zonesAffichage.innerText = "Veuillez entrer des valeurs valides.";
    }
}
