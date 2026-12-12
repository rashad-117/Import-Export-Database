const Sequelize = require('sequelize');
const sequelize = require('../config/database');
const bcrypt = require('bcrypt');

const User = require('./user')(sequelize);
const Customer = require('./customer')(sequelize);
const Product = require('./product')(sequelize);
const Order = require('./order')(sequelize);
const OrderDetail = require('./orderDetail')(sequelize);
const Payment = require('./payment')(sequelize);
const Shipment = require('./shipment')(sequelize);

// Associations
Customer.hasMany(Order, { foreignKey: 'customerId', onDelete: 'SET NULL' });
Order.belongsTo(Customer, { foreignKey: 'customerId' });

Order.hasMany(OrderDetail, { foreignKey: 'orderId', onDelete: 'CASCADE' });
OrderDetail.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderDetail, { foreignKey: 'productId', onDelete: 'SET NULL' });
OrderDetail.belongsTo(Product, { foreignKey: 'productId' });

Order.hasMany(Payment, { foreignKey: 'orderId', onDelete: 'CASCADE' });
Payment.belongsTo(Order, { foreignKey: 'orderId' });

Order.hasOne(Shipment, { foreignKey: 'orderId', onDelete: 'SET NULL' });
Shipment.belongsTo(Order, { foreignKey: 'orderId' });

async function seedAdmin(){
  const adminUser = await User.findOne({ where: { username: 'admin' } });
  if(!adminUser){
    const hash = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', passwordHash: hash, role: 'admin' });
    console.log('Seeded admin user: admin / admin123');
  }
}

module.exports = {
  sequelize,
  Sequelize,
  models: { User, Customer, Product, Order, OrderDetail, Payment, Shipment },
  seedAdmin
};
