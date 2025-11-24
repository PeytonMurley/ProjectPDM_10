/*  Student: Peyton Murley
    File: javascript.js
    Date: 11/20/2025
*/

document.addEventListener('DOMContentLoaded', function () {
  // Grab the hamburger icon and the container for mobile menu links
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const menuLinks = document.getElementById('menu-links');
  // Ensure both elements exist before adding listeners
  if (hamburgerIcon && menuLinks) {
    hamburgerIcon.addEventListener('click', function () {
      // Toggle the 'open' class on the menu links wrapper
      menuLinks.classList.toggle('open');
    });
  }
});
