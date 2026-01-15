document.addEventListener('DOMContentLoaded', () => {
    // ======= ELEMENTOS =========
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');
    const successMessage = document.getElementById('successMessage');
    const goToLogin = document.getElementById('goToLogin');
    
    const formLogin = document.getElementById('formLogin');
    const formCadastro = document.getElementById('formCadastro');
    
    const mensagemLogin = document.getElementById('mensagemLogin');
    const mensagemCadastro = document.getElementById('mensagemCadastro');

    const nomeInput = document.getElementById("nome");
    const emailInput = document.getElementById("email");
    const cpfInput = document.getElementById("cpf");
    const sexoInput = document.getElementById("sexo");
    const nascimentoInput = document.getElementById("dataNascimento");
    const telefoneInput = document.getElementById("telefone");
    const enderecoInput = document.getElementById("endereco");

    // ======= FUNÇÕES DE VALIDAÇÃO =========
    function apenasLetras(texto) { return /^[A-Za-zÀ-ÿ\s]+$/.test(texto); }
    function apenasNumeros(texto) { return /^[0-9]+$/.test(texto); }
    function emailValido(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

    function mostrarMensagem(div, texto, tipo) {
        div.textContent = texto;
        div.className = `mensagem ${tipo}`;
    }

    // ======= LOGIN =========
    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = document.getElementById("loginUser").value.trim();
        const pass = document.getElementById("loginPass").value.trim();

        if (!/^[a-zA-Z0-9]{4,}$/.test(user)) {
            mostrarMensagem(mensagemLogin, "Usuário deve conter apenas letras e números (mín. 4 caracteres).", "erro");
            return;
        }
        if (pass.length < 6) {
            mostrarMensagem(mensagemLogin, "Senha deve ter no mínimo 6 caracteres.", "erro");
            return;
        }

        loginSection.style.display = "none";
        registerSection.style.display = "block";
        mostrarMensagem(mensagemLogin, "", ""); // limpa mensagem
    });

    // ======= VOLTAR AO LOGIN =========
    goToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerSection.style.display = 'none';
        loginSection.style.display = 'block';
        mostrarMensagem(mensagemCadastro, "", "");
    });

    // ======= MÁSCARAS =========
    cpfInput.addEventListener("input", () => {
        cpfInput.value = cpfInput.value.replace(/\D/g, "");
    });

    telefoneInput.addEventListener("input", () => {
        telefoneInput.value = telefoneInput.value.replace(/\D/g, "");
    });

    nomeInput.addEventListener("input", () => {
        nomeInput.value = nomeInput.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
    });

    // ======= CADASTRO =========
    formCadastro.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const cpf = cpfInput.value.trim();
        const sexo = sexoInput.value;
        const nascimento = nascimentoInput.value;
        const telefone = telefoneInput.value.trim();
        const endereco = enderecoInput.value.trim();

        // VALIDAÇÕES
        if (!apenasLetras(nome)) {
            mostrarMensagem(mensagemCadastro, "Nome deve conter apenas letras.", "erro");
            return;
        }
        if (!emailValido(email)) {
            mostrarMensagem(mensagemCadastro, "E-mail inválido.", "erro");
            return;
        }
        if (!apenasNumeros(cpf) || cpf.length !== 11) {
            mostrarMensagem(mensagemCadastro, "CPF deve conter exatamente 11 números.", "erro");
            return;
        }
        if (!sexo) {
            mostrarMensagem(mensagemCadastro, "Selecione o sexo.", "erro");
            return;
        }
        if (!nascimento) {
            mostrarMensagem(mensagemCadastro, "Informe a data de nascimento.", "erro");
            return;
        }
        if (!apenasNumeros(telefone) || (telefone.length < 10 || telefone.length > 11)) {
            mostrarMensagem(mensagemCadastro, "Telefone deve conter 10 ou 11 números.", "erro");
            return;
        }
        if (endereco.length < 5) {
            mostrarMensagem(mensagemCadastro, "Endereço muito curto.", "erro");
            return;
        }

        // SE TUDO CERTO
        mostrarMensagem(mensagemCadastro, "Cadastro válido! Gerando arquivo...", "sucesso");

        const conteudo =
`DADOS DO CADASTRO
-------------------------
Nome: ${nome}
E-mail: ${email}
CPF: ${cpf}
Sexo: ${sexo}
Nascimento: ${nascimento}
Telefone: ${telefone}
Endereço: ${endereco}
-------------------------`;

        const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "cadastro.txt";
        link.click();

        setTimeout(() => {
            registerSection.style.display = "none";
            successMessage.style.display = "block";
        }, 500);
    });
});
