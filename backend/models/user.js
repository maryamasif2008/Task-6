const { DataTypes } = require("sequelize");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  avatar: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  userType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cnic: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  cnic_front: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  cnic_back: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  joiningDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  terminatedDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isTeamLead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  isTerminated: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  teamLeadId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
});

module.exports = User;
