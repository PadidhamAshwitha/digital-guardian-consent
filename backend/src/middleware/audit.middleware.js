const AuditLog = require("../models/AuditLog");

module.exports = (action) => {
  return async (req, res, next) => {
    try {
      await AuditLog.create({
        userId: req.user?.id,
        action: action,
        details: JSON.stringify(req.body)
      });
    } catch (err) {
      console.error("Audit log error", err);
    }

    next();
  };
};