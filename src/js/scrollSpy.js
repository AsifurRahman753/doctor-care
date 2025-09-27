document.addEventListener("DOMContentLoaded", () => {
  // Select all sections that have an id
  const sections = document.querySelectorAll("section[id]");
  // Select all nav links in the header
  const navLinks = document.querySelectorAll("header nav ul li a");

  function scrollSpy() {
    const scrollY = window.scrollY + 80; // adjust for header height

    let currentSectionId = sections[0].id; // default to first section (Home)

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("font-bold"); // remove bold from all
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("font-bold"); // add bold to active
      }
    });
  }

  window.addEventListener("scroll", scrollSpy);
  scrollSpy(); // run on page load to highlight Home initially
});
