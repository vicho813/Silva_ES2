
function testing(){
    
    var colores = document.getElementsByName("color")
    let caja = document.getElementById("cajita").value
    let nro = 10 + parseFloat(caja)
    
    document.getElementById("salida").value = nro
    //window.alert('Funciona'+typeof(colores))
    for (let i = 0; i < colores.length; i++) {
        window.alert("Hola "+colores[i].value)
    }
    for (let i = 0; i < colores.length; i++) {
        if (colores[i].checked){
            window.alert("Adiós "+colores[i].value)
        }           
    }
}

function cargarNumeros() {

    // Arreglo con los 10 primeros números pares
    const numerosPares = [2,41,16,8,10,112,14,1,13,20];

    // Obtener el select
    const select = document.getElementById("miSelect");

    // Recorrer arreglo
    numerosPares.forEach(function(numero){

        // Crear option
        const option = document.createElement("option");

        // Asignar valor y texto
        option.value = numero;
        option.textContent = numero;

        // Agregar option al select
        select.appendChild(option);
    });
}