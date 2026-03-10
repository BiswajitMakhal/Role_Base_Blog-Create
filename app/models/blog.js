const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "blog",
    },
    is_approve: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const blogModel = mongoose.model("blog", blogSchema);

module.exports = blogModel;
