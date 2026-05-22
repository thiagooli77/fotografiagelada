import mysql from 'mysql2'
import dotenv from 'dotenv'  // carrega variáveis do .env

dotenv.config()

const connection=mysql.createConnection({
    host: process.env.dbHost,
    user:process.env.dbUser,
    password:process.env.dbPassword,
    database:process.env.dbName,
    port:Number(process.env.dbPort) || 3306
})

connection.connect((err)=>{
    if(err){
        console.error("erro ao conectar ao banco"+err)
        return
    }
    console.log("conectado ao Mysql via variáveis de ambiente!")
})

export default connection;