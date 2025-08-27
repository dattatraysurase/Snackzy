

let leftbtn=document.querySelector(".left-btn")
let rightbtn=document.querySelector(".right-btn")
let toprestaurantcontainer = document.querySelector(".top-restaurant-container")

 let scrollAmount = 330; // adjust based on item width

rightbtn.addEventListener("click",()=>{
    rightbtn.style.background = "red"
    toprestaurantcontainer.scrollBy({ left: scrollAmount, behavior: "smooth" });
})

leftbtn.addEventListener("click",()=>{
    leftbtn.style.background = "red"
    toprestaurantcontainer.scrollBy({ left: -scrollAmount, behavior: "smooth" });
})