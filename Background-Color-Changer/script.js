const button = document.getElementById("change-btn");
const body = document.querySelector("body");
const containerDiv = document.querySelector(".container");
const colorCode = document.getElementById("color-code");
function getRandomColor() {
  const randomNumber = Math.floor(Math.random() * 16777215);
  return `#${randomNumber.toString(16).padStart(6, "0")}`;
}
button.addEventListener("click", () => {
  const hexColor = getRandomColor();
  body.style.backgroundColor = hexColor;
  containerDiv.style.backgroundColor = hexColor;
  colorCode.textContent = hexColor;
});
Document.addEventListener("keydown", (e)=>{
  if (e.key === " "){
    e.preventDefault();
    const hexColor = getRandomColor();
    body.style.backgroundColor = hexColor;
    containerDiv.style.backgroundColor = hexColor;
    colorCode.textContent = hexColor;
  }
})
