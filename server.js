const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// رابط MongoDB Atlas (يجب تغييره عند الرفع للسحابة)
const MONGO_URI = process.env.MONGODB_URI ||'mongodb://sadiaia73_db_user:zxUDtUSEAZ9D96Mv@ac-rqsxput-shard-00-00.kex18yf.mongodb.net:27017,ac-rqsxput-shard-00-01.kex18yf.mongodb.net:27017,ac-rqsxput-shard-00-02.kex18yf.mongodb.net:27017/?ssl=true&replicaSet=atlas-9bz9l9-shard-0&authSource=admin&appName=ClusterKidsStore';

mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB Atlas ✅"))
    .catch(e => console.log("Error ❌", e));

const Order = mongoose.model('Order', new mongoose.Schema({
    productName: String,
    price: Number,
    phone: String,
    wilaya: String,
    baladiya: String,
    deliveryType: String,
    deliveryFee: Number,
    totalPrice: Number,
    date: { type: Date, default: Date.now }
}));

app.post('/api/orders', async (req, res) => {
    try {
        const order = new Order(req.body);
        await order.save();
        res.status(201).json({ success: true });
    } catch(e) { res.status(500).json(e); }
});

app.get('/api/admin/orders', async (req, res) => {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));