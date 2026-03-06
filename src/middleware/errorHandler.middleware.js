module.exports = (err, req, res, next) => {
  const isProd = process.env.NODE_ENV === 'production';
  const status = err.statusCode || 500;

  console.error(`[${new Date().toISOString()}] ${status} - ${err.message}`);

  res.status(status).json({
    success: false,
    error: {
      message: err.isOperational ? err.message : 'Erreur serveur interne',
      code: status,
      ...(isProd ? {} : { stack: err.stack })
    }
  });
};