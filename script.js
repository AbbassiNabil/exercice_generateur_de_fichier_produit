let compteur = 0;

const BTN = document.querySelector('input[type="submit"]');

BTN.addEventListener("click", function (event) {
  event.preventDefault();

  compteur++;

  const NOM = document.querySelector("#nom");
  const PRIX = document.querySelector("#prix");
  const CAT = document.querySelector("#categorie");
  const DESC = document.querySelector("#description");
  const CATALOGUE = document.querySelector("#catalogue");

  const P = document.createElement("section");
  P.classList.add("article");

  const DESCRI = document.createElement("section");
  DESCRI.classList.add("descri");

  const FAV = document.createElement("button");
  FAV.classList.add("fav_btn");
  const DEL = document.createElement("button");
  DEL.classList.add("fav_btn");

  P.textContent = `Produit n° ${compteur}\n\nNom: ${NOM.value}\nle prix est de: ${PRIX.value} €\n${CAT.value}`;
  DESCRI.textContent = `Description: ${DESC.value}`;
  FAV.textContent = `Favorite ⭐`;
  DEL.textContent = `Eliminer🗑️`;

  CATALOGUE.appendChild(P);
  P.appendChild(DESCRI);
  P.appendChild(FAV);
  P.appendChild(DEL);
});
