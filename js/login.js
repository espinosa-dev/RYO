const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  if (usernameInput.value.trim().toLowerCase() === "alvaro" && passwordInput.value === "1234") {
    sessionStorage.setItem("ryo-demo-user", "Alvaro Ruiz");
    window.location.href = "./pages/home.html";
  } else {
    loginError.textContent = "Usuario o contraseña incorrectos. Prueba Alvaro / 1234.";
  }
});

document.getElementById("showPassword").addEventListener("click", event => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  event.currentTarget.setAttribute("aria-label", isHidden ? "Ocultar contraseña" : "Mostrar contraseña");
});

document.getElementById("fillDemo").addEventListener("click", () => {
  usernameInput.value = "Alvaro";
  passwordInput.value = "1234";
  loginError.textContent = "";
  loginForm.requestSubmit();
});

document.getElementById("forgotLink").addEventListener("click", event => {
  event.preventDefault();
  loginError.textContent = "La recuperación estará disponible al conectar el servicio de cuentas.";
});
