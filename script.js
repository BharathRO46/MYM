// OPEN REGISTRATION FORM
function openForm(){
document.getElementById("registrationForm").style.display = "flex";
}

// CLOSE REGISTRATION FORM
function closeForm(){
document.getElementById("registrationForm").style.display = "none";
}

// FORM SUBMIT
function submitForm(e){
e.preventDefault();

alert("Registration Submitted Successfully 👍");

closeForm();
}

// SHOW PAYMENT DETAILS
function showPaymentDetails(){

let method = document.getElementById("paymentMethod").value;

document.getElementById("upiDetails").style.display = "none";
document.getElementById("bankDetails").style.display = "none";

if(method === "upi"){
document.getElementById("upiDetails").style.display = "block";
}

if(method === "bank"){
document.getElementById("bankDetails").style.display = "block";
}

}

// WHATSAPP BUTTON
function joinWhatsApp(){
window.open("https://wa.me/919999168695","_blank");
}
