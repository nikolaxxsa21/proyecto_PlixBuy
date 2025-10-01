
(function seedProducts() {
  const current = JSON.parse(localStorage.getItem("products"));
  if (current && current.length > 0) return; 

  const initialProducts = [
    {
      name: "Camiseta Básica",
      price: 20,
      img: "Imagenes/camiseta.jpg",
      desc: "Camiseta de algodón suave, ideal para uso diario.",
      category: "ropa"
    },
    {
      name: "Chaqueta Deportiva",
      price: 55,
      img: "Imagenes/chaqueta.jpg",
      desc: "Chaqueta ligera y resistente al agua, perfecta para entrenar o salir.",
      category: "ropa"
    },
    {
      name: "Auriculares Inalámbricos",
      price: 95,
      img: "Imagenes/auricularesjpg.jpg",
      desc: "Auriculares con sonido envolvente y batería de 30 horas.",
      category: "tecnologia"
    },
    {
      name: "Smartwatch",
      price: 140,
      img: "Imagenes/smart.jpg",
      desc: "Reloj inteligente con monitor de ritmo cardíaco y GPS.",
      category: "tecnologia"
    },
    {
      name: "Lámpara LED Moderna",
      price: 45,
      img: "Imagenes/lampara.jpg",
      desc: "Lámpara LED con diseño minimalista y luz regulable.",
      category: "hogar"
    },
    {
      name: "Cafetera Automática",
      price: 110,
      img: "Imagenes/cafetera.jpg",
      desc: "Cafetera automática programable para un café perfecto cada mañana.",
      category: "hogar"
    }
  ];

  localStorage.setItem("products", JSON.stringify(initialProducts));
})();

function getProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}
function saveProducts(prods) {
  localStorage.setItem("products", JSON.stringify(prods));
}

function renderAdminProducts() {
  const cont = document.getElementById("adminProducts");
  cont.innerHTML = "";
  getProducts().forEach((p, i) => {
    const card = document.createElement("div");
    card.classList.add("card", "product");
    card.innerHTML = `
      <img src="${p.img || 'https://via.placeholder.com/200'}" alt="${p.name}">
      <h4>${p.name}</h4>
      <span class="price">$${p.price}</span>
      <button class="btn small" onclick="editProduct(${i})">Editar</button>
      <button class="btn danger small" onclick="deleteProduct(${i})">Eliminar</button>
    `;
    cont.appendChild(card);
  });
}

document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();
let imgInput = document.getElementById("prodImg").value.trim();

// 👉 Si no empieza con "http" ni con "Imagenes/", le ponemos "Imagenes/" al inicio
if (imgInput && !imgInput.startsWith("http") && !imgInput.startsWith("Imagenes/")) {
  imgInput = "Imagenes/" + imgInput;
}

const newProd = {
  name: document.getElementById("prodName").value,
  price: parseFloat(document.getElementById("prodPrice").value),
  img: imgInput,
  desc: document.getElementById("prodDesc").value,
  category: document.getElementById("prodCat").value
};

  const prods = getProducts();
  prods.push(newProd);
  saveProducts(prods);
  e.target.reset();
  renderAdminProducts();
});

function deleteProduct(index) {
  const prods = getProducts();
  prods.splice(index, 1);
  saveProducts(prods);
  renderAdminProducts();
}

function editProduct(index) {
  const prods = getProducts();
  const p = prods[index];
  document.getElementById("prodName").value = p.name;
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodImg").value = p.img;
  document.getElementById("prodDesc").value = p.desc;
  document.getElementById("prodCat").value = p.category;
  deleteProduct(index); // eliminamos y se vuelve a agregar editado
}

renderAdminProducts();
