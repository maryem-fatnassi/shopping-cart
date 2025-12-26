// change heart color
const likeIcon = document.getElementsByClassName("like");
function changeColor() {
  for (let i = 0; i <= likeIcon.length - 1; i++) {
    likeIcon[i].firstChild.addEventListener("click", () => {
      likeIcon[i].firstChild.classList.toggle("changeColor");
    });
  }
}
changeColor();

// Increment - Decrement

// function handleProductsData() {
//   for (let i = 0; i < plusBtn.length; i++) {
//     let newPrice = null;
//     let counter = 1;

//     plusBtn[i].addEventListener("click", () => {
//       inputs[i].value = ++counter;
//       newPrice = Number(price[i].dataset.price) * counter;
//     });
//     minusBtn[i].addEventListener("click", () => {
//       if (counter === 1) return;
//       newPrice -= Number(price[i].dataset.price);
//       price[i].textContent = newPrice;
//       inputs[i].value = --counter;
//     });
//   }
// }
// handleProductsData();
const plusBtn = Array.from(document.getElementsByClassName("plus-btn"));
const price = Array.from(document.getElementsByClassName("price"));
const inputs = document.querySelectorAll(".Quant");
const finalPrice = document.getElementById("finalPrice");
var minus = document.getElementsByClassName("minus-btn");
var deleteBtn = document.getElementsByClassName('delete');
var items = document.getElementsByClassName("Item");


for (let i = 0; i < minus.length; i++) {
  minus[i].addEventListener("click", function () {
    minus[i].nextElementSibling.value--;
    smallprice()
    total();
  });
}
var plus = document.getElementsByClassName("plus-btn");
for (let i = 0; i < plus.length; i++) {
  plus[i].addEventListener("click", function () {
    plus[i].previousElementSibling.value++;
    smallprice()
    total();
  });
}

function smallprice(){
       let p=[1379,176,249];
     for(let i=0; i<items.length;i++){
       let quant=items[i].querySelector(".Quant").value;
       items[i].querySelector(".price").innerText=quant*p[i];

     }
}


function total() {
  let s = 0;
  for (let i = 0; i < items.length; i++) {
    s =
      s +
      items[i].querySelector(".price").innerText *
        items[i].querySelector(".Quant").value;
  }
  return (finalPrice.value = s);
};

function deleteProduct(){
    for (let i = 0; i< deleteBtn.length; i++) {
        deleteBtn[i].addEventListener('click',(e)=>{
            e.target.closest('div').remove();
            finalPrice.value -= e.target.previousElementSibling.innerText;
                smallprice()
    total();
        })
    }
}
deleteProduct();