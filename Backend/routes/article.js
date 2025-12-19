const express = require('express')
const Article = require('../models/article')
const multer = require('multer')

const router = express.Router()

filename = ''
const configuration = multer.diskStorage({
    destination: './uploads',
    filename: (req, file, red) => {
        date = Date.now()
        newName = date+'.'+file.mimetype.split('/')[1]
        red(null, newName)
        filename = newName
    }
})

const upload = multer({storage: configuration})

router.post('/add', upload.any('image'), async (req, res) => {
    try {
        data = req.body
        art = new Article(data)
        art.date = new Date()
        art.image = filename
        art.tags = data.tags.split(',')
        savedArticle = await art.save()
        filename = ''
        res.status(200).send(savedArticle)
    } catch(err) {
        res.status(400).send(err)
    }
})

router.get('/all', async (req, res) => {
    try {
        articles = await Article.find()
        res.status(200).send(articles)
    } catch (error) {
        res.status(400).send(error)
    }
})

router.get('/getbyid/:id', async (req, res) => {
    try {
        id = req.params.id
        article = await Article.findById(id)
        res.status(200).send(article)
    } catch(err) {
        res.status(400).send(err)
    }
})

router.get('/getbyidauthor/:idA', async (req, res) => {
    try {
        idAuthor = req.params.idA
        article = await Article.find({idAuthor: idAuthor})
        res.status(200).send(article)
    } catch(err) {
        res.status(400).send(err)
    }
})

router.delete('/delete/:id', async (req, res) => {
    try {
        id = req.params.id
        deletedArticle = await Article.findOneAndDelete({_id: id})
        res.status(200).send(deletedArticle)
    } catch(err) {
        res.status(400).send(err)
    }
})

router.put('/update/:id', upload.any('image'), async (req, res) => {
    try {
        newData = req.body
        id = req.params.id
        newData.tags = newData.tags.split(',')
        if (filename.length > 0) newData.image = filename
        updatedArticle = await Article.findOneAndUpdate({_id: id}, newData)
        filename = ''
        res.status(200).send(updatedArticle)
    } catch(err) {
        res.status(400).send(err)
    }
})

// Route : rechercher des articles
router.get('/search', async (req, res) => {
    const { q } = req.query; // mot-clé dans l'URL ?q=...
  
    try {
      const regex = new RegExp(q, 'i'); // 'i' = insensible à la casse
      const articles = await Article.find({
        $or: [
          { title: regex },
          { content: regex },
          { authorName: regex } // si tu stockes le nom de l'auteur dans les articles
        ]
      });
  
      res.json(articles);
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur lors de la recherche' });
    }
  });

module.exports = router