if (!sessionStorage.getItem("edadVerificada")) {
    let edad = prompt("Por favor, ingresa tu edad para acceder al sitio web de los Boston Celtics:");
            if (edad < 18) {
                alert("Lo sentimos, debes ser mayor de edad para acceder a este sitio web.");
                window.location.href = "https://www.google.com";
            } else {
                alert("¡Bienvenido al sitio web de los Boston Celtics!");
                sessionStorage.setItem("edadVerificada", true);
            }
        }
        