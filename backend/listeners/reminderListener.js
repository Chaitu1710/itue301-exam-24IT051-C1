const appointmentEvents = require('../events/appointmentEvents');

let isRegistered = false;

const registerReminderListener = () => {
  if (isRegistered) {
    return;
  }

  appointmentEvents.on('appointment-booked', async (payload) => {
    try {
      const startTime = new Date().toISOString();
      console.log(`[REMINDER] start ${startTime} | ${payload.appointmentNo} | ${payload.doctorName} | ${payload.date} ${payload.timeSlot}`);

      // Simulate SMS reminder taking 2 seconds
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const doneTime = new Date().toISOString();
      console.log(`[REMINDER] done ${doneTime} | ${payload.appointmentNo}`);
    } catch (error) {
      console.error(`[REMINDER] error: ${error.message}`);
    }
  });

  isRegistered = true;
};

module.exports = registerReminderListener;

