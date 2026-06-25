import { DataTypes, Op } from 'sequelize'; 
import sequelize from '../config/database.js';

// Define a tabela de Poções
const Pocao = sequelize.define('Pocao', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT
    },
    imagem: {
        type: DataTypes.STRING
    },
    preco: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

const PocaoModel = {
    async listarPocoes() {
        // raw: true traz apenas os dados puros do banco, sem as funções complexas do Sequelize
        return await Pocao.findAll({ raw: true });
    },
    async buscarPocaoNome(nome) {
        return await Pocao.findOne({ 
            where: { 
                // Faz uma busca exata pelo nome exato da poção
                nome: nome 
            },
            raw: true 
        });
    },

    async buscarNomesPocao(nome)
    {
       return await Pocao.findAll({

            where: {

                nome: { [Op.substring]: nome } // busca qualquer pedaço do nome

            },

            raw: true

        });

    },

    async buscarPocaoId(id) {
        // findByPk não aceita raw: true direto da mesma forma, então usamos o método .get({ plain: true }) se encontrar algo
        const resultado = await Pocao.findByPk(id);
        return resultado ? resultado.get({ plain: true }) : null;
    },
    async cadastrarPocao(nome, descricao, imagem, preco) {
        const novaPocao = await Pocao.create({ nome, descricao, imagem, preco });
        return novaPocao.id;
    },
    async editarPocao(id, nome, descricao, imagem, preco) {
        return await Pocao.update({ nome, descricao, imagem, preco }, { where: { id } });
    },
    async excluirPocao(id) {
        return await Pocao.destroy({ where: { id } });
    }
};

export default PocaoModel;