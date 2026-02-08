let para = document.getElementById("para")
let inputel = document.getElementById("input-el")
let btnel = document.getElementById("btn-el")
let colorel = document.getElementById("color-el")
let btnrm = document.getElementById("btn-rm")

// 👉 Load saved data
para.innerHTML = localStorage.getItem("storage") || ""
para.style.color = localStorage.getItem("textColor") || "black"

btnel.addEventListener("click", function() {
    let inputValue = inputel.value

    para.innerHTML += inputValue + "<br>"

    localStorage.setItem("storage", para.innerHTML)

    inputel.value = ""
})

btnrm.addEventListener("click", function() {
    localStorage.removeItem("storage")
    para.innerHTML = ""
})

if (colorel) {
    colorel.addEventListener("input", function() {
        para.style.color = colorel.value
        localStorage.setItem("textColor", colorel.value)
    })
}






 




