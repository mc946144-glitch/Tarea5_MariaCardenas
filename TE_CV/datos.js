// Inicializar EmailJS
emailjs.init("otuNoO2UKU2T0jvTv"); // ← reemplaza con tu Public Key

// Función para enviar el formulario de datos personales
function enviarDatos(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_clur31a",          // ← reemplaza con tu Service ID
        "template_b1f9i19",   // ← reemplaza con tu Template ID para datos
        "formDatos"
    )
    .then(() => {
        alert("Datos personales enviados correctamente.");
    })
    .catch((error) => {
        console.error("Error:", error);
        alert("Hubo un error al enviar los datos.");
    });
}