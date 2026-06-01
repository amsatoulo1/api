 const checkToken = (req, res, next) => {
  const token = req.query.token;

  if (token === 'student123') {
    next();
  } else {
    res.status(401).json({
      message: "Utilisateur non authentifié"
    });
  }
};

module.exports = checkToken;
