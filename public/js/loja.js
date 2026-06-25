document.addEventListener('DOMContentLoaded', () => {
    carregarVitrineCliente();
});

function carregarVitrineCliente() {
    const vitrine = document.getElementById('vitrine-produtos');
    
    if (!vitrine) return;

    // Cria o objeto
    const xhr = new XMLHttpRequest();

    // Configura a requisição (Método GET e a URL do seu servidor)
    xhr.open('GET', 'http://localhost:3000/pocoes', true);

    // Monitora a mudança de estados da requisição
    xhr.onreadystatechange = function () {
        // readyState 4 = Requisição concluída | status 200 = Sucesso
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                try {
                    // Converte o texto puro recebido do servidor para JSON
                    const pocoes = JSON.parse(xhr.responseText);
                    
                    vitrine.innerHTML = '';

                    if (pocoes.length === 0) {
                        vitrine.innerHTML = '<p class="aviso-vazio">Nenhum poção disponível...</p>';
                        return;
                    }

                    pocoes.forEach(pocao => {
                        const precoExibicao = pocao.preco || 0;

                        const cardHtml = `
                            <div class="cartao-cliente" data-id="${pocao.id}">
                                <h3>${pocao.nome}</h3>
                                
                                <div class="moldura-cliente">
                                    <img src="${pocao.imagem || '/images/pocao_padrao.png'}" class="img-pocao" alt="${pocao.nome}">
                                    <img src="/images/base_tora.png" class="img-base" alt="Suporte">
                                </div>
                                
                                <p class="desc-pocao">${pocao.descricao || 'Sem descrição detalhada.'}</p>
                                
                                <div class="preco-cliente">
                                    <img src="/images/moeda.png" class="moeda-icone" alt="Moeda">
                                    <span>${Number(precoExibicao).toFixed(0)}</span>
                                </div>
                                
                                <button class="botao" onclick="comprarPocao(${pocao.id})">Comprar</button>
                            </div>
                        `;

                        vitrine.insertAdjacentHTML('beforeend', cardHtml);
                    });

                } catch (erro) {
                    console.error('Erro ao processar os dados', erro);
                    vitrine.innerHTML = '<p class="aviso-vazio">Erro ao carregar.</p>';
                }
            } else {
                console.error('Erro no servidor:', xhr.status);
                vitrine.innerHTML = '<p class="aviso-vazio">Houve um erro no servidor.</p>';
            }
        }
    };

    // Envia a requisição para o servidor
    xhr.send();
}

function comprarPocao(idPocao) {
    alert('Função de compra ainda não foi implementada.');
}