const search = document.getElementById("search");
const status = document.getElementById("status");
const productList = document.getElementById("productList");
const favoritesList = document.getElementById("favoritesList");


let allProducts = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

async function merriProduktet() {
    try{
        status.textContent = "Loading...";
        const response = await fetch("https://dummyjson.com/products?limit=20");
        if(!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        status.textContent = "";
        return data.products;
    }
    catch{
        status.textContent = "Dicka shkoi keq, provo perseri!"
        return[];
    }
}

function renderoProduktet(products) {
    productList.innerHTML = products.map(product => {
        const eshteFavorit = favorites.some(fav => fav.id === product.id);
        return `
            <div>
                <img src="${product.thumbnail}">
                <h3>${product.title}</h3>
                <p>${product.price}</p>
                <button class="fav-btn" data-id="${product.id}">
                    ${eshteFavorit ? "★" : "☆"}
                </button>
            </div>
        `;
    }).join("");
}

async function shfaqProduktet() {
        allProducts = await merriProduktet();
       renderoProduktet(allProducts);
}



function filtroProduktet(){
    const term = search.value;

    const filtruar = allProducts.filter((product) =>
    product.title.toLowerCase().includes(term.toLowerCase()));

    renderoProduktet(filtruar);
}
search.addEventListener("input", filtroProduktet);

function ndryshoFavorit(id) {
    const eshteFavorit = favorites.some(fav => fav.id === id);

    if (eshteFavorit) {
        favorites = favorites.filter(fav => fav.id !== id);
    } else {
        const produkti = allProducts.find(p => p.id === id);
        favorites.push(produkti);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderoProduktet(allProducts);
    renderoFavoritet();
}

function renderoFavoritet() {
    if (favorites.length === 0) {
        favoritesList.innerHTML = "<p>Ende s'ke favorite.</p>";
        return;
    }

    favoritesList.innerHTML = favorites.map(product => `
        <div>
            <img src="${product.thumbnail}">
            <h3>${product.title}</h3>
            <p>${product.price}</p>
        </div>
    `).join("");
}

productList.addEventListener("click", function(e) {
    if (e.target.classList.contains("fav-btn")) {
        const id = Number(e.target.dataset.id);
        ndryshoFavorit(id);
    }
});

document.getElementById("refreshBtn").addEventListener("click", shfaqProduktet);


shfaqProduktet();
renderoFavoritet();