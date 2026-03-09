const authService = require("../services/auth.service");

const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};

module.exports = { loginController };
