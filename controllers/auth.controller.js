import { login } from "../services/auth.service.js";

export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await login({ email, password });
    res.json(result);
  } catch (e) {
    next(e);
  }
}
