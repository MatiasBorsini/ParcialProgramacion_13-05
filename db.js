const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  port: 3306,
  user: 'root',      // Tu usuario de MySQL
  password: '',      // Tu contraseña
  database: 'hardware_db'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Conectado a MySQL!');
});

module.exports = connection;