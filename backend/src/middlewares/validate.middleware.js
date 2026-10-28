const { sendError } = require('../common/response');

function validateBody(requiredFields = []) {
  return (req, res, next) => {
    const missing = [];
    for (const field of requiredFields) {
      if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
        missing.push(field);
      }
    }

    if (missing.length > 0) {
      return sendError(res, `Thiếu các trường thông tin bắt buộc: ${missing.join(', ')}`, null, 400);
    }

    next();
  };
}

module.exports = {
  validateBody
};

