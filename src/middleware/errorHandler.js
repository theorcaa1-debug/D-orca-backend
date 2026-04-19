const errorHandler = (err, req, res, next) => {
  let status  = err.statusCode || 500;
  let message = err.message    || 'Internal server error';

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists`;
    status = 409;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map(e => e.message).join(', ');
    status = 400;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') { message = 'Invalid token'; status = 401; }
  if (err.name === 'TokenExpiredError') { message = 'Token expired';  status = 401; }

  if (process.env.NODE_ENV === 'development') {
    console.error(err);
  }

  res.status(status).json({ message });
};

module.exports = errorHandler;
