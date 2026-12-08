const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/env');

/**
 * Handles patient registration and user login.
 */
class AuthController {
  constructor() {
    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
  }

  /**
   * POST /api/v1/auth/register
   * Always assigns 'patient' role regardless of client payload.
   */
  async register(req, res, next) {
    try {
      const { name, email, password, phone } = req.body ?? {};

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required.',
        });
      }

      const existingUser = await User.findOne({
        email: String(email).toLowerCase().trim(),
      });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email is already registered.',
        });
      }

      const user = await User.create({
        name,
        email,
        password,
        phone,
        role: 'patient',
      });

      return res.status(201).json({
        success: true,
        user: user.toJSON(),
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/v1/auth/login
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body ?? {};

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required.',
        });
      }

      const user = await User.findOne({
        email: String(email).toLowerCase().trim(),
      }).select('+password');

      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = jwt.sign(
        { id: user._id.toString(), role: user.role },
        env.jwtSecret,
        { expiresIn: env.jwtExpiresIn }
      );

      return res.status(200).json({
        success: true,
        token,
        role: user.role,
        user: user.toJSON(),
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new AuthController();
