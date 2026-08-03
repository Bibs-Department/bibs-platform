const { readAdminSession } = require("../application/auth.service");
const { AppError } = require("../../../shared/errors/app-error");

function requireAdminAuth(req, res, next) {
  try {
    const session = readAdminSession(req);

    if (!session || session.role !== "admin") {
      return next(new AppError("Admin authentication required", 401));
    }

    req.admin = {
      username: session.username,
      role: session.role
    };

    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  requireAdminAuth
};
