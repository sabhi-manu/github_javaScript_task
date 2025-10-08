let container = document.querySelector(".container")


let pop_btn = document.querySelector(".pop_btn")
let popcontainer = document.querySelector(".popup_container")


pop_btn.addEventListener("click",(e)=>{
    popcontainer.classList.toggle("js_pop_btn")
    container.classList.toggle("popup_open")
})

let crossBtn = document.querySelector(".close_icon")

crossBtn.addEventListener("click",(e)=>{
popcontainer.classList.remove("js_pop_btn")
container.classList.remove("popup_open")
})

let send_btn = document.querySelector(".send_btn")
send_btn.addEventListener("click",(e)=>{
    e.preventDefault()
    popcontainer.classList.remove("js_pop_btn")
    container.classList.remove("popup_open")
})

let overlay_Div = document.querySelector(".overlay")
overlay_Div.addEventListener("click",()=>{
     popcontainer.classList.remove("js_pop_btn")
    container.classList.remove("popup_open")
})