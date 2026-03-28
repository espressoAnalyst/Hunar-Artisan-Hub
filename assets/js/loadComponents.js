// assets/js/loadComponents.js
document.addEventListener("DOMContentLoaded", function () {
  // Load Header
  fetch("../components/header.html")
    .then((res) => res.text())
    .then((data) => {
      document.getElementById("header-placeholder").innerHTML = data;
    });

  // Load Footer
  fetch("../components/footer.html")
    .then((res) => res.text())
    .then((data) => {
      document.getElementById("footer-placeholder").innerHTML = data;
    });
});
