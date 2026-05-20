let numeros = [];

for (let i = 0; i < 5; i++) {
    
    let numero;

    while(true){
        numero = Number(prompt("Digite um número qualquer[" + (i + 1) + "]:"));

        if (isNaN(numero)) {
            alert("Você não digitou um número!");            
        }else{
            break;
        }
    }


    numeros[i] = {
        numeroSelecionado: numero,
    }
}
// \n quebra linha no alert
let mensagem = "   NÚMEROS DIGITADOS   \n\n";

for (let i = 0; i < numeros.length; i++) {
    mensagem += "Número Selecionado: " + numeros[i].numeroSelecionado + "\n";
    mensagem += "--------------------\n";
    
}

alert(mensagem);