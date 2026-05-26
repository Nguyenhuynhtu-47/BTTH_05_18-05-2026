const User = require('./User');
const Otp = require('./OTP');
const Category = require('./Category');
const Brand = require('./Brand');
const Product = require('./Product');
const ProductImage = require('./ProductImage');

Category.hasMany(Product, { foreignKey: { name: 'categoryId', allowNull: false } });
Product.belongsTo(Category, { foreignKey: { name: 'categoryId', allowNull: false } });

Brand.hasMany(Product, { foreignKey: { name: 'brandId', allowNull: false } });
Product.belongsTo(Brand, { foreignKey: { name: 'brandId', allowNull: false } });

Product.hasMany(ProductImage, {
    foreignKey: { name: 'productId', allowNull: false },
    as: 'images'
});
ProductImage.belongsTo(Product, {
    foreignKey: { name: 'productId', allowNull: false },
    as: 'product'
});

module.exports = {
    User,
    Otp,
    Category,
    Brand,
    Product,
    ProductImage
};
