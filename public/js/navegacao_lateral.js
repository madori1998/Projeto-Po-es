document.addEventListener('DOMContentLoaded', () => {
    const botoesAba = document.querySelectorAll(".item-menu");
    const abas = document.querySelectorAll(".secao");
    const tituloSecao = document.getElementById("titulo-formulario");
    const form = document.getElementById("form-cadastro");
    const saudacao = document.getElementById("saudacao");
    const logo = document.getElementById("logo");
    const textoUpload = document.getElementById('texto-upload');

    // Se clica no logo volta para página inicial
    logo.addEventListener('click', function() {
        if (window.location.pathname !== '/gerencia') {
            window.history.pushState({}, '', '/gerencia');
        }
        saudacao.textContent = "Bem-vinda, Annabelle Merigold!";
        
        // Remove a marcação dos botões do menu e esconde todas as abas
        botoesAba.forEach(b => b.classList.remove("ativo"));
        abas.forEach(aba => aba.classList.add("oculto"));
    });

    botoesAba.forEach(botao => {
        botao.addEventListener('click', function() {
            
            // Remove ativo de todos e adiciona no clicado
            botoesAba.forEach(b => b.classList.remove("ativo"));
            this.classList.add("ativo");

            // Esconde Todas as abas
            abas.forEach(aba => aba.classList.add("oculto"));

            // Reset centralizado do formulário ao trocar de aba
            if (form) {
                form.reset(); 
                delete form.dataset.idEdicao;
                if (textoUpload) {
                    textoUpload.textContent = "Adicionar Foto";
                    textoUpload.style.color = "#34261569"; // Cor padrão original
                }
            }

            // Mostra só a aba certa e atualiza o histórico sem duplicar rotas no F5
            abas.forEach(aba => {
                if (this.id === "bt-cadastro" && aba.classList.contains("cadastro")) {
                    if (window.location.pathname !== '/cadastro') window.history.pushState({}, '', '/cadastro');
                    aba.classList.remove("oculto");
                    saudacao.textContent = "Cadastrar no Estoque";
                    tituloSecao.textContent = "Cadastrar Poção";
                }
                else if (this.id === "bt-excluir" && aba.classList.contains("exclusao")) {
                    if (window.location.pathname !== '/exclusao') window.history.pushState({}, '', '/exclusao');
                    aba.classList.remove("oculto");
                    saudacao.textContent = "Excluir do Estoque";
                    
                    // Puxa os dados reais do banco para a lista de exclusão
                    if (typeof carregarEstoque === 'function') carregarEstoque();
                }
                else if (this.id === "bt-editar" && aba.classList.contains("edicao")) {
                    if (window.location.pathname !== '/editar') window.history.pushState({}, '', '/editar');
                    aba.classList.remove("oculto");
                    saudacao.textContent = "Editar Estoque";
                    tituloSecao.textContent = "Editar Dados da Poção";
                }
                else if (this.id === "bt-estoque" && aba.classList.contains("estoque")) {
                    if (window.location.pathname !== '/estoque') window.history.pushState({}, '', '/estoque');
                    aba.classList.remove("oculto");
                    saudacao.textContent = "Estoque";
                    
                    // Puxa os dados reais do banco para os cards do estoque
                    if (typeof carregarEstoque === 'function') carregarEstoque();
                }
            });
        });
    });

    // --- CORRETOR DE F5 (Recarrega na aba correta sem travar o botão Voltar) ---
    if (window.location.pathname === '/cadastro') { 
        const botaoCadastro = document.getElementById('bt-cadastro');
        if (botaoCadastro) botaoCadastro.click();
    }
    
    if (window.location.pathname === '/editar') {
        const botaoEditar = document.getElementById('bt-editar');
        if (botaoEditar) botaoEditar.click();
    }
    
    if (window.location.pathname === '/exclusao') {
        const botaoExcluir = document.getElementById('bt-excluir');
        if (botaoExcluir) botaoExcluir.click();
    }

    if (window.location.pathname === '/estoque') {
        const botaoEstoque = document.getElementById('bt-estoque');
        if (botaoEstoque) botaoEstoque.click();
    }
});