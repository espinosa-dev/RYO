const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");

let pendingEmployee = null;
loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button=loginForm.querySelector('[type="submit"]'); button.disabled=true;
    try {
        const data=JSON.parse(localStorage.getItem("ryo-demo-v2") || "null");
        if(pendingEmployee) {
            const person=data?.employees.find(p=>p.id===pendingEmployee);
            const password=passwordInput.value;
            if(!person || password.length<8 || password!==document.getElementById("confirmPassword").value) {loginError.textContent="Escribe una contraseña de al menos 8 caracteres y confirma que coinciden.";return;}
            if(await RyoCredentials.verify(password,person.credential)) {loginError.textContent="Elige una contraseña distinta de la inicial.";return;}
            person.credential=await RyoCredentials.create(password); person.mustChangePassword=false;
            localStorage.setItem("ryo-demo-v2",JSON.stringify(data)); enter(person.id); return;
        }
        const username=usernameInput.value.trim().toLowerCase();
        const person=data?.employees.find(p=>p.username?.toLowerCase()===username);
        if(person?.credential && await RyoCredentials.verify(passwordInput.value,person.credential)) {
            if(person.mustChangePassword) {
                pendingEmployee=person.id; usernameInput.readOnly=true; passwordInput.value=""; passwordInput.minLength=8; passwordInput.autocomplete="new-password";
                document.querySelector(".login-card h2").textContent="Elige tu contraseña";
                document.querySelector(".login-subtitle").textContent="Sustituye la contraseña inicial para completar tu primer acceso.";
                const label=document.createElement("label"); label.className="login-field"; label.innerHTML='Confirma tu contraseña<div class="login-input"><input id="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></div>';
                button.before(label); loginError.textContent=""; passwordInput.focus(); return;
            }
            enter(person.id);
        } else if(username==="alvaro" && passwordInput.value==="1234" && !data?.employees.find(p=>p.id==="emp-alvaro")?.credential) enter("emp-alvaro");
        else loginError.textContent="Usuario o contraseña incorrectos.";
    } catch { loginError.textContent="No se pudo completar el acceso. Comprueba el almacenamiento del navegador."; }
    finally {button.disabled=false;}
});
function enter(id) { sessionStorage.setItem("ryo-employee-id",id); sessionStorage.removeItem("ryo-chat"); sessionStorage.setItem("ryo-demo-user",id); window.location.href="./pages/home.html"; }

document.getElementById("showPassword").addEventListener("click", event => {
	const isHidden = passwordInput.type === "password";
	passwordInput.type = isHidden ? "text" : "password";
	event.currentTarget.setAttribute("aria-label", isHidden ? "Ocultar contraseña" : "Mostrar contraseña");
	event.currentTarget.textContent = isHidden ? "Ocultar" : "Mostrar";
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
