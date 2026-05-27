let produtosAlimenticios = [];
let soma = 0;

alert("INSIRA OS PRODUTOS ALIMENTÍCIOS ABAIXO");

for (let i = 0; i < 5; i++) {
  let produtoInserido;

  while (true) {
    produtoInserido = prompt(i + 1 + "º Produto:");

    if (produtoInserido.trim() == "") {
      alert("Você não escreveu nada aí amigo!");
    } else {
      break;
    }
  }

  let precoProduto;

  while (true) {
    precoProduto = Number(
      prompt("Informe o valor do " + (i + 1) + "º Produto:"),
    );

    if (isNaN(precoProduto)) {
      alert("Você não inseriu nenhum valor!");
    } else {
      soma = soma + precoProduto;
      break;
    }
  }

  produtosAlimenticios[i] = {
    produtosInseridos: produtoInserido,
    preco: precoProduto,
  };
}

let mensagem = "--- PRODUTOS ALIMENTÍCIOS ---- \n\n";

for (let i = 0; i < produtosAlimenticios.length; i++) {
  mensagem +=
    i + 1 + "º Produto: " + produtosAlimenticios[i].produtosInseridos + "\n";
  mensagem += "Preço: R$ " + produtosAlimenticios[i].preco.toFixed(2) + "\n";
  mensagem += "---------------------------\n";
}
mensagem += "Valor Total: R$ " + soma.toFixed(2);
alert(mensagem);
