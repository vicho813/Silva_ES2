function validarFormulario1() {

    var texto1 = document.getElementById("txt1").value;
    var texto2 = document.getElementById("txt2").value;
    var check1 = document.getElementById("chk1").checked; 
    var check2 = document.getElementById("chk2").checked; 
    var seleccion = document.getElementById("selOpcion").value;
    if (texto1 === "" || texto2 === "" || check1 === false || check2 === false || seleccion === "") {
        alert("Error: Por favor, llena todos los campos y marca los cuadritos.");
    } else {
        document.getElementById("mensajeModal").innerText = "¡Perfecto! Has completado todo el formulario 1.";
        document.getElementById("miModalPersonalizado").style.display = "block";
    }
}
function cerrarModal() {
    document.getElementById("miModalPersonalizado").style.display = "none";
}
function verificarFechas() {
    var fechaInicioTexto = document.getElementById("fechaInicio").value;
    var fechaCierreTexto = document.getElementById("fechaCierre").value;
    if (fechaInicioTexto === "" || fechaCierreTexto === "") {
        alert("Debes ingresar ambas fechas para poder comparar.");
        return;
    }
    var fechaInicio = new Date(fechaInicioTexto);
    var fechaCierre = new Date(fechaCierreTexto);
    if (fechaInicio > fechaCierre) {
        alert("Error: La fecha de inicio no puede ser mayor que la fecha de cierre.");
    } else {
        alert("Éxito: Las fechas son correctas.Inicio: " + fechaInicioTexto + "Cierre: " + fechaCierreTexto);
    }
}
function cambiarEstilosCSS() {
    var caja = document.getElementById("miCaja");
    caja.style.backgroundColor = "green";        
    caja.style.width = "250px";                  
    caja.style.height = "100px";                 
    caja.style.lineHeight = "100px";             
    caja.style.borderRadius = "15px";            
    caja.innerText = "¡CSS Cambiado!";           
}