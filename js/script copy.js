// let currentYear = document.querySelector(".current-year")
let currentYear = document.getElementById("current-year")
// let btns = document.querySelectorAll(".btn");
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

/* btns[0].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
}

btns[1].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
}

btns[2].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
}

btns[3].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
}

btns[4].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
}

btns[5].onclick = function() {
  for(btn of btns) {
    btn.classList.remove("active");
  }
  this.classList.add("active")
} */
