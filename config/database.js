const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,   // 'simple_node_api'
  process.env.DB_USER,   // 'root'
  process.env.DB_PASS,   // your MySQL password from .env
  {
    host: process.env.DB_HOST, // 'localhost'
    dialect: 'mysql',
  }
);

module.exports = sequelize;
