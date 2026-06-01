 const analyzer = (req, res, next) => {
  const start = Date.now();

  const originalSend = res.send.bind(res);
  res.send = (body) => {
    const duration = Date.now() - start;

    console.log(`\n${req.method} ${req.path}`);
    console.log(`Temps: ${duration}ms`);

    if (req.body && Object.keys(req.body).length > 0) {
      console.log(`Body:`, req.body);
    }

    return originalSend(body);
  };

  next();
};

module.exports = analyzer;
