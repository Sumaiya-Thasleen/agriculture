//    wishlist
   let wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

let container = document.getElementById("wishlistItems")

wishlist.forEach(p=>{

container.innerHTML += `
<div>

<h5>${p.name}</h5>

<p>${p.price}</p>

</div>
`

})
