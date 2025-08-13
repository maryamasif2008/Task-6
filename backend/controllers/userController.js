const asyncHandler = require("express-async-handler");
const { User } = require("../models");

const createUser = asyncHandler(async (req, res) => {
  try {
    const {
      name, email, avatar, userType,
      cnic, cnic_front, cnic_back, phone, joiningDate,
      terminatedDate, status, isTeamLead, isTerminated, teamLeadId
    } = req.body;

    if (!name || !email || !userType || !cnic || !joiningDate || !status) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const password = 'check_in_123';
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const existingCnic = await User.findOne({ where: { cnic } });
    if (existingCnic) {
      return res.status(400).json({ message: "Cnic already exists" });
    }

    const existingPhone = await User.findOne({ where: { phone } });
    if (existingPhone) {
      return res.status(400).json({ message: "Phone already exists" });
    }

    const newUser = await User.create({
      name, email, avatar, userType,
      cnic, cnic_front, cnic_back, phone, password,
      joiningDate, terminatedDate, status, isTeamLead, isTerminated, teamLeadId
    });

    if (newUser) {
      res.status(200).json({
        data: { newUser },
        succeeded: true,
        message: "User created successfully"
      });
    } else {
      res.status(400);
      throw new Error("Invalid user data");
    }
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "An internal error occurred" });
  }
});

module.exports = { createUser };
