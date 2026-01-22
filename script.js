const products = [
    {
        name: "Cerveza Artesanal",
        category: "Cervezas",
        size: "Botella 1L",
        price: 4990,
        image: "assets/img/cervezas.jpg",
        offer: true,
        description: "Rubia refrescante con notas cítricas."
    },
    {
        name: "Vino Carménère Reserva",
        category: "Vinos",
        size: "Botella 750 ml",
        price: 6990,
        image: "assets/img/vinos.jpg",
        offer: false,
        description: "Cosecha seleccionada, ideal para carnes."
    },
    {
        name: "Whisky 12 Años",
        category: "Destilados",
        size: "Botella 700 ml",
        price: 21990,
        image: "assets/img/whisky.jpg",
        offer: true,
        description: "Notas ahumadas y final largo."
    },
    {
        name: "Bebida Cola Zero",
        category: "Bebidas",
        size: "Pack 6 x 500 ml",
        price: 3990,
        image: "assets/img/bebidas.png",
        offer: false,
        description: "Ideal para mixers y sin azúcar."
    },
    {
        name: "Mix Snack Premium",
        category: "Snacks",
        size: "Bolsa 300 g",
        price: 3490,
        image: "assets/img/snacks.jpg",
        offer: true,
        description: "Maní, almendras y mix salado."
    }
];

const productsGrid = document.getElementById("products-grid");
const offersGrid = document.getElementById("offers-grid");
const adminForm = document.getElementById("admin-form");

const formatPrice = (price) =>
    price.toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0
    });

const buildCard = (product) => {
    const card = document.createElement("article");
    card.className = "card";

    const tag = product.offer ? '<span class="tag">Oferta activa</span>' : "";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
        </div>
        <p><strong>${product.category}</strong> · ${product.size}</p>
        <div class="card-footer">
            <span class="price">${formatPrice(product.price)}</span>
            ${tag}
        </div>
    `;
    return card;
};

const renderProducts = () => {
    productsGrid.innerHTML = "";
    offersGrid.innerHTML = "";

    products.forEach((product) => {
        productsGrid.appendChild(buildCard(product));
    });

    const offers = products.filter((product) => product.offer);

    if (offers.length === 0) {
        const empty = document.createElement("div");
        empty.className = "card";
        empty.innerHTML = "<h3>Sin ofertas activas</h3><p>Agrega una desde el panel de administración.</p>";
        offersGrid.appendChild(empty);
        return;
    }

    offers.forEach((product) => {
        offersGrid.appendChild(buildCard(product));
    });
};

adminForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = adminForm["product-name"].value;
    const category = adminForm["product-category"].value;
    const size = adminForm["product-size"].value;
    const price = Number(adminForm["product-price"].value);
    const image = adminForm["product-image"].value;
    const offer = adminForm["product-offer"].checked;

    const newProduct = {
        name,
        category,
        size,
        price,
        image,
        offer,
        description: "Producto agregado por administración."
    };

    products.unshift(newProduct);
    adminForm.reset();
    renderProducts();
});

renderProducts();
