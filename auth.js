// Clave para almacenar usuarios en localStorage
const USERS_KEY = "mathUsers";
const CURRENT_USER_KEY = "mathCurrentUser";

/**
 * Obtiene el arreglo de usuarios almacenados en localStorage
 */
function getUsers() {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) return [];
    try {
        return JSON.parse(data);
    } catch {
        return [];
    }
}

/**
 * Guarda el arreglo de usuarios en localStorage
 */
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Cambia entre vista de login y registro
 */
function showAuthView(view) {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");

    if (!loginForm || !registerForm) return; // por si se llama en otra página

    if (view === "login") {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
    } else {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        tabLogin.classList.remove("active");
        tabRegister.classList.add("active");
    }

    // Limpiar mensajes
    const errLogin = document.getElementById("login-error");
    const errReg = document.getElementById("register-error");
    const okReg = document.getElementById("register-success");
    if (errLogin) errLogin.textContent = "";
    if (errReg) errReg.textContent = "";
    if (okReg) okReg.textContent = "";
}

/**
 * Maneja el registro de un nuevo usuario
 */
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;

    const err = document.getElementById("register-error");
    const ok = document.getElementById("register-success");
    err.textContent = "";
    ok.textContent = "";

    if (!name || !email || !password) {
        err.textContent = "Por favor completa todos los campos.";
        return;
    }

    let users = getUsers();
    const exists = users.some(u => u.email === email);

    if (exists) {
        err.textContent = "Ya existe un usuario registrado con ese correo.";
        return;
    }

    users.push({ name, email, password });
    saveUsers(users);

    ok.textContent = "Registro exitoso. Ahora puedes iniciar sesión.";
    // limpiar campos
    document.getElementById("reg-password").value = "";
}

/**
 * Maneja el inicio de sesión
 */
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const err = document.getElementById("login-error");
    err.textContent = "";

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        err.textContent = "Usuario o contraseña incorrectos.";
        return;
    }

    // Guardar usuario actual
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    // Redirigir al dashboard del curso
    window.location.href = "curso.html"; // cambia el nombre al de tu página del curso
}

/**
 * Verifica si hay usuario logueado,
 * si no, redirige al login.
 */
function requireAuth() {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (!data) {
        window.location.href = "login.html";
        return;
    }
}

/**
 * Devuelve el usuario actual (o null si no hay)
 */
function getCurrentUser() {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (!data) return null;
    try {
        return JSON.parse(data);
    } catch {
        return null;
    }
}

/**
 * Cierra sesión
 */
function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = "login.html";
}