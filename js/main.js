let menu = document.getElementById("menu");
let nav = document.getElementById("navbar");
let icon = document.querySelector(".ri-close-line");
let login = document.getElementById("login");
let user = document.getElementById("user");
let cart = document.querySelector(".ri-shopping-cart-2-line");
let keranjang = document.querySelector(".cart");


user.addEventListener("click", (e) => {
    e.preventDefault();
    login.style.display = "flex"
})

icon.addEventListener("click", (e) => {
    e.preventDefault(); //mencegah terjadinya reload pada halaman
    navbar.classList.add("hidden");  
    keranjang.classList.add("hidden");  
})

cart.addEventListener("click", (e) => {
    e.preventDefault();
    keranjang.style.display = "flex"
})

menu.addEventListener("click", (e) => {
    e.preventDefault(); //mencegah terjadinya reload pada halaman
    nav.style.display = "flex"
})