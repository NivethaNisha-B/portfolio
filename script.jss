window.addEventListener("scroll", () => {
const reveals = document.querySelectorAll(".project-card");

reveals.forEach(card => {
const top = card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
card.style.opacity = "1";
card.style.transform = "translateY(0)";
}
});
});