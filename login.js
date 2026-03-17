document.getElementById("loginForm").addEventListener("submit", function(event) {
    //Impede o envio do formulário sem estar preenchido
    event.preventDefault();

    //Recebe os valores digitados nos campos e remove os espaços em branco
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();

    //Seleciona os elementos que estão errados e mostra a mensagem
    let erroEmail = document.getElementById("erroEmail");
    let erroSenha = document.getElementById("erroSenha");
    let mensagemErro = document.getElementById("mensagemErro");
    let mensagemSucesso = document.getElementById("mensagemSucesso");

    //Limpa as mensagens de erro e de sucesso
    erroEmail.textContent = "";
    erroSenha.textContent = "";
    mensagemErro.textContent = "";
    mensagemSucesso.textContent = "";

    //Verifica os dados que foram gravados no localStorage e converte em
    //JSON
    let usuarioCadastrado = JSON.parse(localStorage.getItem("usuarioCadastrado"));

    //Verifica se existe usuário cadastrado, senão exibe mensagem de erro
    if (!usuarioCadastrado) {
        mensagemErro.textContent = "Nenhum usuário cadastrado!";
        return;
    }

    //Verifica se o e-mail digitado corresponde ao e-mail cadastrado
    if (email !== usuarioCadastrado.email) {
        erroEmail.textContent = "E-mail não cadastrado!"
        return;
    }

    //Verifica se a senha digitada é igual a senha que foi cadastrada
    if (senha !== usuarioCadastrado.senha) {
        erroSenha.textContent = "Senha incorreta!"
        return;
    }

    //Caso todos os dados estejam corretos, exibe a mensagem de sucesso
    // e redireciona para uma nova página
    mensagemSucesso.textContent = "Login efetuado com sucesso!";
    setTimeout(() => {
        window.location.href = "principal.html";
    }, 3000);

});

document.getElementById("toggleSenha").addEventListener("click", function() {
    let senhaInput = document.getElementById("senha");
    if (senhaInput.type === "password") {
        senhaInput.type = "text";
        this.textContent = "Ocultar";
    } else {
        senhaInput.type = "password";
        this.textContent = "Mostrar";
    }
});