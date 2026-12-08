const crypto = require('crypto');

const generateAppointmentNo = () => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MS-${datePart}-${randomPart}`;
};

module.exports = generateAppointmentNo;

