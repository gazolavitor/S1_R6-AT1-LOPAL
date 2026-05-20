let numeros = [];

for (let i = 0; i < 5; i++) {
    
    let numero;

    while(true){
        numero = Number(prompt("Digite algum número[" + (i + 1) + "]:"));

        if (isNaN(numero)) {
            alert("Você não digitou um número!");            
        }else{
            break;
        }
    }


    numeros[i] = {
        numeroDigitado: numero,
    }
}

let mensagem = "=== NÚMEROS DIGITADOS ===\n\n";

for (let i = 0; i < numeros.length; i++) {
    mensagem += "Número Digitado: " + numeros[i].numeroDigitado + "\n";
    mensagem += "--------------------\n";
    
}

alert(mensagem);