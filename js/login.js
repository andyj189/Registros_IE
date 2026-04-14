function login() {

    // 🔐 CREDENCIALES (puedes cambiarlas)
    const userCorrecto = "admin";
    const passCorrecto = "12345";


    // 📥 Datos ingresados
    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    // ✅ Validación
    if (usuario === userCorrecto && password === passCorrecto) {
        // Redirige si es correcto
        console.log("Login correcto")
        window.location.href = "panel.html";
    } else {
        document.getElementById("mensaje").textContent = "Usuario o contraseña incorrectos";
    }
}