const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    // Ambil token dari header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Tidak ada token, akses ditolak!' });
    }

    // Ambil tokennya saja (hapus kata "Bearer ")
    const token = authHeader.split(' ')[1];

    // Verifikasi token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Simpan data user ke request
    req.user = decoded;

    // Lanjut ke route berikutnya
    next();

  } catch (error) {
    res.status(401).json({ message: 'Token tidak valid!' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses ditolak! Hanya admin.' });
  }
  next();
};

module.exports = { protect, adminOnly };