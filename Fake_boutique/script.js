
const products = [
  {
    id: 1,
    name: "T-shirt Basic",
    description:
      "T-shirt en coton bio, coupe regular, confortable au quotidien.",
    price: 19.99,
    stock: 12,
    category: "tshirt",
    image: "https://picsum.photos/seed/tshirt/600/400",
    slug: "t-shirt-basic",
  },
  {
    id: 2,
    name: "Hoodie Oversize",
    description: "Hoodie épais, coupe oversize, style street et confortable.",
    price: 49.99,
    stock: 7,
    category: "hoodie",
    image: "https://picsum.photos/seed/hoodie/600/400",
    slug: "hoodie-oversize",
  },
  {
    id: 3,
    name: "Jeans Regular",
    description: "Jean coupe droite, denim robuste et intemporel.",
    price: 59.99,
    stock: 4,
    category: "jeans",
    image: "https://picsum.photos/seed/jeans/600/400",
    slug: "jeans-regular",
  },
  {
    id: 4,
    name: "Veste légère",
    description: "Veste mi-saison, légère et élégante.",
    price: 79.99,
    stock: 9,
    category: "veste",
    image: "https://picsum.photos/seed/veste/600/400",
    slug: "veste-legere",
  },
  {
    id: 5,
    name: "Casquette Minimal",
    description: "Casquette sobre, logo discret, ajustable.",
    price: 14.99,
    stock: 20,
    category: "accessoire",
    image: "https://picsum.photos/seed/casquette/600/400",
    slug: "casquette-minimal",
  },
  {
    id: 6,
    name: "Sweat Zip",
    description: "Sweat zippé, intérieur molletonné, parfait en layering.",
    price: 54.99,
    stock: 6,
    category: "sweat",
    image: "https://picsum.photos/seed/sweat/600/400",
    slug: "sweat-zip",
  },
];




// Local Storage persistant fonctionne après fermeture onglet

// localStorage.setItem("prenom", "Baptiste");

// console.log(localStorage.getItem("prenom")); //toujours stocké

// localStorage.removeItem("prenom") // enleve la valeur

// localStorage.clear(); // clear tout le storage

// Session storage - temporaire pendant la durée de vie de l'onglet

// sessionStorage.setItem("prenom","Baptiste");
// console.log(sessionStorage.getItem("prenom"));

let grid = document.querySelector(".grid");



products.forEach((products, index) => {
  grid.innerHTML += `  
        <article class="card">
          <div class="card__media">
            <img src="${products.image}" alt="${products.name}" />
            <span class="tag">New</span>
          </div>
          <div class="card__body">
            <h3 class="card__title">${products.name}</h3>
            <p class="card__desc">${products.description}</p>

            <div class="card__meta">
              <span class="price">${products.price} €</span>
              <span class="muted">Stock: ${products.stock}</span>
            </div>

            <div class="card__actions">
              <button class="btn btn--primary" id="a" type="button">Ajouter</button>
              <a href='products.html?product=${products.slug}' class="btn btn--ghost" id="d" type="button">Détails</a>
            </div>
        </article> 
    `;
});


const my_cart = localStorage;
const add_cart = document.querySelector(".cart-item");
const btn_ajouter = document.querySelectorAll("#a");
const total_qty_display = document.querySelector(".cart-badge");
// const array = []



window.addEventListener("DOMContentLoaded", renderCart)

btn_ajouter.forEach((element, index) => {
  element.addEventListener("click", () => {
    const product = {
      id: products[index].id,
      name: products[index].name,
      price: products[index].price,
      image: products[index].image,
      qty: 1
    };

    // Ajouter au HTML
    add_cart.innerHTML += `
      <img class="cart-item__img" src="${product.image}" alt="" />
      <div class="cart-item__info">
        <div class="cart-item__top">
          <strong>${product.name}</strong>
          <span class="muted">${product.price}€</span>
        </div>
        <div class="cart-item__bottom">
          <div class="qty">
            <button class="qty__btn" type="button">-</button>
            <span class="qty__value">${product.qty}</span>
            <button class="qty__btn" type="button">+</button>
          </div>
          <button class="link-btn" type="button">Supprimer</button>
        </div>
      </div>
    `;


    
  
    // Stocker dans localStorage

    // 👉 C’EST ICI 👇 (juste après product)
    let tab = JSON.parse(localStorage.getItem("tab")) || [];

    const existing = tab.find(item => item.id === product.id);

    if (existing) {
      existing.qty += 1;
      product.qty +=1;
    } else {
      tab.push(product);
    }
    // localStorage.clear()
    localStorage.setItem("tab", JSON.stringify(tab));

    renderCart();
  });
});

function renderCart() {
  let tab = JSON.parse(localStorage.getItem("tab")) || [];
  add_cart.innerHTML = "";
  
    tab.forEach(item => {
    add_cart.innerHTML += `
      <img class="cart-item__img" src="${item.image}" alt="" />
      <div class="cart-item__info">
        <div class="cart-item__top">
          <strong>${item.name}</strong>
          <span class="muted">${(item.price * item.qty).toFixed(2)}€</span>
        </div>
        <div class="cart-item__bottom">
          <div class="qty">
            <button class="qty__btn" type="button">-</button>
            <span class="qty__value">${item.qty}</span>
            <button class="qty__btn" type="button">+</button>
          </div>
          <button class="link-btn" type="button">Supprimer</button>
        </div>
      </div>
    `;}) 

    let total_qty = 0
    
    tab.forEach(product=> {
    total_qty += product.qty
    
    });

    console.log(total_qty)

    total_qty_display.innerHTML = `
    <span class="cart-badge">${total_qty}</span>
    
    `
}

{/* <span class="pill"></span> */}








// <span class="pill"></span>



// const btn_details = document.querySelectorAll("#d");
// btn_details.forEach((element,index) => element.addEventListener('click', () =>
//     console.log(products[index].name)))

