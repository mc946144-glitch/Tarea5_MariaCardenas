// Inicializar EmailJS
emailjs.init("otuNoO2UKU2T0jvTv"); // ← reemplaza con tu Public Key

// Función para enviar la encuesta
function enviarEncuesta(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_clur31a",               // ← tu mismo Service ID
        "template_l67h94p",     // ← Template ID específico para encuesta
        "formEncuesta"
    )
    .then(() => {
        alert("Encuesta enviada correctamente. ¡Gracias!");
    })
    .catch((error) => {
        console.error("Error:", error);
        alert("Hubo un error al enviar la encuesta.");
    });
}