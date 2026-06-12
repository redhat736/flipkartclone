// // function addToCart(product) {

// //     let cart = JSON.parse(localStorage.getItem("cart")) || [];

// //     cart.push(product);

// //     localStorage.setItem("cart", JSON.stringify(cart));

// //     alert("Added to Cart 🛒");
// // }






// function addToCart(product) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart.push(product);
//     localStorage.setItem("cart", JSON.stringify(cart));
//     alert("Added to Cart 🛒");
// }





// window.addToCart = function(product) {

//     let user = JSON.parse(localStorage.getItem("user"));

//     if (!user) {
//         alert("Please login first");
//         window.location.href = "login.html";
//         return;
//     }

//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     cart.push({
//         ...product,
//         userId: user.uid
//     });

//     localStorage.setItem("cart", JSON.stringify(cart));

//     alert("Added to Cart 🛒");
// };

















// window.addToCart = function(product) {

//     let user = JSON.parse(localStorage.getItem("user"));

//     if (!user) {
//         alert("Please login first");
//         window.location.href = "login.html";
//         return;
//     }

//     let cart = JSON.parse(localStorage.getItem("cart")) || [];

//     cart.push({
//         ...product,
//         userId: user.uid,
//         id: Date.now() // IMPORTANT FIX
//     });

//     localStorage.setItem("cart", JSON.stringify(cart));

//     alert("Added to Cart 🛒");
// };

window.addToCart = function (id) {

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    let product = window.allProducts.find(p => p.id === id);

    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        id: product.id,
        title: product.title,
        price: Number(product.price),    
      thumbnail: product.thumbnail,
        userId: user.uid
    });
    

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart!");
};