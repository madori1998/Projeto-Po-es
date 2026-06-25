document.addEventListener('submit', async (event) => {
    if (event.target && event.target.id === 'form-cadastro') {
        event.preventDefault(); // impede o recarregamento da página

        // Busca o botão do menu que está ativo no exato momento do envio
        const botaoAtivo = document.querySelector('.item-menu.ativo');

        const form = event.target;
        const dados = new FormData(form);

        try {
            let response;

            // Modo CADASTRO
            if (botaoAtivo && botaoAtivo.id === 'bt-cadastro') {
                response = await fetch('http://localhost:3000/cadastrar', {
                    method: 'POST',
                    body: dados
                });

            // Modo EDIÇÃO
            } else if (botaoAtivo && botaoAtivo.id === 'bt-editar') {
                const idEdicao = form.dataset.idEdicao; // ID da poção sendo editada
                if (!idEdicao) {
                    alert('Erro: Nenhuma poção selecionada para edição.');
                    return;
                }
                response = await fetch(`http://localhost:3000/editar/${idEdicao}`, {
                    method: 'PUT',
                    body: dados
                });

            } else {
                alert('Ação não permitida: O formulário não está em modo de cadastro ou edição.');
                return;
            }

            const resultado = await response.json();

            if (response.ok) {
                alert('Sucesso: ' + resultado.mensagem);
                form.reset();
                delete form.dataset.idEdicao;
                if (textoUpload) {
                    textoUpload.textContent = "Adicionar Foto";
                }
            } else {
                alert('Erro: ' + resultado.erro);
            }
        } catch (error) {
            console.error('Erro na requisição:', error);
            alert('Não foi possível conectar ao servidor.');
        }
    }
});

const inputNome = document.getElementById('fnome');
const listaSugestoes = document.getElementById('lista-sugestoes');
const inputImagem = document.getElementById('fimagem');
const textoUpload = document.getElementById('texto-upload');

if (inputImagem && textoUpload) {
    // O evento 'change' roda assim que o usuário escolhe um arquivo
    inputImagem.addEventListener('change', function() {
        // Verifica se realmente tem algum arquivo selecionado
        if (this.files && this.files.length > 0) {
            textoUpload.textContent = "Foto Carregada";
        } else {
            // Se o usuário abriu a janela de arquivo mas cancelou, volta ao normal
            textoUpload.textContent = "Adicionar Foto";
            textoUpload.style.color = "#34261569";
        }
    });
}

if (inputNome) {
    inputNome.addEventListener('input', async (evento) => {
        const botaoAtivo = document.querySelector('.item-menu.ativo');
        if (!botaoAtivo || botaoAtivo.id !== 'bt-editar') {
            return; 
        }

        const textoDigitado = evento.target.value;

        // Só busca no banco se tiver digitado pelo menos 2 letras
        if (textoDigitado.length < 2) {
            listaSugestoes.innerHTML = ''; // limpa a lista
            listaSugestoes.classList.add('oculto');
            return;
        }

        try {
            const resposta = await fetch(`http://localhost:3000/pocoes/busca_parcial?nome=${textoDigitado}`);
            
            if (resposta.ok) {
                const pocoesEncontradas = await resposta.json();
                mostrarSugestoes(pocoesEncontradas);
            } else {
                // Se não achar nada, esconde a lista
                listaSugestoes.innerHTML = '';
                listaSugestoes.classList.add('oculto');
            }
        } catch (erro) {
            console.error('Erro ao buscar sugestões:', erro);
        }
    });
}

// Esconde a lista ao clicar fora dela
document.addEventListener('click', (evento) => {
    if (listaSugestoes && !listaSugestoes.classList.contains('oculto')) {
        const clicouNoInput = evento.target === inputNome;
        const clicouNaLista = listaSugestoes.contains(evento.target);
        
        if (!clicouNoInput && !clicouNaLista) {
            listaSugestoes.classList.add('oculto');
            listaSugestoes.innerHTML = ''; 
        }
    }
});

// Função que desenha a lista na tela
function mostrarSugestoes(pocoes) {
    listaSugestoes.innerHTML = ''; 
    
    if (pocoes.length === 0) return;

    pocoes.forEach(pocao => {
        const item = document.createElement('li');
        item.textContent = pocao.nome;
        item.classList.add('item-sugestao');

        // Clicou em uma sugestão
        item.addEventListener('click', () => {
            // Preenche o formulário visualmente
            inputNome.value = pocao.nome;
            document.getElementById('fdescricao').value = pocao.descricao;
            document.getElementById('fvalor').value = pocao.preco;
            
            // Salva o ID escondido para o botão de "Enviar" (Modo Edição) saber quem atualizar
            document.getElementById('form-cadastro').dataset.idEdicao = pocao.id;

            // Esconde a lista de sugestões
            listaSugestoes.innerHTML = '';
            listaSugestoes.classList.add('oculto');
        });

        listaSugestoes.appendChild(item);
    });

    listaSugestoes.classList.remove('oculto');
} 

async function carregarEstoque() {
    const containersCartoes = document.querySelectorAll('.cartoes');

    try {
        const resposta = await fetch('http://localhost:3000/pocoes');
        
        if (!resposta.ok) {
            throw new Error('Erro ao buscar poções do servidor');
        }

        const pocoes = await resposta.json();

        // Limpa os containers antes de desenhar
        containersCartoes.forEach(container => container.innerHTML = '');

        if (pocoes.length === 0) {
            containersCartoes.forEach(container => {
                container.innerHTML = '<p class="aviso-vazio">Nenhuma poção cadastrada no grimório ainda...</p>';
            });
            return;
        }

        pocoes.forEach(pocao => {
            const precoExibicao = pocao.preco || 0;

            const cartaoHtml = `
                <div class="cartao" data-id="${pocao.id}">
                    <h3 class="nome-pocao">${pocao.nome}</h3>
                    <div class="moldura-imagem">
                        <img src="${pocao.imagem || '/images/pocao_padrao.png'}" id="imagem-pocao" alt="${pocao.nome}">
                        <img src="./images/base_tora.png" alt="Base de Tora">
                    </div>
                    <p class="preco-pocao">
                        <img src="/images/moeda.png" class="icone-moeda" alt="Moeda de Ouro"> 
                        ${Number(precoExibicao).toFixed(0)} </p>
                </div>
            `;

            containersCartoes.forEach(container => {
                container.insertAdjacentHTML('beforeend', cartaoHtml);
            });
        });

    } catch (erro) {
        console.error('Erro ao carregar o estoque:', erro);
    }
}

// Variável global para guardar o ID da poção que o usuário quer excluir
let idPocaoSelecionada = null;

// Evento de clique para os cards da aba de exclusão
document.addEventListener('click', (event) => {
    // Verifica se o clique foi em um card (ou dentro dele) pertencente à seção de exclusão
    const cartao = event.target.closest('.secao.exclusao .cartao');
    
    if (cartao) {
        // Remove a seleção de qualquer outro card que estivesse selecionado antes
        document.querySelectorAll('.secao.exclusao .cartao').forEach(c => {
            c.classList.remove('selecionado-exclusao');
        });

        // Adiciona a borda grossa no card clicado
        cartao.classList.add('selecionado-exclusao');

        // Pega o ID da poção que está guardado no atributo 'data-id' do HTML do card
        idPocaoSelecionada = cartao.dataset.id;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Busca o botão dentro da seção de exclusão
    const botaoExcluir = document.querySelector('.secao.exclusao .botao');

    if (botaoExcluir) {
        botaoExcluir.addEventListener('click', async () => {
            // Verifica se o usuário de fato selecionou um card antes de clicar no botão
            if (!idPocaoSelecionada) {
                alert('Por favor, selecione uma poção clicando no card dela antes de excluir!');
                return;
            }

            // Confirmação final de segurança
            const confirmar = confirm('Tem certeza que deseja excluir esta poção?');
            
            if (confirmar) {
                try {
                    const resposta = await fetch(`http://localhost:3000/pocoes/${idPocaoSelecionada}`, {
                        method: 'DELETE'
                    });

                    const resultado = await resposta.json();

                    if (resposta.ok) {
                        alert('Sucesso: ' + resultado.mensagem);
                        idPocaoSelecionada = null; // limpa a variável
                        carregarEstoque(); // atualiza a tela limpando o card deletado automaticamente
                    } else {
                        alert('Erro do Servidor: ' + resultado.erro);
                    }
                } catch (erro) {
                    console.error('Erro ao deletar:', erro);
                    alert('Não foi possível conectar ao servidor para excluir a poção.');
                }
            }
        });
    }
});