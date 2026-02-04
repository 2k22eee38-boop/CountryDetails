// import { fetchCountries } from "./api.js";
// import { setupPagination } from "./pagination.js";
// import { displayCountries } from "./render.js";
// import { ITEMS_PER_PAGE } from "./config.js";

// async function init() {
//     const countries = await fetchCountries();
//     displayCountries(countries.slice(0, ITEMS_PER_PAGE));
//     setupPagination(countries);
// }
// init();


import { fetchCountries } from "./api.js";
import { setupPagination } from "./pagination.js";
import { displayCountries } from "./render.js";
import { ITEMS_PER_PAGE } from "./config.js";

const searchInput = document.getElementById("search-input");

let allCountries = [];
let currentData = [];


async function init() {
    const countries = await fetchCountries();

    countries.sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
    );

    allCountries = countries;
    currentData = countries;

    loadPage(currentData);
}


function loadPage(data) {
    
    displayCountries(data.slice(0, ITEMS_PER_PAGE));

   
    setupPagination(data);
}


searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    if (value === "") {
        currentData = allCountries;
    } else {
        currentData = allCountries.filter(country =>
            country.name.common.toLowerCase().includes(value)
        );
    }

    loadPage(currentData);
});


init();