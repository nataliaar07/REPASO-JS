document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let usuario = document.getElementById("usuario").value;
  let contrasena = document.getElementById("contrasena").value;
  let mensajeError = document.getElementById("mensajeError");


  let usuarioCorrecto = "andrade";
  let contrasenaCorrecta = "2008";

  if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
    window.location.href = "bienvenida.html";
  } else {
    mensajeError.textContent = "usuario o contraseña son incorrectos";
  }
});
