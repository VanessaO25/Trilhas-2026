
/* 1. ARRAY DE OBJETOS
   Começamos com três jogadores de exemplo. */

   let equipe = [
    { nome: "Fallen", funcao: "Atirador", pontuacao: 2500 },
    { nome: "Taco", funcao: "Suporte", pontuacao: 1800 },
    { nome: "Fer", funcao: "Iniciador", pontuacao: 2100 }
];


/* 2. CADASTRAR JOGADOR */

function cadastrarJogador(evento) {
    evento.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let funcao = document.getElementById("funcao").value;
    let pontuacao = Number(document.getElementById("pontuacao").value);

    // Validar os dados
    if (nome === "" || funcao === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (equipe.some(jogador =>
        jogador.nome.toLowerCase() === nome.toLowerCase()
    )) {
        alert("Já existe um jogador com esse nome!");
        return;
    }

    if (
        document.getElementById("pontuacao").value === "" ||
        !Number.isInteger(pontuacao) ||
        pontuacao < 0
    ) {
        alert("Digite uma pontuação inteira igual ou maior que zero!");
        return;
    }

    // Criar um objeto com os dados do jogador
    let novoJogador = {
        nome: nome,
        funcao: funcao,
        pontuacao: pontuacao
    };

    // Adicionar o objeto ao array
    equipe.push(novoJogador);

    alert("Jogador cadastrado com sucesso!");

    document.getElementById("formCadastro").reset();

    atualizarTela();
}


/* 3. BUSCA LINEAR
   Percorre o array jogador por jogador. */

function buscarJogador(nomeDesejado) {
    let nomePesquisa = nomeDesejado.trim().toLowerCase();

    for (let i = 0; i < equipe.length; i++) {
        let jogadorAtual = equipe[i];

        if (jogadorAtual.nome.toLowerCase() === nomePesquisa) {
            return jogadorAtual;
        }
    }

    // Se o loop terminar sem encontrar o jogador
    return null;
}


/* Exibir o resultado da busca na página */

function pesquisarJogador(evento) {
    evento.preventDefault();

    let nome = document.getElementById("nomeBusca").value.trim();
    let resultado = document.getElementById("resultadoBusca");

    let jogadorEncontrado = buscarJogador(nome);

    resultado.className = "resultado";

    if (jogadorEncontrado !== null) {
        resultado.textContent =
            "JOGADOR ENCONTRADO! Nome: " +
            jogadorEncontrado.nome +
            " | Função: " +
            jogadorEncontrado.funcao +
            " | Pontos: " +
            jogadorEncontrado.pontuacao;

        resultado.classList.add("sucesso");
    } else {
        resultado.textContent =
            "O jogador " + nome + " não faz parte da nossa equipe.";

        resultado.classList.add("erro");
    }
}


/* 4. ATUALIZAR PONTUAÇÃO
   Percorre o array e soma os pontos ao jogador encontrado. */

function atualizarPontuacao(evento) {
    evento.preventDefault();

    let nome = document.getElementById("nomeAtualizar").value.trim();
    let campoPontos = document.getElementById("pontosNovos");
    let pontosNovos = Number(campoPontos.value);

    let resultado = document.getElementById("resultadoAtualizacao");

    resultado.className = "resultado";

    // Validar os pontos antes de atualizar
    if (
        campoPontos.value === "" ||
        !Number.isInteger(pontosNovos) ||
        pontosNovos <= 0
    ) {
        resultado.textContent =
            "Digite uma quantidade de pontos inteira maior que zero.";

        resultado.classList.add("erro");
        return;
    }

    let encontrou = false;

    // Busca linear: verificar cada jogador da equipe
    for (let i = 0; i < equipe.length; i++) {
        let jogadorAtual = equipe[i];

        if (jogadorAtual.nome.toLowerCase() === nome.toLowerCase()) {

            // Somar os novos pontos à pontuação atual
            jogadorAtual.pontuacao += pontosNovos;

            resultado.textContent =
                "SUCESSO! A pontuação de " +
                jogadorAtual.nome +
                " subiu para " +
                jogadorAtual.pontuacao +
                " pontos!";

            resultado.classList.add("sucesso");

            encontrou = true;

            // O jogador já foi encontrado: parar o loop
            break;
        }
    }

    if (encontrou === false) {
        resultado.textContent =
            "ERRO! O jogador " + nome + " não foi encontrado.";

        resultado.classList.add("erro");
    } else {
        document.getElementById("formAtualizacao").reset();
        atualizarTela();
    }
}


/* 5. CALCULAR A MÉDIA DA EQUIPE */

function calcularMedia() {
    if (equipe.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let i = 0; i < equipe.length; i++) {
        soma += equipe[i].pontuacao;
    }

    return Math.round(soma / equipe.length);
}


/* 6. EXIBIR A LISTA DE JOGADORES */

function listarJogadores() {
    let lista = document.getElementById("listaJogadores");

    // Limpar a lista antes de desenhá-la novamente
    lista.replaceChildren();

    if (equipe.length === 0) {
        let mensagem = document.createElement("p");

        mensagem.className = "lista-vazia";
        mensagem.textContent = "Nenhum jogador cadastrado ainda.";

        lista.appendChild(mensagem);
        return;
    }

    for (let i = 0; i < equipe.length; i++) {
        let jogadorAtual = equipe[i];

        let cartao = document.createElement("article");
        cartao.className = "jogador";

        let nome = document.createElement("h3");
        nome.textContent = "🎮 " + jogadorAtual.nome;

        let funcao = document.createElement("p");
        funcao.textContent = "Função: " + jogadorAtual.funcao;

        let pontos = document.createElement("p");
        pontos.className = "pontos";
        pontos.textContent = "🏆 " + jogadorAtual.pontuacao + " pontos";

        cartao.append(nome, funcao, pontos);
        lista.appendChild(cartao);
    }
}


/* 7. ATUALIZAR OS NÚMEROS DO PAINEL */

function atualizarEstatisticas() {
    document.getElementById("totalJogadores").textContent = equipe.length;

    document.getElementById("mediaPontos").textContent =
        calcularMedia().toLocaleString("pt-BR");
}


/* Atualizar lista e estatísticas */

function atualizarTela() {
    listarJogadores();
    atualizarEstatisticas();
}


/* 8. CONECTAR AS FUNÇÕES AOS FORMULÁRIOS */

document.getElementById("formCadastro")
    .addEventListener("submit", cadastrarJogador);

document.getElementById("formBusca")
    .addEventListener("submit", pesquisarJogador);

document.getElementById("formAtualizacao")
    .addEventListener("submit", atualizarPontuacao);

document.getElementById("botaoListar")
    .addEventListener("click", listarJogadores);


/* 9. EXIBIR OS DADOS INICIAIS QUANDO A PÁGINA ABRIR */

atualizarTela();
