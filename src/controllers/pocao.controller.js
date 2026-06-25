import PocaoModel from '../models/pocao.model.js'; 

export async function listarTodasPocoes(req, res) {
    try {
        const lista = await PocaoModel.listarPocoes();
        
        // Divide o preço por 100 para o front-end mostrar os centavos corretamente
        const listaFormatada = lista.map(pocao => ({
            ...pocao,
            preco: pocao.preco / 100
        }));

        return res.status(200).json(listaFormatada);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: 'Erro ao buscar as poções do estoque.' });
    }
}

export async function cadastrarPocao(req, res) {
    try {
        const { nome, descricao, preco } = req.body;
        
        if (!nome || !preco) {
            return res.status(400).json({ erro: 'Nome e Preço são obrigatórios para o cadastro!' });
        }

        const pocaoExistente = await PocaoModel.buscarPocaoNome(nome.trim());

        if (pocaoExistente) {
            return res.status(400).json({ erro: 'Esta poção já está registrada!' });
        }

        // Multiplica por 100 para persistir centavos como inteiros
        const precoEmMoedas = Math.round(parseFloat(String(preco).replace(',', '.')) * 100);

        if (isNaN(precoEmMoedas)) {
            return res.status(400).json({ erro: 'O preço informado não é válido.' });
        }

        // Salva a string '/uploads/nome-do-arquivo.png'
        let caminhoImagem = null;
        if (req.file) {
            caminhoImagem = `/uploads/${req.file.filename}`; 
        }

        await PocaoModel.cadastrarPocao(nome.trim(), descricao, caminhoImagem, precoEmMoedas);

        return res.status(201).json({ mensagem: 'Poção criada com sucesso!' });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: 'Erro interno ao cadastrar poção.' });
    }
}

export async function editarUmaPocao(req, res) {
    try {
        const { id } = req.params;
        const { nome, descricao, preco } = req.body;

        if (!nome || !preco) {
            return res.status(400).json({ erro: 'Nome e Preço são obrigatórios para edição!' });
        }

        const precoEmMoedas = Math.round(parseFloat(String(preco).replace(',', '.')) * 100);

        if (isNaN(precoEmMoedas)) {
            return res.status(400).json({ erro: 'O preço informado não é válido.' });
        }

        const cadastro = await PocaoModel.buscarPocaoId(id);

        if (cadastro) {
            const imagemFinal = req.file ? `/uploads/${req.file.filename}` : cadastro.imagem;
            
            await PocaoModel.editarPocao(id, nome, descricao, imagemFinal, precoEmMoedas);
            return res.status(200).json({ message: 'Poção Editada com Sucesso.' });
        } else {
            return res.status(404).json({ erro: 'Poção Não Encontrada.' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: 'Erro ao processar a edição da poção.' });
    }
}

export async function excluirUmaPocao(req, res) {
    try {
        const { id } = req.params;
        const cadastro = await PocaoModel.buscarPocaoId(id);

        if (cadastro) {
            await PocaoModel.excluirPocao(id);
            return res.status(200).json({ mensagem: 'Poção excluída com sucesso' });
        } else {
            return res.status(404).json({ erro: 'Poção Não Encontrada.' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: 'Erro ao processar a exclusão da poção.' });
    }
}

export async function buscarUmaPocaoId(req, res) {
    try {
        const { id } = req.params;
        const pocao = await PocaoModel.buscarPocaoId(id);

        if (pocao) {
            const pocaoFormatada = { ...pocao, preco: pocao.preco / 100 };
            return res.status(200).json(pocaoFormatada);
        } else {
            return res.status(404).json({ erro: 'Poção não encontrada.' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: 'Erro ao buscar os detalhes da poção.' });
    }
}

export async function buscarUmaPocaoNome(req, res) {
    try {
        const { nome } = req.query;

        if (!nome) {
            return res.status(400).json({ erro: 'Por favor, informe um nome para pesquisar.' });
        }

        const resultado = await PocaoModel.buscarPocaoNome(nome);

        if (resultado.length > 0) {
            const resultadoFormatado = resultado.map(pocao => ({
                ...pocao,
                preco: pocao.preco / 100
            }));
            return res.status(200).json(resultadoFormatado);
        } else {
            return res.status(404).json({ erro: 'Nenhuma poção encontrada com esse nome.' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: 'Erro ao buscar os detalhes da poção.' });
    }
}

export async function buscarPocoes(req, res) {
    try {
        const { nome } = req.query;

        if (!nome) {
            return res.status(400).json({ erro: 'Por favor, informe um nome para pesquisar.' });
        }

        // 🔮 Atualizado para chamar o método correto que você renomeou no seu Model
        // (ex: buscarPocaoPorSubString ou o nome exato que você deu para a função com Op.substring)
        const resultado = await PocaoModel.buscarNomesPocao(nome.trim());

        // Verifica se o resultado veio preenchido (findAll sempre retorna um array)
        if (resultado && resultado.length > 0) {
            const resultadoFormatado = resultado.map(pocao => {
                // Pega o valor bruto (seja da propriedade preco ou valor)
                const precoBruto = pocao.preco || pocao.valor || 0;
                
                return {
                    ...pocao,
                    preco: precoBruto / 100 // formata de volta para exibir os centavos corretamente
                };
            });
            
            return res.status(200).json(resultadoFormatado);
        } else {
            return res.status(404).json({ erro: 'Nenhuma poção encontrada com esse nome.' });
        }
    } catch (error) {
        console.error("Erro no controller buscarPocoes:", error);
        return res.status(500).json({ erro: 'Erro ao buscar os detalhes da poção.' });
    }
}