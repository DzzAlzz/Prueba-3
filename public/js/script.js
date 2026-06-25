const formulario = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const mensaje = document.getElementById("mensaje");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorTelefono = document.getElementById("errorTelefono");
const errorMensaje = document.getElementById("errorMensaje");

const resultado = document.getElementById("resultado");
const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");

function marcarCampo(campo, error, correcto, textoError) {
    if (correcto) {
        campo.classList.add("valido");
        campo.classList.remove("invalido");
        error.textContent = "";
        return true;
    } else {
        campo.classList.add("invalido");
        campo.classList.remove("valido");
        error.textContent = textoError;
        return false;
    }
}
function validarNombre() {
    return marcarCampo(
        nombre,
        errorNombre,
        nombre.value.trim().length >= 3,
        "El nombre debe tener al menos 3 caracteres"
    );
}
function validarCorreo() {
    const texto = correo.value.trim();

    return marcarCampo(
        correo,
        errorCorreo,
        texto.includes("@") && (texto.endsWith(".com") || texto.endsWith(".cl")),
        "El correo debe tener @ y terminar en .com o .cl"
    );
}
function validarTelefono() {

    const texto = telefono.value.trim();
    let soloNumeros = true;

    for(let i = 0; i < texto.length; i++){

        if(texto[i] < '0' || texto[i] > '9'){
            soloNumeros = false;
        }

    }
    return marcarCampo(
        telefono,
        errorTelefono,
        texto.length >= 8 && soloNumeros,
        "El teléfono debe tener mínimo 8 números"
    );
}
function validarMensaje() {
    return marcarCampo(
        mensaje,
        errorMensaje,
        mensaje.value.trim().length >= 10,
        "El mensaje debe tener al menos 10 caracteres"
    );
}
function validarTodo() {
    const okNombre = validarNombre();
    const okCorreo = validarCorreo();
    const okTelefono = validarTelefono();
    const okMensaje = validarMensaje();

    return okNombre && okCorreo && okTelefono && okMensaje;
}
nombre.addEventListener("input", validarNombre);
correo.addEventListener("input", validarCorreo);
telefono.addEventListener("input", validarTelefono);
mensaje.addEventListener("input", validarMensaje);

btnLimpiar.addEventListener("click", function () {
    formulario.reset();

    nombre.className = "";
    correo.className = "";
    telefono.className = "";
    mensaje.className = "";

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorTelefono.textContent = "";
    errorMensaje.textContent = "";
    resultado.textContent = "";
});
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validarTodo()) {
        resultado.textContent = "El formulario se ha validado correctamente";
        resultado.className = "ok";
    } else {
        resultado.textContent = "Se debe corregir los campos que estan marcados";
        resultado.className = "error"
    }
});