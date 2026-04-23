const Order = require('../models/Order');
const Product = require('../models/Product');

// CREATE order baru
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    // Hitung total harga & validasi stok
    let totalPrice = 0;
    const orderItems = [];

    for (let item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({ message: `Produk tidak ditemukan` });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Stok ${product.name} tidak cukup` });
      }

      totalPrice += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });

      // Kurangi stok
      await Product.findByIdAndUpdate(item.productId, {
        stock: product.stock - item.quantity
      });
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalPrice,
      shippingAddress
    });

    res.status(201).json({ message: 'Order berhasil dibuat!', order });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET semua order milik user yang login
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product', 'name price image');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET semua order (admin only)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product', 'name price');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE status order (admin only)
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order tidak ditemukan' });
    }
    res.json({ message: 'Status order diupdate!', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };