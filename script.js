let personagem = {nome: "", obra: "", tipo: "" };
while (true) {
    personagem.nome = prompt("Digite o nome do(a) personagem que deseja: ");
    if (personagem.nome.trim() == "") {
            alert("Nome inválido!");
        }else{
            break; // Vai "brecar" o looping
        }
    }
     while (true) {
    personagem.obra = prompt("Qual o nome da obra do seu personagem? (de um filme, série ou jogo)");
        if (personagem.obra.trim() == "") {
            alert("Nome da obra inválido!");
        }else{
            break; // Vai "brecar" o looping
        }
    }
  while (true) {
    personagem.tipo = prompt("Seu personagem é de que tipo de obra?(filme, série ou jogo?)")
    if (personagem.tipo.trim() == "") {
            alert("Nome do tipo da obra inválido!");
        }else{
            break; // Vai "brecar" o looping
        }
    }

alert(`Seu personagem se chama ${personagem.nome}, O nome da obra em que ele pertence se chama ${personagem.obra}, E o(a) ${personagem.obra} é do tipo de obra: ${personagem.tipo}!`)