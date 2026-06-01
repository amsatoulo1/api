 const requests = {};
const LIMIT = 5;

const rateLimiter = (req, res, next) => {
  const ip = req.ip;

  if (!requests[ip]) {
    requests[ip] = 0;
  }

  requests[ip]++;

  if (requests[ip] > LIMIT) {
    return res.status(429).json({
      message: "Trop de requêtes"
    });
  }

  next();
};

module.exports = rateLimiter;
