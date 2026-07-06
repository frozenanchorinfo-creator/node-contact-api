const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "لطفاً نام را وارد کنید"]
  },
  phone: {
    type: String,
    required: [true, "لطفاً شماره تماس را وارد کنید"],
    unique: true // جلوگیری از ثبت شماره تکراری
  },
  email: {
    type: String,
    required: [true, "لطفاً ایمیل را وارد کنید"],
    unique: true
  }
}, {
  timestamps: true // ثبت خودکار زمان ساخت و ویرایش (createdAt, updatedAt)
});

module.exports = mongoose.model("User", UserSchema);
