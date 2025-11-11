const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nameAr: { type: String, required: true },
  nameEn: { type: String, required: true },
  price: { type: Number, required: true },
  descriptionAr: { type: String },
  descriptionEn: { type: String },
});

module.exports = mongoose.model('Product', productSchema);
