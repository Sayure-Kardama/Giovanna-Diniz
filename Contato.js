const dataForm document.
getElementById("contact-form");

dataForm.addEventListener("submit",
function(event) {

//impedir o envio padrão
event.preventDefault();

//obter os campos
const nallie document.
getElementById("email").value;

const name document.
getElementById("message").value;