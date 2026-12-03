
const mongoose = require('mongoose');

const mydataSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true,
    minlength: [2, 'Category must be at least 2 characters long']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.models.Mydata ||
  mongoose.model('Mydata', mydataSchema, 'mydatas');
