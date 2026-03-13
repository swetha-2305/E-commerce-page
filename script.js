 $(document).ready (function()
    {
      $('#categories').select2();
      $('#categories').change(function()
      {
        let selectedCategory = $(this).val();
        filterProducts(selectedCategory);
      })
    });

    
const products = [
  {id:1,name:"Laptop",price:50000,category:"electronics",path:"images/macbook.avif"},
  {id:2,name:"Earphones",price:2000,category:"electronics",path:"images/earphones.webp"},
  {id:3,name:"T-shirt",price:400,category:"Clothing",path:"images/cloth1.avif"},
  {id:4,name:"Jeans",price:1200,category:"Clothing",path:"images/cloth2.avif"},
  {id:5,name:"ML Book",price:800,category:"Books",path:"images/mlbook.jpg"},
  {id:6,name:"Novel Book",price:300,category:"Books",path:"images/novelbook.jpg"},
  {id:7,name:"Car Cover",price:1400,category:"Automobiles",path:"images/carcover.webp"},
  {id:8,name:"Helmet",price:900,category:"Automobiles",path:"images/helmet.webp"}
];


let cart = [];

function displayProducts(productsList)
{

  let products_element = document.getElementById("products");
  products_element.innerHTML = "";
  productsList.map((product)=>{

    let productHTML =
    "<div class='col-md-3'>" +
    "<div class='card m-2 p-2 text-center'>" +
    "<img src='" + product.path + "' style='height:200px;'>" +
    "<h5>" + product.name + "</h5>" +
    "<p>Price : Rs " + product.price + "</p>" +
    "<button class='btn btn-success' onclick='addToCart(" + product.id + ")'>Add To Cart</button>" +
    "</div></div>";
    products_element.innerHTML += productHTML;

  });

}

displayProducts(products);

function filterProducts(category)
{

  if(category === "all")
  {
    displayProducts(products);
  }
  else
  {
   let filteredprod = products.filter(
      (product)=> product.category === category
    );

    displayProducts(filteredprod);
  }

}


function addToCart(id)
{
  let productExists = false;
  cart.map((product)=>{
   if(product.id === id)
    {
      product.quantity = product.quantity + 1;
      productExists = true;
    }

  });

  if(!productExists)
  {
    let selected_product = null;
    products.map((product)=>{
      if(product.id === id)
      {
        selected_product = product;
      }
    });

    selected_product.quantity = 1;
    cart.push(selected_product);
  }

  updateCartDisplay();

}


function increaseQuantity(index)
{
  cart[index].quantity++;
  updateCartDisplay();

}


function decreaseQuantity(index)
{

  if(cart[index].quantity > 1)
  {
    cart[index].quantity--;
  }
  else
  {
    cart.splice(index,1);
  }

  updateCartDisplay();

}
 function removeFromCart(index)
{
  cart.splice(index,1);
  updateCartDisplay();
}

function updateCartDisplay()
{

  let total = 0;

  let cartHTML = "";

  cart.map((item,index)=>{
    let itemTotal = item.price * item.quantity;
    total = total + itemTotal;
    cartHTML = cartHTML +
    "<li>" +
    item.name +
    " | Price : Rs " + item.price +
    " <button class='btn btn-secondary btn-sm' onclick='decreaseQuantity(" + index + ")'> - </button> " +
    " Qty : " + item.quantity +
    " <button class='btn btn-secondary btn-sm' onclick='increaseQuantity(" + index + ")'> + </button> " +
    "<button class='btn btn-danger' onclick='removeFromCart(" + index + ")'>Remove</button>"
    " | Total : Rs " + itemTotal +
    "</li>";

  });

  document.getElementById("cartItems").innerHTML = cartHTML;

  document.getElementById("total").innerHTML = "Total : Rs " + total;

}