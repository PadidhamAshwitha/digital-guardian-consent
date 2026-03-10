const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

exports.generateMFA = async () => {
  const secret = speakeasy.generateSecret();
  const qr = await QRCode.toDataURL(secret.otpauth_url);
  return { secret: secret.base32, qr };
};

exports.verifyMFA = (token, secret) =>
  speakeasy.totp.verify({
    secret,
    encoding: "base32",
    token
  });