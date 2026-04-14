const product = [
    { id: 0, title: "Atomic Habits", price: 25000, image: "img/book1.jpg" },
    { id: 1, title: "Rich Dad Poor Dad", price: 30000, image: "img/book2.jpg" },
    { id: 2, title: "Psychology of Money", price: 28000, image: "img/book3.jpg" }
];

// 💾 LocalStorage load
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 📚 Display products
function displayProducts(list = product) {
    let html = "";

    list.forEach(item => {
        html += `
        <div class="col-md-4">
            <div class="card">
                <img src="${item.image}" width="100%">
                <h4>${item.title}</h4>
                <p>${item.price}₮</p>
                <button onclick="addToCart(${item.id})">➕ Сагсанд нэмэх</button>
            </div>
        </div>
        `;
    });

    document.getElementById("root").innerHTML = html;
}

// ➕ Add to cart
function addToCart(id) {
    const item = product.find(p => p.id === id);

    const exist = cart.find(p => p.id === id);

    if (exist) {
        exist.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    saveCart();
}

// 💾 Save
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// 🛒 Display cart
function displayCart() {
    let html = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        html += `
        <div>
            ${item.title} (${item.qty}) - ${item.price * item.qty}₮
            <button onclick="changeQty(${index},1)">+</button>
            <button onclick="changeQty(${index},-1)">-</button>
            <button onclick="removeItem(${index})">❌</button>
        </div>
        `;
    });

    document.getElementById("cartItem").innerHTML = html;
    document.getElementById("total").innerText = total + "₮";
    document.getElementById("count").innerText = cart.length;
}

// ➕➖ Quantity
function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

// ❌ Remove
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

// 🔍 Search
document.getElementById("search").addEventListener("keyup", function() {
    const value = this.value.toLowerCase();

    const filtered = product.filter(p => 
        p.title.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

// 🌙 Dark mode
function toggleDark() {
    document.body.classList.toggle("dark");
}

// INIT
displayProducts();
displayCart();