function validarForm() {
  console.log("ValidarForm");
  const emailValido = "jp@demergasso.com";
  const pswValido = "jp123";


  const usrEmail = document.getElementById('id_mail').value;
  const usrPsw = document.getElementById('id_psw').value;


  let esValido = true;

//Condicionales
  if(usrEmail.length < 1) {
    mostrarError('empty_email', 'Debe ingresar un correo electrónico');
    esValido = false;
  } else {
    ocultarError('empty_email');
  }


  if(usrPsw.length < 1) {
    mostrarError('empty_psw', 'Debe ingresar una contraseña');
    esValido = false;
  } else {
    ocultarError('empty_psw');
  }


  if(emailValido !== usrEmail || pswValido !== usrPsw) {
    mostrarError('login_error', 'El correo electrónico o la contraseña son incorrectos');
    esValido = false;
  } else {
    ocultarError('login_error');
  }


  return esValido;


}


function mostrarError(fieldId, message) {
  const errorElement = document.getElementById(fieldId + '_error');
  errorElement.textContent = "❌ " + message;
  errorElement.style.display = 'block';
  errorElement.style.border = '1px solid red'
}


function ocultarError(fieldId) {
  const errorElement = document.getElementById(fieldId + '_error');
  errorElement.style.display = 'none';
}




//Listener
const btnIngresar = document.getElementById('btn_login');
btnIngresar.addEventListener('click', function(event) {
  event.preventDefault;
  console.log("Entramos en el listener");
  if(validarForm()) {
    window.location.href = "pages/bienvenida.html";
  }
});