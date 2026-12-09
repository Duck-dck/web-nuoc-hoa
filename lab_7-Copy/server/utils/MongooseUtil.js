const mongoose = require('mongoose');

// Dùng biến môi trường MONGODB_URI trên Render, fallback về URI mặc định nếu chạy local
const uri =
  process.env.MONGODB_URI ||
  'mongodb+srv://admin:Thinh2005@cluster0.sr4aluo.mongodb.net/shopping?appName=Cluster0';

mongoose
  .connect(uri)
  .then(() => {
    console.log('✅ Kết nối thành công đến MongoDB');
  })
  .catch((err) => {
    console.error('❌ Lỗi kết nối MongoDB:', err);
  });

module.exports = mongoose;
