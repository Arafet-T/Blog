const express = require('express')
const Author = require('../models/author')   // Importation du modele
const router = express.Router()

// Route : promouvoir un utilisateur en auteur
router.put('/make-author/:id', async (req, res) => {
    try {
      const userId = req.params.id;
  
      const user = await Author.findByIdAndUpdate(
        userId,
        { role: 'author' },
        { new: true }
      )
  
      if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
  
      res.json({ message: 'Utilisateur promu en auteur', user });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', error: err });
    }
})

router.get('/all', async (req, res) => {
    try {
        users = await Author.find()
        res.status(200).send(users)
    } catch (err) {
        res.status(400).send(err)
    }
})

module.exports = router