const countEl = document.getElementById("count")
const increaseBtn = document.getElementById("increase")
const decreaseBtn = document.getElementById("decrease")
const resetBtn = document.getElementById("reset")
let count = 0;
function renderUi() {
    countEl.textContent = count;
    if (count === 0) {
        countEl.style.color = "red"
    } else {
        countEl.style.color = "green"
    }
}
function increase() {
    count++;
    renderUi()
}
function decrease() {
    if (count > 0) {
        count--
        renderUi()
    }
}
function reset() {
    count = 0
    renderUi()
}

increaseBtn.addEventListener("click", increase)
decreaseBtn.addEventListener("click", decrease)
resetBtn.addEventListener("click", reset)

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        e.preventDefault()
        increase()
    }
    else if (e.key === "ArrowDown") {
        e.preventDefault()
        decrease()
    }
    else if (e.key === " ") {
        e.preventDefault()
        reset()
    }
})
renderUi();