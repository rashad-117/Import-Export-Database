const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Product', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    sku: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 }
  }, { tableName: 'products' });
};
