const signupBtn = document.querySelector(".signupBtn")
const signinBtn = document.querySelector(".signinBtn")
const nameField = document.querySelector(".nameField")
const title = document.querySelector(".title")
const underline = document.querySelector(".underline")
const text = document.querySelector(".text")



signinBtn.addEventListener("click", ()=>{
    nameField.style.maxHeight = "0"
    title.innerHTML = "Sign In"
    signupBtn.classList.add("disable")
    signinBtn.classList.remove("disable")
    underline.style.transform = "translateX(34px)"
    text.innerHTML = "Lost Password?"
})
signupBtn.addEventListener("click", ()=>{
    nameField.style.maxHeight = "60px"
    title.innerHTML = "Sign Up"
    signupBtn.classList.remove("disable")
    signinBtn.classList.add("disable")
    underline.style.transform = "translateX(-10px)"
    text.innerHTML = "Password Suggestions?"
})




















