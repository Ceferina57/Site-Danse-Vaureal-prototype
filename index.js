const buttonsDays = document.querySelectorAll(".planning__buttons button")
const planningCours = document.querySelectorAll(".planning__table")

for (const button of buttonsDays) {
    button.addEventListener("click", (event) => {
        for (const planning of planningCours) {
            planning.classList.remove("active")
        }
        document.getElementById(event.target.dataset.day).classList.add("active")
    })
}

// Permet d'ajouter les disciplines
const panierDisciplines = [];

function buttonAdd() {
    let discipline = document.getElementById("choice-dance").value;

    if (panierDisciplines.includes(discipline)) {
        console.log("Déjà ajoutée");
        return; // on arrête ici, pas besoin de créer un élément en double
    }

    panierDisciplines.push(discipline);

    let choice = document.createElement("li");
    choice.textContent = discipline;

    let styleElem = document.getElementById("chosen-discipline");
    styleElem.appendChild(choice);

    const btnSupp = document.createElement("button");
    btnSupp.textContent = "❌";

    // Permet de supprimer la discipline de la liste et du panier
    btnSupp.addEventListener("click", () => {
        const index = panierDisciplines.indexOf(discipline);
        if (index > -1) {
            panierDisciplines.splice(index, 1);
        }
        choice.remove();
    });

    choice.appendChild(btnSupp);
}

let btnAdd = document.querySelector(".push");
btnAdd.addEventListener("click", (event) => {
    buttonAdd();
});

// Envoyer le formulaire
const formulaireElem = document.getElementById("formulaire");
formulaireElem.addEventListener("submit", (event) => {
    event.preventDefault();
    const prenom = document.getElementById("prenom").value;
    formulaireConfirm.textContent = `Merci ${prenom}, votre inscription a bien été enregistrée ✅`;
})



