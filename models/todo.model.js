const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Todo", TodoSchema);
