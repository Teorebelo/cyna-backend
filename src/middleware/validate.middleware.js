const { ValidationError } = require('../errors/AppError');

function validate(schema) {
  return (req, res, next) => {
    try {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        const firstError = result.error.issues[0].message;
        return next(new ValidationError(firstError));
      }
      req.body = result.data;
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = validate;