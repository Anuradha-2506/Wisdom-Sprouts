// Show or hide the navigation menu on small screens
function toggleMenu() {
    let menu = document.getElementById("navLinks");
    menu.classList.toggle("show");
}

// Simple cart counter
let cartCount = 0;

function addToCart(flavour) {
    cartCount++;

    let message = document.getElementById("cartMessage");
    message.innerText = flavour + " added! Items added: " + cartCount;
}
