const mongoose = require("mongoose");

// Flexible schema (accepts any Excel columns)
const ExcelSchema = new mongoose.Schema({}, { strict: false });

module.exports = mongoose.model("ExcelData", ExcelSchema);
