// coupon
function applyCoupon(discount,min){

let cart = JSON.parse(localStorage.getItem("cart")) || []

let total=0

cart.forEach(p=>{
total += p.price*p.qty
})

if(total>=min){

localStorage.setItem("discount",discount)

alert("Coupon Applied")

window.location="cart.html"

}else{

alert("Minimum purchase ₹"+min)

}

}
