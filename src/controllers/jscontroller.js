import User from "../models/User.js"
import bcrypt from "bcryptjs"

export const adduser=async (req, res)=>{
    const {nome, email, senha, telefone, nick_name} = req.body
    if (!nome || !email || !senha || !telefone || !nick_name) {
        return res.status(400).send("Preencha todos os campos")
    }

    const hashedSenha = await bcrypt.hash(senha, 10)

    User.create({nome, email, senha: hashedSenha, telefone, nick_name}, (err)=>{
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).send("Email já cadastrado")
            }
            return res.status(500).send("Erro ao cadastrar usuário: " + err.message)
        }
        res.redirect("/login")
    })
}

export const login=(req, res)=>{
    const {email, password}=req.body

    User.findByEmail(email, async (err, results) => {
        if (err) {
            return res.status(500).send("Erro ao buscar usuário")
        }

        // results pode vir indefinido dependendo do driver; trate ambos os formatos
        if (!results || (Array.isArray(results) && results.length === 0)) {
            return res.status(401).send("usuário não cadastrado!")
        }

        const user = Array.isArray(results) ? results[0] : results

        try {
            const match = await bcrypt.compare(password, user.senha)

            if (match) {
                req.session.userId = user.cod || user.id
                req.session.user = user
                return res.redirect("/home")
            } else {
                return res.status(401).send("senha incorreta!")
            }
        } catch (e) {
            return res.status(500).send("Erro ao validar senha")
        }
    })

}

///carregar o formulário com os dados dos usuário logado
export const editUserPage=(req, res)=>{
    const id = req.params.id
    User.findById(id, (err, results)=>{
        if(err || results.length===0){
            return res.status(404).send("Usuário não encontrado")
        }
        res.render("edituser",{usuario: results[0]})        
    })
}


export const updateUser = (req,res)=>{
    const id =req.params.id
    const {nome, email} = req.body

    User.update(id, {nome, email}, (err)=>{
        if(err) return res.status(500).send("erro ao atualizar: "+ err.message)
        res.redirect("/home")
    })

}
