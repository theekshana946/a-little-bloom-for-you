document.querySelector(".gift").addEventListener("click", () => {
  document.querySelectorAll(".flower, .wrap").forEach((element) => {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  });
});
