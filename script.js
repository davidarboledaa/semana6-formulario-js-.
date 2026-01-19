const formulario = document.getElementById('formulario');
const btnEnviar = document.getElementById('btnEnviar');

// Guardamos todos los inputs en una lista
const inputs = document.querySelectorAll('#formulario input');

// Reglas de validación (Expresiones Regulares)
const reglas = {
    correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    password: /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/ // Al menos 1 número y 1 carácter especial
};

// Objeto para saber si cada campo es válido
const campos = {
    nombre: false, correo: false, password: false, confirmar: false, edad: false
};

const validarFormulario = (e) => {
    switch (e.target.id) {
        case "nombre":
            validarCampo(e.target.value.length >= 3, e.target, 'nombre');
        break;
        case "correo":
            validarCampo(reglas.correo.test(e.target.value), e.target, 'correo');
        break;
        case "password":
            validarCampo(reglas.password.test(e.target.value), e.target, 'password');
            validarPass2(); // Validamos el segundo si el primero cambia
        break;
        case "confirmar":
            validarPass2();
        break;
        case "edad":
            validarCampo(e.target.value >= 18 && e.target.value !== "", e.target, 'edad');
        break;
    }
    activarBoton();
};

const validarCampo = (condicion, input, campo) => {
    if(condicion) {
        document.getElementById(`grupo__${campo}`).classList.remove('campo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.add('campo-correcto');
        campos[campo] = true;
    } else {
        document.getElementById(`grupo__${campo}`).classList.add('campo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.remove('campo-correcto');
        campos[campo] = false;
    }
};

const validarPass2 = () => {
    const pass1 = document.getElementById('password');
    const pass2 = document.getElementById('confirmar');
    validarCampo(pass1.value === pass2.value && pass2.value !== "", pass2, 'confirmar');
};

const activarBoton = () => {
    if(campos.nombre && campos.correo && campos.password && campos.confirmar && campos.edad) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
};

// Escuchamos cuando el usuario escribe o hace clic fuera
inputs.forEach((input) => {
    input.addEventListener('keyup', validarFormulario);
    input.addEventListener('blur', validarFormulario);
});

// Mensaje final
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("¡Formulario enviado con éxito!");
    formulario.reset();
    // Limpiamos los colores verdes
    document.querySelectorAll('.campo-correcto').forEach((icono) => {
        icono.classList.remove('campo-correcto');
    });
    btnEnviar.disabled = true;
});