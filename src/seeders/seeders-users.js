'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('Users', [
      {
        firstName: 'NguyenBach',
        lastName: 'Tong',
        email: 'nguyenbachtong@gmail.com',
        passwork: '123456',
        gender: '1',
        address: 'BENTRE',
        typeRole: 'ROLE',
        keyRole: 'R1',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  async down(queryInterface, Sequelize) {

  }
};
