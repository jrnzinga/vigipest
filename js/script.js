let currentYear = document.getElementById("current-year")
let btns = document.getElementsByClassName("btn");

currentYear.innerHTML = new Date().getFullYear();

for(let i = 0; i < btns.length; i++) {
  btns[i].onclick = function() {
    for(btn of btns) {
      btn.classList.remove("active");
    }
    this.classList.add("active")
  }
}

/* Sidebar */
const sideBar = document.querySelector(".sidebar");

function openSideBar() {
  sideBar.style.display = "flex";
}

function closeSideBar() {
  sideBar.style.display = "none";
}
