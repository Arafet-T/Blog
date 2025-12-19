const express = require('express')   // Importation d'express
const Author = require('../models/author')   // Importation du modele
const multer = require('multer')
const bcrypt = require('bcrypt')   // bcrypt pour le hachage des mots de passe
const jwt = require('jsonwebtoken')   // Pour la gestion des tokens d'authentification
const  UserToken = require('../models/UserToken.js')
const nodemailer = require('nodemailer')


const router = express.Router()   // Création du route avec le nom router

filename = ''
const configuration = multer.diskStorage({
    destination: './uploads',
    filename: (req, file, redirect) => {
        date = Date.now()
        newName = date+'.'+file.mimetype.split('/')[1]
        redirect(null, newName)
        filename = newName
    }
})

const profilePic = multer({storage: configuration})

router.post('/register', profilePic.any('image'), async (req, res) => {
    data = req.body
    user = new Author(data)
    salt = bcrypt.genSaltSync(10)
    cryptedPass = bcrypt.hashSync(data.password, salt)
    user.password = cryptedPass
    user.image = filename
    user.save()
        .then((saved) => {
            filename = ''
            res.status(200).send(saved)
        })
        .catch((err) => res.status(400).send(err))
})

router.post('/login', async (req, res) => {  // post request for login
    data = req.body    // Récuperation des données provenant de l'utilisateur
    user = await Author.findOne({email: data.email})   // Searching for typed email in database
    if (!user) res.status(404).send('Email or Password Invalid')
    else {   // If email is found in database then verify password
        verifPass = bcrypt.compareSync(data.password, user.password)   // Comparaison des mots de passe
        if (!verifPass) res.status(401).send('Email or Password Invalid')
        else {  // The password is valid then we will create a token
            payload = {   // Informations to be sent with the token to frontend
                id: user._id,
                email: user.email,
                fullname: user.name+' '+user.lastname,
                role: user.role
            }
            token = jwt.sign(payload, '312005')   // Creating a token (312005 is the secret key)
            res.status(200).send({mytoken: token})   // Sending the token (crypted)
        }
    }
})



router.get('/getbyid/:id', async (req, res) => {
    try {
        id = req.params.id
        user = await Author.findById(id)
        res.status(200).send(user)
    } catch (err) {
        res.status(400).send(err)
    }
})

router.delete('/delete/:id', async (req, res) => {
    try {
        id = req.params.id
        deleted = await Author.findByIdAndDelete(id)
        res.status(200).send(deleted)
    } catch (err) {
        res.status(400).send(err)
    }
})

router.put('/update/:id', async (req, res) => {

})

router.post('/send-email', async (req, res, next) => {
    const email = req.body.email
    const user = await Author.findOne({email: {$regex: '^'+email+'$', $options: 'i'}})
    if (!user) return res.status(404).send('Email not found')
    const payload = {
        email: user.email
    }
    const expiryTime = 300
    const token = jwt.sign(payload, '312005', {expiresIn: expiryTime})

    const newToken = new UserToken({
        userId: user._id,
        token: token
    })

    const emailTransporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "arafet2005@gmail.com",
            pass: "dbuf vswe ovsb jjev"
        }
    })

    let mailDetails = {
        from: "arafet2005@gmail.com",
        to: email,
        subject: "Reset Password",
        html: `
        <html>
        <head><title>Password Reset Request</title></head>
        <body>
        <h1>Password reset request</h1>
        <p>Dear ${user.name},</p>
        <p>We have received a request to reset your password for your account with Tanit Blog. To complete the password reset process, please click on the button below!</p>
        <a href="http://127.0.0.1:4200/reset/${token}"><button style="background-color: #4CAF50; color: white; padding: 14px 20px; border: none; cursor: pointer; border-radius: 4px;">Reset Password</button></a>
        <p>Please note that this link is only valid for a 5 minutes. If you did not request a password reset, please disregard this message</p>
        <p>Thank you,</p>
        <p>Tanit Tunisie Team</p>
        </body>
        </html>
        `
    }
    emailTransporter.sendMail(mailDetails, async (err, data) => {
        if (err) {
            console.log(err)
            return res.status(404).send('Some think went wrong')
        }
        else {
            await newToken.save()
            return res.status(200).send('Email sent!')
        }

    })
})



  


module.exports = router