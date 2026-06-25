import { Sequelize } from 'sequelize';

// Cria a conexão configurada para rodar direto na memória RAM
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false // Desativa os logs de SQL no terminal
});

export default sequelize;