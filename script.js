// Função para alternar visibilidade de ambas as senhas no cadastro
document.getElementById("toggleSenhas").addEventListener("click", function() {
    const senhaInput = document.getElementById("senha");
    const confirmarSenhaInput = document.getElementById("confirmarSenha");
    
    if (senhaInput.type === "password") {
        senhaInput.type = "text";
        confirmarSenhaInput.type = "text";
        this.textContent = "Ocultar senhas";
    } else {
        senhaInput.type = "password";
        confirmarSenhaInput.type = "password";
        this.textContent = "Mostrar senhas";
    }
});

// Adiciona um evento de escuta para quando o formulário de cadastro for enviado
document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    // Impede o envio padrão do formulário
    event.preventDefault();

    // Obtém os valores dos campos
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const confirmarSenha = document.getElementById("confirmarSenha").value.trim();

    // Limpa mensagens de erro e sucesso
    document.getElementById("erroNome").textContent = "";
    document.getElementById("erroEmail").textContent = "";
    document.getElementById("erroSenha").textContent = "";
    document.getElementById("erroConfirmarSenha").textContent = "";
    document.getElementById("mensagemSucesso").textContent = "";

    let hasError = false;

    // Validação do nome
    if (nome === "") {
        document.getElementById("erroNome").textContent = "Nome é obrigatório!";
        hasError = true;
    }

    // Validação do e-mail
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("erroEmail").textContent = "E-mail inválido!";
        hasError = true;
    }

    // Validação da senha
    if (senha.length < 8) {
        document.getElementById("erroSenha").textContent = "A senha deve ter no mínimo 8 caracteres!";
        hasError = true;
    }

    // Validação da confirmação de senha
    if (confirmarSenha === "") {
        document.getElementById("erroConfirmarSenha").textContent = "A confirmação de senha é obrigatória!";
        hasError = true;
    } else if (senha !== confirmarSenha) {
        document.getElementById("erroConfirmarSenha").textContent = "As senhas não coincidem.";
        hasError = true;
    }

    if (!hasError) {
        // Armazena no localStorage
        let usuario = { nome, email, senha };
        localStorage.setItem("usuarioCadastrado", JSON.stringify(usuario));

        document.getElementById("mensagemSucesso").textContent = "Cadastro realizado com sucesso!";
        this.reset();
        
        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);
    }
});
