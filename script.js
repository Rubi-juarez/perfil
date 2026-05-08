function iniciarSesion() {

    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    const correoCorrecto = " tkt.rjuarez2025@gmail.coom";
    const passwordCorrecta = "1520";

    const mensaje = document.getElementById("mensaje");

    if (correo === correoCorrecto && password === passwordCorrecta) {
        mensaje.style.color = "green";
        mensaje.textContent = "Acceso permitido, Bienvenido";
    } else {
        mensaje.style.color = "red";
        mensaje.textContent = "Credenciales incorrectas, inténtelo de nuevo";
    }
}