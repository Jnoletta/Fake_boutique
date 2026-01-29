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
    image: "https://picsum.photos/seed/casquette/6let00/400",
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


// // ===== DOM targets (à modifier dynamiquement) =====
// const el = {
//   breadcrumbCurrent: document.querySelector(".breadcrumb__current"),

//   title: document.querySelector(".title"),
//   subtitle: document.querySelector(".subtitle"),

//   priceValue: document.querySelector(".price__value"),
//   stockText: document.querySelector(".stock span"),
//   stockDot: document.querySelector(".dot"),

//   mainImage: document.querySelector(".gallery__main img"),
//   thumbs: document.querySelectorAll(".gallery__thumbs .thumb img"),
//   tag: document.querySelector(".tag"),

//   ratingCount: document.querySelector(".rating .muted"), // "(128 avis)" (optionnel)

//   tabs: document.querySelectorAll(".tab"),
//   panel: document.querySelector(".panel"),
//   panelList: document.querySelector(".panel .list"), // <ul class="list">

//   qtyValue: document.querySelector(".qty__value"),
//   qtyMinus: document.querySelector(".qty__btn[aria-label='Diminuer']"),
//   qtyPlus: document.querySelector(".qty__btn[aria-label='Augmenter']"),

//   addBtn: document.querySelector(".btn--primary"), // Ajouter au panier
// };

const slug = window.location.search.split("=")[1]
console.log(new URLSearchParams(window.location.search).get("product"))
const product = products.find(p => p.slug === slug)

if (!product) {
  document.body.innerHTML = "<h1>Produit introuvable</h1>";
} 
else {
    document.querySelector(".breadcrumb__current").textContent = `${product.name}`
    document.querySelector(".price__value").textContent = `${product.price}`
    document.querySelector(".gallery__main img").src = `${product.image}`
    document.querySelector(".title").textContent = `${product.name}`
    document.querySelector(".subtitle").textContent = `${product.description}`
    console.log(slug)
      }

    
