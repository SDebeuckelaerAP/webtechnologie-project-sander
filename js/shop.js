const products = [
  {
    id: 1,
    name: "ASUS PRO WS WRX90E-SAGE SE",
    price: 1449.00,
    image: "assets/product-workstation-wrx90.png"
  },
  {
    id: 2,
    name: "ASUS PRO WS TRX50-SAGE WIFI",
    price: 899.00,
    image: "assets/product-workstation-trx50.png"
  },
  {
    id: 3,
    name: "ASUS PRO WS W680-ACE IPMI",
    price: 559.00,
    image: "assets/product-server-w680.png"
  },
  {
    id: 4,
    name: "ASUS ROG STRIX X870E-E GAMING WIFI7 NEO",
    price: 469.00,
    image: "assets/product-gaming-x870e.png"
  },
  {
    id: 5,
    name: "ASUS ROG MAXIMUS Z890 APEX",
    price: 489.00,
    image: "assets/product-overclock-z890-apex.png"
  },
  {
    id: 6,
    name: "GIGABYTE Z890 AORUS MASTER",
    price: 379.00,
    image: "assets/product-overclock-z890-master.png"
  }
];

let cart = [];
let wishlist = [];

const cartList = document.getElementById("cartList");
const cartEmptyMsg = document.getElementById("cartEmptyMsg");
const cartFooter = document.getElementById("cartFooter");
const cartTotalCount = document.getElementById("cartTotalCount");
const cartSubtotal = document.getElementById("cartSubtotal");

const wishlistChips = document.getElementById("wishlistChips");
const wishlistEmptyMsg = document.getElementById("wishlistEmptyMsg");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutDialog = document.getElementById("checkoutDialog");
const closeDialogBtn = document.getElementById("closeDialogBtn");
const dialogItemList = document.getElementById("dialogItemList");
const dialogTotalPrice = document.getElementById("dialogTotalPrice");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderSuccessMsg = document.getElementById("orderSuccessMsg");

function formatPrice(amount) {
  return "€ " + amount.toFixed(2).replace(".", ",");
}

function updateCardButton(productId) {
  const controlContainer = document.querySelector(`.cartControl[data-id="${productId}"]`);
  if (!controlContainer) return;

  const cartItem = cart.find(item => item.id === productId);

  if (!cartItem) {
    controlContainer.innerHTML = `<button type="button" class="btnCart" data-id="${productId}">In winkelmandje</button>`;
    controlContainer.querySelector(".btnCart").addEventListener("click", () => addToCart(productId));
  } else {
    controlContainer.innerHTML = `
      <div class="qtyControl">
        <button type="button" class="btnMinus" aria-label="Aantal verlagen">-</button>
        <span>${cartItem.quantity}</span>
        <button type="button" class="btnPlus" aria-label="Aantal verhogen">+</button>
      </div>
    `;
    controlContainer.querySelector(".btnMinus").addEventListener("click", () => changeQuantity(productId, -1));
    controlContainer.querySelector(".btnPlus").addEventListener("click", () => changeQuantity(productId, 1));
  }
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }
  updateCardButton(productId);
  renderCart();
}

function changeQuantity(productId, delta) {
  const index = cart.findIndex(item => item.id === productId);
  if (index === -1) return;

  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  updateCardButton(productId);
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCardButton(productId);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";

  let totalItems = 0;
  let subtotal = 0;

  for (const item of cart) {
    totalItems += item.quantity;
    subtotal += item.price * item.quantity;

    const li = document.createElement("li");
    li.className = "cartItem";
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cartItemInfo">
        <h4>${item.name}</h4>
        <span>${formatPrice(item.price)}</span>
      </div>
      <span class="cartItemQty">&times;${item.quantity}</span>
      <button type="button" class="btnRemoveItem" aria-label="Verwijder uit winkelmandje">&times;</button>
    `;
    li.querySelector(".btnRemoveItem").addEventListener("click", () => removeFromCart(item.id));
    cartList.appendChild(li);
  }

  cartTotalCount.textContent = totalItems;
  cartSubtotal.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartEmptyMsg.classList.remove("hidden");
    cartFooter.classList.add("hidden");
  } else {
    cartEmptyMsg.classList.add("hidden");
    cartFooter.classList.remove("hidden");
  }
}

function toggleWishlist(productId) {
  const heartBtn = document.querySelector(`.btnWishlist[data-id="${productId}"]`);
  const index = wishlist.findIndex(item => item.id === productId);

  if (index === -1) {
    const product = products.find(p => p.id === productId);
    wishlist.push(product);
    if (heartBtn) {
      heartBtn.classList.add("active");
      heartBtn.innerHTML = "&#9829;";
    }
  } else {
    wishlist.splice(index, 1);
    if (heartBtn) {
      heartBtn.classList.remove("active");
      heartBtn.innerHTML = "&#9825;";
    }
  }
  renderWishlist();
}

function renderWishlist() {
  wishlistChips.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistEmptyMsg.classList.remove("hidden");
    return;
  }

  wishlistEmptyMsg.classList.add("hidden");

  for (const item of wishlist) {
    const li = document.createElement("li");
    li.className = "wishlistChip";
    li.innerHTML = `
      <span>${item.name}</span>
      <button type="button" aria-label="Verwijder uit verlanglijst">&times;</button>
    `;
    li.querySelector("button").addEventListener("click", () => toggleWishlist(item.id));
    wishlistChips.appendChild(li);
  }
}

document.querySelectorAll(".btnCart").forEach(button => {
  const id = Number(button.dataset.id);
  button.addEventListener("click", () => addToCart(id));
});

document.querySelectorAll(".btnWishlist").forEach(button => {
  const id = Number(button.dataset.id);
  button.addEventListener("click", () => toggleWishlist(id));
});

checkoutBtn.addEventListener("click", () => {
  dialogItemList.innerHTML = "";
  let total = 0;

  for (const item of cart) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} (&times;${item.quantity})</span>
      <strong>${formatPrice(lineTotal)}</strong>
    `;
    dialogItemList.appendChild(li);
  }

  dialogTotalPrice.textContent = formatPrice(total);
  orderSuccessMsg.classList.add("hidden");
  placeOrderBtn.classList.remove("hidden");
  checkoutDialog.showModal();
});

closeDialogBtn.addEventListener("click", () => {
  checkoutDialog.close();
});

placeOrderBtn.addEventListener("click", () => {
  placeOrderBtn.classList.add("hidden");
  orderSuccessMsg.classList.remove("hidden");

  const orderedIds = cart.map(item => item.id);
  cart = [];
  orderedIds.forEach(id => updateCardButton(id));
  renderCart();

  setTimeout(() => {
    checkoutDialog.close();
  }, 1500);
});
