// Guia 1.3.2
// actividad 1
function suma(a, b) {
    var suma = a + b;
    return suma;
}

function resta(a, b) {
    var resta = a - b;
    return resta;
}

function division(a, b) {
    if (b != 0 && b > 0) {
        var division = a / b;
        return division;
    } else {
        return alert('Error: division por cero');
    }
}

function multiplicacion(a, b) {
    var multiplicacion = a * b;
    return multiplicacion;
}

function calcular() {
    var a = parseFloat(document.getElementById("a").value);
    var b = parseFloat(document.getElementById("b").value);

    var resultadoSuma = suma(a, b);
    var resultadoResta = resta(a, b);
    var resultadoDivision = division(a, b);
    var resultadoMultiplicacion = multiplicacion(a, b);

    // Mostrar los resultados
    document.getElementById("resultado").innerHTML = `
        <h5>Resultados:</h5>
        <ul>
            <li>Suma: ${resultadoSuma}</li>
            <li>Resta: ${resultadoResta}</li>
            <li>División: ${resultadoDivision}</li>
            <li>Multiplicación: ${resultadoMultiplicacion}</li>
        </ul>
    `;
}
// --------------------------------------------------------------------------------------------------------------------------
//actividad 2
function edad(edad){
    if(edad <= 0 || edad > 150){
        return alert('Ingrese edad valida');
    }else if (edad < 18){
        var mensaje_edad = 'Persona es menor de edad';
        return mensaje_edad;
    }else if (edad < 65){
        var mensaje_edad = 'persona es adulto';
        return mensaje_edad;
    }else if (edad < 85){
        var mensaje_edad = 'Persona es adulto mayor';
        return mensaje_edad;
    }else{
        var mensaje_edad = 'Persona es de años dorados';
        return mensaje_edad;
    };
    
};

function msg_edad(){
    var edadUsuario= parseFloat(document.getElementById('edad').value);

    document.getElementById('rango_etario').innerHTML = `
    <p>${edad(edadUsuario)}</p>
    `
};
// --------------------------------------------------------------------------------------------------------------------------
//actividad 3
function max_arreglo(n){
    a = 0
    n = n.length;
    for(1;n;1){
        a ++;
        if(a == n){
            return a;
        }else{
            continue
        };
    }

};

function show_max_arreglo(){
    var arreglo = document.getElementById("arreglo").value;
    var numeros = arreglo.split(",").map(function(item) {
        return parseFloat(item);
    });
    var resultado = max_arreglo(numeros);
    document.getElementById("resultado_arreglo").innerHTML = `
        <p>El valor máximo del arreglo es: ${resultado}</p>
    `;
}