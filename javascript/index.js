// navbar
function updateCartCount() {

            let cart = JSON.parse(localStorage.getItem("cart")) || []

            let count = 0

            cart.forEach(p => {
                count += p.qty
            })

            document.getElementById("cartCount").innerText = count

        }

        function updateWishlistCount() {

            let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

            document.getElementById("wishCount").innerText = wishlist.length

        }

        updateCartCount()
        updateWishlistCount()

    // main js
    // CART COUNT

function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || []

let count = 0

cart.forEach(p=> count += p.qty)

document.getElementById("cartCount").innerText = count

}


// WISHLIST COUNT

function updateWishlistCount(){

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

document.getElementById("wishCount").innerText = wishlist.length

}

updateCartCount()
updateWishlistCount()



// ADD TO CART

document.querySelectorAll(".addCart").forEach(btn=>{

btn.addEventListener("click",function(){

let card = this.closest(".card")

let name = card.querySelector("h6").innerText
let price = parseInt(card.querySelector(".price").innerText.replace("₹",""))

let cart = JSON.parse(localStorage.getItem("cart")) || []

let existing = cart.find(p=>p.name===name)

if(existing){

existing.qty++

}else{

cart.push({
name:name,
price:price,
qty:1
})

}

localStorage.setItem("cart",JSON.stringify(cart))

alert("Added to Cart")

updateCartCount()

})

})



// WISHLIST

document.querySelectorAll(".wishlist").forEach(icon=>{

icon.addEventListener("click",function(){

let card = this.closest(".card")

let name = card.querySelector("h6").innerText
let price = card.querySelector(".price").innerText

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

let exists = wishlist.find(p=>p.name===name)

if(exists){

wishlist = wishlist.filter(p=>p.name!==name)

this.classList.remove("active")
this.innerText="♡"

}else{

wishlist.push({name,price})

this.classList.add("active")
this.innerText="❤️"

}

localStorage.setItem("wishlist",JSON.stringify(wishlist))

updateWishlistCount()

})

})

// pagination
document.addEventListener("DOMContentLoaded", function(){

const products = document.querySelectorAll("#productList .col-md-3");
const pagination = document.getElementById("pagination");
const searchInput = document.querySelector(".search-box input");

let filteredProducts = [...products];

const productsPerPage = 8;
let currentPage = 1;

function showPage(page){

currentPage = page;

products.forEach(product => product.style.display = "none");

const start = (page - 1) * productsPerPage;
const end = start + productsPerPage;

filteredProducts.slice(start,end).forEach(product=>{
product.style.display = "block";
});

updatePagination();

}

function updatePagination(){

pagination.innerHTML = "";

const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

const prev = document.createElement("li");
prev.className = `page-item ${currentPage===1 ? "disabled":""}`;
prev.innerHTML = `<a class="page-link">Previous</a>`;
prev.onclick = ()=>{ if(currentPage>1) showPage(currentPage-1); };
pagination.appendChild(prev);

for(let i=1;i<=totalPages;i++){

const li = document.createElement("li");
li.className = `page-item ${i===currentPage ? "active":""}`;
li.innerHTML = `<a class="page-link">${i}</a>`;
li.onclick = ()=> showPage(i);

pagination.appendChild(li);

}

const next = document.createElement("li");
next.className = `page-item ${currentPage===totalPages ? "disabled":""}`;
next.innerHTML = `<a class="page-link">Next</a>`;
next.onclick = ()=>{ if(currentPage<totalPages) showPage(currentPage+1); };
pagination.appendChild(next);

}

showPage(1);

searchInput.addEventListener("keyup", function(){

const value = this.value.toLowerCase();

filteredProducts = [...products].filter(product=>{
return product.innerText.toLowerCase().includes(value);
});

showPage(1);

});

});