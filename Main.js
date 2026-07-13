/*
const items = document.querySelectorAll(".item");

items.forEach((item) => {
  console.log(item);
});

const ul = document.querySelector("ul");

ul.lastElementChild.remove();
ul.firstElementChild.textContent = "Hi";
const btn=document.querySelectorAll(".btn");
btn.style.background="red";
*/
/*
const btn =document.querySelectorAll(".btn");
btn.addEventListener("click",(e)=>{
    e.preventDefault();
    console.log(e.target.className)});
*/

const myForm = document.getElementById("my-form");
const btn = document.querySelector(".btn");

const fullname = document.getElementById("fullNam");
const lastname = document.getElementById("lastName");
const phone = document.getElementById("Phone");
const email = document.getElementById("email");

myForm.addEventListener("submit", function (e) {
  e.preventDefault();

  console.log(fullname.value);
  console.log(lastname.value);
  console.log(phone.value);
  console.log(email);
});

btn.addEventListener("click", function () {
  fullName.value = "Hello World";
});

