//Initial References
let result = document.getElementById("result");
let searchBtn = document.getElementById("search-btn");
// let url ="https://dummyjson.com/recipes/search?q=";
let url = "./meals.json";

let userInp = document.getElementById("user-inp").value;
fetch(url + "burger")
    .then(response => response.json())
    .then((data) => {
        let myMeal = data.meals[0];
        console.log(myMeal);
        console.log(myMeal.strMealThumb);
        console.log(myMeal.strMeal);
        console.log(myMeal.strArea);
        console.log(myMeal.strInstructions);
        let count = 1;
        let ingredients = [];
        for (let i in myMeal){
            let ingredient = "";
            let measure = "";
            if(i.startsWith("strIngredient") && myMeal[i]){
                ingredient = myMeal[i];
                measure = myMeal[`strMeasure` + count];
                count += 1;
                ingredients.push(`${measure} ${ingredient}`);
            }
        }

        console.log(ingredients);

        result.innerHTML = `<img src=${myMeal.strMealThumb}>
        <div class="details">
            <h2>${myMeal.strMeal}</h2>
            <h2>${myMeal.strArea}</h2>
        </div>

        <div id="ingredient-con"></div>
        <div id="receipe">
            <button id = "hide-receipe">X</button>
        </div>
        `;
});