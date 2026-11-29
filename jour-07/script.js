let articles = [
  { id: 1, titre: "Bague solitaire or 18K", prix: 4200,},
  { id: 2, titre: "Collier perles", prix: 1850},
  { id: 3, titre: "Bracelet argent", prix: 650},
  { id: 4, titre: "Bague alliance", prix: 2900},
  { id: 5, titre: "Boucles d'oreilles émeraude", prix: 5600},
  { id: 6, titre: "Collier or jaune", prix: 7300},
]

function appliquerFiltres(articles, options) {
  let resultat = articles.filter( article =>
    article.titre.toLowerCase().includes(options.q.toLowerCase())
  )
  

  if(options.tri === "prix-asc"){ 
    resultat = [...resultat].sort((a, b) =>
    a.prix - b.prix)
  } else if (options.tri === "prix-desc"){
    resultat = [...resultat].sort((a, b) =>
    b.prix - a.prix)
  }
  return resultat
}

const liste = document.createElement("ul")
document.body.appendChild(liste)

function render(articlesAffiches){
  liste.textContent = "";

  articlesAffiches.forEach(function(article){
    const li = document.createElement("li");

    li.textContent = `${article.titre} - ${article.prix}` 

    const button = document.createElement("button")
    button.type = "button"
    button.textContent ="Supp"
    button.dataset.id = article.id

    li.appendChild(button)
    liste.appendChild(li)
  })   
}
render(articles)



const recherche = document.querySelector("#recherche")
const tri = document.querySelector("#tri")

function mettreAjour() {
 const articlesFiltres = appliquerFiltres(articles, {
  q : recherche.value,
  tri: tri.value

 })

 if(articlesFiltres.length === 0) {
  liste.textContent = "Aucun article";
 } else {
  render(articlesFiltres)
 }
}
recherche.addEventListener("input", mettreAjour)
tri.addEventListener("change", mettreAjour)






liste.addEventListener("click", function(e) {
  if(e.target.tagName === "BUTTON" &&
    e.target.textContent === "Supp" ) {
      const id = Number(e.target.dataset.id)
    
    articles = articles.filter(function(article) {
      return article.id !== id
    })
    mettreAjour()
    }
})