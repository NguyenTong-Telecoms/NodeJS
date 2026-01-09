// import { Sequelize } from '@sequelize/core';
// import { SqliteDialect } from '@sequelize/sqlite3';
const {Sequelize} = require("sequelize");

const sequelize = new Sequelize('benhvien','root',null, {
    host: 'localhost',
    dialect: 'mysql'
});


const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1); // dừng app nếu DB lỗi
  }
};

module.exports = connectDB;
// export default connectDB;


