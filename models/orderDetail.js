const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('OrderDetail', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    orderId: { type: DataTypes.INTEGER },
    productId: { type: DataTypes.INTEGER },
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    unitPrice: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 }
  }, { tableName: 'order_details' });
};
