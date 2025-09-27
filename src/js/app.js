document.addEventListener("DOMContentLoaded", () => {
  const openButton = document.getElementById("mobile-menu-button");
  const closeButton = document.getElementById("mobile-menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const backdrop = document.getElementById("backdrop");
  const mobileMenuLinks = mobileMenu.querySelectorAll("a");

  // function to open menu
  function openMenu() {
    mobileMenu.classList.remove("hidden");
  }
  //function to close menu
  function closeMenu() {
    mobileMenu.classList.add("hidden");
  }

  //adding eventListener
  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);

  // Close menu when clicking a link inside it
  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
});
