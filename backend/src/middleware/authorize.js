/**
 * Role-based authorization middleware factory.
 * Returns HTTP 403 if the authenticated user lacks one of the allowed roles.
 *
 * @param {...string} allowedRoles
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.',
      });
    }
    return next();
  };
}

module.exports = authorize;
