let output = document.querySelector(".output");


const firstName = document.getElementById("fname");

const lastName = document.getElementById("lname");

const emailInput = document.getElementById("email");

const phoneNumber = document.getElementById("phone");

const bdayInput = document.getElementById("bday");

const quantityInput = document.getElementById("quantity");

const paymentInput = document.getElementById("payment");

const subscribeInput = document.getElementById("subscribe");

const commentInput = document.getElementById("comment");

const resetButton = document.getElementById("reset");

const submitButton = document.getElementById("submit");


document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  const fname = firstName.value;
  console.log(fname);
  
  const lname = lastName.value;
  console.log(lname);
  
  const email = emailInput.value;
  console.log(email);
  
  const phone = phoneNumber.value;
  console.log(phone);
  
  const bday = bdayInput.value;
  console.log(bday);
  
  const quantity = quantityInput.value;
  console.log(quantity);
  
  const payment = paymentInput.value;
  console.log(payment);
  
  const subscribe = subscribeInput.value;
  console.log(subscribe);
  
  const comment = commentInput.value;
  console.log(comment);
  
  output.innerHTML = "Thanks for contacting us!"
  
});