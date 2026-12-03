const recipeContainer = document.querySelector("#recipes"); // Finds where the selected recipe will appear
const recipeLinks = document.querySelectorAll("#navbar a"); // Finds all recipe navigation links

let recipes = []; // Stores the recipes from the JSON file

// Loads the recipe information from the JSON file
async function getRecipes() {
    try {
        const response = await fetch("data/recipes.json"); // Gets the recipe data
        recipes = await response.json(); // Converts JSON into a JavaScript array

        displayRecipe(recipes[0]); // Displays the first recipe when the page loads

    } catch (error) {
        console.error("Fetch error:", error); // Shows an error if the recipes cannot load
    }
}

// Displays one selected recipe on the webpage
function displayRecipe(recipe) {
    recipeContainer.innerHTML = ""; // Removes the previously displayed recipe

    // Creates the recipe title
    const title = document.createElement("h2");
    title.textContent = recipe.title;

    // Creates a container to hold the image and recipe details
    const recipeContent = document.createElement("div");
    recipeContent.className = "recipe-content";

    // Creates the recipe image
    const image = document.createElement("img");
    image.src = recipe.image;
    image.alt = recipe.title;
    image.width = 500;
    image.height = 500;

    // Creates the ingredients heading
    const ingredientsTitle = document.createElement("h3");
    ingredientsTitle.textContent = "Ingredients";

    // Creates the ingredients list
    const ingredientsList = document.createElement("ul");

    // Adds each ingredient to the list
    recipe.ingredients.forEach(ingredient => {
        const item = document.createElement("li");
        item.textContent = ingredient;
        ingredientsList.appendChild(item);
    });

    // Creates the directions heading
    const directionsTitle = document.createElement("h3");
    directionsTitle.textContent = "Directions";

    // Creates the numbered directions list
    const directionsList = document.createElement("ol");

    // Adds each direction to the list
    recipe.directions.forEach(direction => {
        const item = document.createElement("li");
        item.textContent = direction;
        directionsList.appendChild(item);
    });

    // Creates a section to hold the recipe information
    const details = document.createElement("section");
    details.className = "recipe-details";

    // Adds the ingredients and directions to the details section
    details.appendChild(ingredientsTitle);
    details.appendChild(ingredientsList);
    details.appendChild(directionsTitle);
    details.appendChild(directionsList);

    // Adds the image and details to the recipe content container
    recipeContent.appendChild(image);
    recipeContent.appendChild(details);

    // Adds the title and recipe content to the webpage
    recipeContainer.appendChild(title);
    recipeContainer.appendChild(recipeContent);
}

// Makes the navigation links display the selected recipe
recipeLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault(); // Keeps the browser on the same page

        const recipeId = link.getAttribute("href").substring(1); // Gets the selected recipe ID

        // Finds the matching recipe in the array
        const selectedRecipe = recipes.filter(recipe => recipe.id === recipeId);

        // Displays the selected recipe
        if (selectedRecipe.length > 0) {
            displayRecipe(selectedRecipe[0]);

            // Removes the active style from all navigation links
            recipeLinks.forEach(navLink => {
                navLink.parentElement.classList.remove("active");
            });

            // Highlights the currently selected recipe link
            link.parentElement.classList.add("active");
        }
    });
});

getRecipes(); // Loads the recipes when the webpage opens

