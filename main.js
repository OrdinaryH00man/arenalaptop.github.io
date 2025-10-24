//Sidebar
const toggleMenu = () => document.body.classList.toggle("open");

// Login Pop-up
var loginBtns = document.querySelectorAll("#login-btn");
var modal = document.getElementById("login-modal");
var closeBtn = document.getElementsByClassName("close")[0];

loginBtns.forEach(function(btn) {
  btn.addEventListener("click", function() {
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", function() {
  modal.style.display = "none";
});

window.addEventListener("click", function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
});

