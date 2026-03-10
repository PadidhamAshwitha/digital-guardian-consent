const Consent = require("../models/Consent");

/**
 * Doctor creates consent
 */
exports.createConsent = async (req, res) => {
  const { patientName, procedure, guardianId } = req.body;

  const consent = await Consent.create({
    patientName,
    procedure,
    guardian: guardianId,
    doctor: req.user.id
  });

  res.status(201).json(consent);
};

/**
 * Guardian views their pending consents
 */
exports.getGuardianConsents = async (req, res) => {
  const consents = await Consent.find({
    guardian: req.user.id,
    status: "PENDING"
  }).populate("doctor", "name email");

  res.json(consents);
};

/**
 * Guardian approves/rejects consent
 */
exports.updateConsentStatus = async (req, res) => {
  const { status } = req.body;

  if (!["APPROVED", "REJECTED"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  const consent = await Consent.findOne({
    _id: req.params.id,
    guardian: req.user.id
  });

  if (!consent) {
    return res.status(404).json({ message: "Consent not found" });
  }

  consent.status = status;
  await consent.save();

  res.json(consent);
};