const mongoose = require('mongoose')   // Import of mongoose


mongoose.connect('mongodb://127.0.0.1:27017/blog')   // Etablire une connexion avec MongoDB (blog est le nom de la base)
    .then (() => console.log('Connected to DB'))   // Affiche Connected to DB dans la console en cas du succès 
    .catch((err) => console.log(err))   // Affiche l'erreur en cas d'échec


module.exports = mongoose    // Export of mongoose






