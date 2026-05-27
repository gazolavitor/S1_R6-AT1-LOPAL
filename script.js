let produtos = [];
let soma = 0;

for (let i = 0; i < 5; i++) {
    let nome;

    while(true){
        nome = prompt("Digite o nome do produto["+ (i + 1) + "]:");

        //trim remove espaços daa variável
        if (nome.trim() == "") {
            alert("Nome inválido!");
        }else{
            break; // Vai "brecar" o looping
        }
    }

    let preco;

    while(true){
        preco = Number(prompt("Digite o preço do produto[" + (i + 1) + "]:"));

        if (isNaN(preco) || preco < 0){
            alert("Você não digitou um número!");            
        }else{
          soma += preco;
            break;
        }
    }


    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco
    }
}
// \n quebra a linha no alert!
let mensagem = "=== PRODUTOS ===\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos[i].nomeProduto + "\n";
    mensagem += "Preço: R$ " + produtos[i].precoProduto.toFixed(2) + "\n";
    mensagem += "--------------------\n";
    
}

mensagem += "\nTotal: R$ " + soma.toFixed(2);

alert(mensagem);