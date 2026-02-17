/* =========================
   NAVBAR INTERACTIONS
   ========================= */

document.addEventListener("DOMContentLoaded", function () {

  // ----- Mobile Menu Toggle -----
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // ----- Shop Dropdown Toggle -----
  const shopItem = document.querySelector(".shop-dropdown");
  const shopMenu = document.querySelector(".shop-menu");

  if (shopItem) {
    shopItem.addEventListener("click", () => {
      shopMenu.classList.toggle("show");
    });
  }

});
