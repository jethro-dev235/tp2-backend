const bcrypt = require("bcrypt");
const prisma = require("../utils/prisma");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");

// =====================================
// REGISTER
// =====================================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email déjà utilisé"
      });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'utilisateur
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword }
    });

    res.status(201).json({
      message: "Utilisateur créé",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =====================================
// LOGIN
// =====================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Rechercher l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({
        message: "Utilisateur introuvable"
      });
    }

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        message: "Mot de passe incorrect"
      });
    }

    // Génération des tokens JWT
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({ accessToken, refreshToken });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};