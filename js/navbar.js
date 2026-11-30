const ul = document.querySelector(".navbar ul");
const openBtn = document.getElementById("open-menu");
const closeBtn = document.getElementById("close-menu");

const openMenu = () => {
  ul.classList.add("open");
  openBtn.classList.remove("open");
  closeBtn.classList.add("open");
};

const closeMenu = () => {
  ul.classList.remove("open");
  openBtn.classList.add("open");
  closeBtn.classList.remove("open");
};
