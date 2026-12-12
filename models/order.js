const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    customerId: { type: DataTypes.INTEGER },
    orderDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    totalAmount: { type: DataTypes.DECIMAL(12,2), defaultValue: 0 },
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, { tableName: 'orders' });
};
