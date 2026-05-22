import express from 'express'
const router = express.Router();
import * as jsController from "../controllers/jscontroller.js"

//Rota raiz e index.html
router.get("/", (req,res)=> {
    if(req.session.user){
        res.render("home",{user: req.session.user})
    }
    else{
        res.redirect("/login");
    }
})

router.get("/index.html", (req,res)=> {
    if(req.session.user){
        res.render("home",{user: req.session.user})
    }
    else{
        res.redirect("/login");
    }
})

//rotas para renderizar as páginas(views)
router.get("/login", (req,res)=> res.render("login"))
router.get("/cadastro", (req, res)=> res.render("cadastro"))
router.get("/home", (req,res)=> {
    if(req.session.user){
        res.render("home",{user: req.session.user})
    }
    else{
        res.redirect("/login");
    }
    
})
router.get("/edituser/:id", jsController.editUserPage)


//Rotas da API para processar os dados
router.post("/login",jsController.login)
router.post("/cadastro", jsController.adduser)

router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send("Erro ao finalizar sessão")
        }
        res.redirect("/login")
    })
})

export default router