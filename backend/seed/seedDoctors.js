require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

const DOCTORS = [
  {
    name: 'Dr. Aarav Mehta',
    specialization: 'Cardiology',
    consultationFee: 800,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Nair',
    specialization: 'Dermatology',
    consultationFee: 600,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Kulkarni',
    specialization: 'Orthopedics',
    consultationFee: 900,
    isAvailable: true,
  },
  {
    name: 'Dr. Sneha Desai',
    specialization: 'Pediatrics',
    consultationFee: 500,
    isAvailable: false,
  },
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medislot';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Doctor.deleteMany({});
    const insertedDoctors = await Doctor.insertMany(DOCTORS);
    console.log(`Seeded ${insertedDoctors.length} doctors (including unavailable doctor).`);

    // Seed a default doctor login account for DoctorPanel testing if not present
    const doctorEmail = 'doctor@medislot.com';
    const existingDoctorUser = await User.findOne({ email: doctorEmail });
    if (!existingDoctorUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Doctor@123', salt);
      await User.create({
        name: 'Dr. Aarav Mehta',
        email: doctorEmail,
        password: hashedPassword,
        phone: '9876543210',
        role: 'doctor',
      });
      console.log('Seeded default doctor user: doctor@medislot.com / Doctor@123');
    }

    await mongoose.disconnect();
    console.log('Seeding completed.');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();

