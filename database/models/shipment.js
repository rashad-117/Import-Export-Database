const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Shipment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    orderId: { type: DataTypes.INTEGER },
    shippedDate: { type: DataTypes.DATE },
    carrier: { type: DataTypes.STRING },
    trackingNumber: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING, defaultValue: 'pending' }
  }, { tableName: 'shipments' });
};
