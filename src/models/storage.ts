import { Sequelize } from 'sequelize';

const storage:Sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './sms.db', // sensor management system database
});

export default storage;