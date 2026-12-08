const env = require('../config/env');
const db = require('../db/connection');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

const SAMPLE_DOCTORS = [
  {
    name: 'Dr. Ananya Mehta',
    specialization: 'General Medicine',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Kulkarni',
    specialization: 'Cardiology',
    consultationFee: 1200,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Nair',
    specialization: 'Dermatology',
    consultationFee: 800,
    isAvailable: true,
  },
  {
    name: 'Dr. Vikram Joshi',
    specialization: 'Orthopedics',
    consultationFee: 900,
    isAvailable: false,
  },
];

async function seedDoctors() {
  try {
    await db.connect(env.mongoUri);

    let insertedCount = 0;
    for (const doctorData of SAMPLE_DOCTORS) {
      const existing = await Doctor.findOne({
        name: doctorData.name,
        specialization: doctorData.specialization,
      });
      if (!existing) {
        await Doctor.create(doctorData);
        insertedCount += 1;
      }
    }

    const existingDoctorAccount = await User.findOne({ email: 'doctor@medislot.com' });
    let doctorAccountCreated = false;
    if (!existingDoctorAccount) {
      await User.create({
        name: 'Dr. Ananya Mehta',
        email: 'doctor@medislot.com',
        password: process.env.SEED_DOCTOR_PASSWORD || 'Doctor@123',
        phone: '9876543210',
        role: 'doctor',
      });
      doctorAccountCreated = true;
    }

    console.log(
      `Doctor seed complete. Inserted ${insertedCount} new doctor(s) (${SAMPLE_DOCTORS.length} total sample entries checked). Sample doctor login ${doctorAccountCreated ? 'created' : 'already exists'} (doctor@medislot.com).`
    );
  } catch (error) {
    console.error(`Doctor seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await db.disconnect();
  }
}

seedDoctors();
