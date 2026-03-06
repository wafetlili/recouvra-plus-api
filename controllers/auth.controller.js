const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// inscription
exports.inscrire = async (req, res) => {
  try {
    const { nom, email, motDePasse, role } = req.body;

    // vérifier si user existe déjà
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // hasher le mot de passe
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(motDePasse, salt);

    // créer user
    const user = new User({
      nom,
      email,
      motDePasse: hash,
      role
    });

    await user.save();

    res.status(201).json({ message: 'Utilisateur créé avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// connexion
exports.connecter = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // chercher user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    // vérifier mot de passe
    const valide = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!valide) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    // créer token
    const payload = {
      userId: user._id,
      email: user.email,
      role: user.role
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1d' },
      (err, token) => {
        if (err) throw err;
        res.json({
          token,
          user: {
            id: user._id,
            nom: user.nom,
            email: user.email,
            role: user.role
          }
        });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};