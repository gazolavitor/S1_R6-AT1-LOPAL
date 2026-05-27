let produtos = [];
let soma = 0;
let produtoMaisCaro;
let produtoMaisBarato;
let nomeProduto;
let precoProduto;

for (let i = 0; i < 5; i++) {
  let nome;

  while (true) {
    nome = prompt("Digite o nome do produto[" + (i + 1) + "]:");

    //trim remove espaços daa variável
    if (nome.trim() == "") {
      alert("Nome inválido!");
    } else {
      break; // Vai "brecar" o looping
    }
  }

  let preco;

  while (true) {
    preco = Number(prompt("Digite o preço do produto[" + (i + 1) + "]:"));

    if (isNaN(preco) || preco < 0) {
      alert("Você não digitou um número!");
    } else {
      soma += preco;
      break;
    }
  }

  produtos[i] = {
    nomeProduto: nome,
    precoProduto: preco,
  };
}

produtoMaisCaro = produtos[0];
produtoMaisBarato = produtos[0];

for (let i = 1; i < produtos.length; i++) {
  if (produtos[i].precoProduto > produtoMaisCaro.precoProduto) {
    produtoMaisCaro = produtos[i];
  }

  if (produtos[i].precoProduto < produtoMaisBarato.precoProduto) {
    produtoMaisBarato = produtos[i];
  }
}

let mensagem = "---LISTA DE PRODUTOS---:\n";
mensagem += "------------------------\n\n";
for (let i = 0; i < produtos.length; i++) {
  mensagem +=
    produtos[i].nomeProduto + " - R$" + produtos[i].precoProduto + "\n";
}

mensagem +=
  "\nPRODUTO MAIS CARO: " +
  produtoMaisCaro.nomeProduto +
  " - R$" +
  produtoMaisCaro.precoProduto;

mensagem +=
  "\nPRODUTO MAIS BARATO: " +
  produtoMaisBarato.nomeProduto +
  " - R$" +
  produtoMaisBarato.precoProduto;

alert(mensagem);
