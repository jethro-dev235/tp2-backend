const { body, validationResult } = require("express-validator");

exports.registerValidation = [
  body("name")
    .notEmpty()
    .withMessage("Nom obligatoire"),
  body("email")
    .isEmail()
    .withMessage("Email invalide"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Mot de passe minimum 6 caractères")
];

exports.loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Email invalide"),
  body("password")
    .notEmpty()
    .withMessage("Mot de passe obligatoire")
];

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }
  next();
};