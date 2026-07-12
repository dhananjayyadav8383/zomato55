const Sequelize = require('sequelize');
require('dotenv').config();

let db;

if (process.env.MYSQL_URL || process.env.DATABASE_URL) {
  db = new Sequelize(process.env.MYSQL_URL || process.env.DATABASE_URL, {
    dialect: 'mysql',
    logging: false,
  });
} else {
  db = new Sequelize(
    process.env.DB_NAME || 'zamato',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || 'Himanshu@91',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      dialect: 'mysql',
      logging: false,
    }
  );
}

module.exports = db;