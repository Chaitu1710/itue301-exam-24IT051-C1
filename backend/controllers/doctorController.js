const NodeCache = require('node-cache');
const Doctor = require('../models/Doctor');

const doctorCache = new NodeCache({ stdTTL: 60 });
const DOCTORS_CACHE_KEY = 'doctors:all';

const getDoctors = async (req, res, next) => {
  try {
    const cachedDoctors = doctorCache.get(DOCTORS_CACHE_KEY);
    if (cachedDoctors) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        count: cachedDoctors.length,
        data: cachedDoctors,
      });
    }

    const doctors = await Doctor.find().sort({ name: 1 }).lean();
    doctorCache.set(DOCTORS_CACHE_KEY, doctors);
    res.set('X-Cache', 'MISS');

    return res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    return next(error);
  }
};

const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;

    if (typeof isAvailable !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isAvailable must be a boolean value',
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      id,
      { isAvailable },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    doctorCache.del(DOCTORS_CACHE_KEY);

    return res.status(200).json({
      success: true,
      message: 'Doctor availability updated successfully',
      data: doctor,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDoctors,
  updateDoctor,
};

