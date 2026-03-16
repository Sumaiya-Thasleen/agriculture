let cart = JSON.parse(localStorage.getItem("cart")) || []

let container = document.getElementById("cartItems")

let total = 0

cart.forEach((p,index)=>{

container.innerHTML += `
<div class="cart-item">

<h5>${p.name}</h5>

₹${p.price}

<button onclick="decrease(${index})" class="qty-btn">-</button>

${p.qty}

<button onclick="increase(${index})" class="qty-btn">+</button>

<button onclick="removeItem(${index})">Remove</button>

</div>
`

total += p.price * p.qty

})

let discount = localStorage.getItem("discount") || 0

total -= discount

document.getElementById("total").innerText = total

// quantity functions
function increase(i){

let cart = JSON.parse(localStorage.getItem("cart"))

cart[i].qty++

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}

function decrease(i){

let cart = JSON.parse(localStorage.getItem("cart"))

if(cart[i].qty>1){
cart[i].qty--
}

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}

function removeItem(i){

let cart = JSON.parse(localStorage.getItem("cart"))

cart.splice(i,1)

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}
