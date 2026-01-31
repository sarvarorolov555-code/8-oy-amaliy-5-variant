const Order = require('../models/order');

// CREATE
exports.createOrder = async (req, res) => {
    try {
        const { customerName, productName, quantity, totalPrice, status } = req.body;

        if (quantity <= 0) {
            return res.status(400).json({ message: 'Quantity must be greater than 0' });
        }

        if (status && !['pending', 'shipped', 'delivered'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }

        const order = new Order({ customerName, productName, quantity, totalPrice, status });
        await order.save();

        res.status(201).json({ message: 'Order created successfully', data: order });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// READ ALL
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        res.json({ data: orders });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// READ ONE
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json({ data: order });
    } catch (error) {
        res.status(404).json({ message: 'Order not found' });
    }
};

// UPDATE
exports.updateOrder = async (req, res) => {
    try {
        const { customerName, productName, quantity, totalPrice, status } = req.body;

        if (quantity !== undefined && quantity <= 0) {
            return res.status(400).json({ message: 'Quantity must be greater than 0' });
        }

        if (status && !['pending', 'shipped', 'delivered'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { customerName, productName, quantity, totalPrice, status },
            { new: true, runValidators: true }
        );

        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json({ message: 'Order updated successfully', data: order });
    } catch (error) {
        res.status(404).json({ message: 'Order not found' });
    }
};

// DELETE
exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json({ message: 'Order deleted successfully' });
    } catch (error) {
        res.status(404).json({ message: 'Order not found' });
    }
};
