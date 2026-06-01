 
const logger = (req, res, next) => {
  const now = new Date();
  const date = now.toISOString().split('T')[0];

  console.log(`[${date}] ${req.method} ${req.path}`);

  next();
};

module.exports = logger;