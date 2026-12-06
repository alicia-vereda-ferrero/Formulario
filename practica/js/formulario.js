function mostrarError(idError, texto) {
    let error = document.getElementById(idError);
    error.innerHTML = texto;
    error.style.visibility = "visible";
}

function quitarError(idError) {
    let error = document.getElementById(idError);
    error.innerHTML = "";
    error.style.visibility = "hidden";
}

function validacion(event) {
    let nombre = document.getElementById("nombre");
    let apellidos = document.getElementById("apellidos");
    let email = document.getElementById("email");
    let telefono = document.getElementById("telefono");
    let direccion = document.getElementById("direccion");
    let privacidad = document.getElementById("privacidad");
    let radios = document.getElementsByName("contacto");

    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let campos = [nombre, apellidos, email, telefono, direccion];
    for (let i = 0; i < campos.length; i++) {
        campos[i].classList.remove("campo-error");
    }
    quitarError("errorNombre");
    quitarError("errorApellidos");
    quitarError("errorEmail");
    quitarError("errorTelefono");
    quitarError("errorDireccion");
    quitarError("errorContacto");
    quitarError("errorPrivacidad");

    let radioMarcado = false;
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            radioMarcado = true;
        }
    }

    if (nombre.value === "") {
        mostrarError("errorNombre", "Escribe tu nombre");
        nombre.classList.add("campo-error");
        nombre.focus();
        event.preventDefault();
    }
    else if (apellidos.value === "") {
        mostrarError("errorApellidos", "Escribe tus apellidos");
        apellidos.classList.add("campo-error");
        apellidos.focus();
        event.preventDefault();
    }
    else if (email.value === "") {
        mostrarError("errorEmail", "Escribe tu email");
        email.classList.add("campo-error");
        email.focus();
        event.preventDefault();
    }
    else if (!regex.test(email.value)) {
        mostrarError("errorEmail", "El email no es correcto");
        email.classList.add("campo-error");
        email.focus();
        event.preventDefault();
    }
    else if (telefono.value === "") {
        mostrarError("errorTelefono", "Escribe tu teléfono");
        telefono.classList.add("campo-error");
        telefono.focus();
        event.preventDefault();
    }
    else if (isNaN(telefono.value) || telefono.value.length != 9) {
        mostrarError("errorTelefono", "El teléfono tiene que tener 9 números");
        telefono.classList.add("campo-error");
        telefono.focus();
        event.preventDefault();
    }
    else if (direccion.value === "") {
        mostrarError("errorDireccion", "Escribe tu dirección");
        direccion.classList.add("campo-error");
        direccion.focus();
        event.preventDefault();
    }
    else if (!radioMarcado) {
        mostrarError("errorContacto", "Elige una opción");
        document.getElementById("contactoEmail").focus();
        event.preventDefault();
    }
    else if (!privacidad.checked) {
        mostrarError("errorPrivacidad", "Tienes que aceptar la política de privacidad");
        privacidad.focus();
        event.preventDefault();
    }
}

function inicio() {
    document.getElementById("miFormulario").addEventListener("submit", validacion);
}

document.addEventListener("DOMContentLoaded", inicio);
