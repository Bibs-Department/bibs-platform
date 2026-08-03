const {
  clearAdminSessionCookie,
  createAdminSession,
  readAdminSession,
  setAdminSessionCookie,
  validateAdminCredentials
} = require("../application/auth.service");

function loginController(req, res, next) {
  try {
    const admin = validateAdminCredentials(req.body);
    const token = createAdminSession(admin.username);
    setAdminSessionCookie(res, token);

    res.json({
      ok: true,
      user: admin,
      message: "Admin logged in successfully"
    });
  } catch (error) {
    next(error);
  }
}

function currentAdminController(req, res, next) {
  try {
    const session = readAdminSession(req);

    res.json({
      ok: true,
      user: session
        ? {
            username: session.username,
            role: session.role
          }
        : null
    });
  } catch (error) {
    next(error);
  }
}

function logoutController(req, res) {
  clearAdminSessionCookie(res);

  res.json({
    ok: true,
    message: "Admin logged out successfully"
  });
}

module.exports = {
  currentAdminController,
  loginController,
  logoutController
};
