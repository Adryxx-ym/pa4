// La validación de required, email y longitud mínima la realiza HTML5.
// Este formulario académico muestra el resultado local y no envía datos.
const formulario = document.getElementById("formularioContacto");
const nombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

nombre.addEventListener("input", function () {
    nombre.setCustomValidity(nombre.value.trim().length < 3
        ? "Escribe un nombre de al menos 3 caracteres."
        : "");
    resultado.textContent = "";
});

mensaje.addEventListener("input", function () {
    mensaje.setCustomValidity(mensaje.value.trim().length < 10
        ? "Escribe un mensaje de al menos 10 caracteres."
        : "");
    resultado.textContent = "";
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    resultado.textContent = "Datos validados correctamente. Esta demostración no envía ni guarda tu consulta.";
});

formulario.addEventListener("reset", function () {
    nombre.setCustomValidity("");
    mensaje.setCustomValidity("");
    resultado.textContent = "";
});
