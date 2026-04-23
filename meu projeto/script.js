function gerarSaudacao() {
    // Pegar o valor do input
    let nome = document.getElementById("nome").value;

    // Validar entrada
    if (nome === "") {
        document.getElementById("resultado").innerText = "Digite seu nome!";
        return;
    }

    // Criar mensagem dinâmica
    let mensagem = `Olá, ${nome}! Seja bem-vindo(a)! 😊`;

    // Mostrar na tela
    document.getElementById("resultado").innerText = mensagem;
}