import mysql from 'mysql2';

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '156089',
    database: 'costelinhadubigode'
}).promise();

db.connect(err => {
    if (err) { 
    console.error('Erro ao conectar ao MySQL', err.message);
    throw err;
    }
    console.log('MySQL Conectado!');
});

export default db;