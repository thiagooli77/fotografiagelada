import connection from "../config/db.js"

const User = {
    create(data, callback) {
        const sql = "INSERT INTO usuarios (nome, email, senha, telefone, nick_name) VALUES (?, ?, ?, ?, ?)"
        connection.query(sql, [data.nome, data.email, data.senha, data.telefone, data.nick_name], callback)
    },

    findByEmail(email, callback) {
        const sql = "SELECT * FROM usuarios WHERE email = ?"
        connection.query(sql, [email], callback)
    },

    findById(id, callback) {
        const sql = "SELECT * FROM usuarios WHERE cod = ?"
        connection.query(sql, [id], callback)
    },

    update(id, data, callback) {
        const sql = "UPDATE usuarios SET nome = ?, email = ?, telefone = ?, nick_name = ? WHERE cod = ?"
        connection.query(sql, [data.nome, data.email, data.telefone, data.nick_name, id], callback)
    }
}

export default User
