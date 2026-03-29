const { prisma } = require('../config/db');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.addOrderItems = async (req, res, next) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items' });
    } else {
      const order = await prisma.order.create({
        data: {
          userId: req.user.id,
          shippingAddress,
          paymentMethod,
          itemsPrice,
          taxPrice,
          shippingPrice,
          totalPrice,
          orderItems: {
            create: orderItems.map(item => ({
              productId: item.product,
              name: item.name,
              qty: item.qty,
              image: item.image,
              price: item.price
            }))
          }
        },
        include: { orderItems: true }
      });

      res.status(201).json({ 
        success: true, 
        order: { ...order, _id: order.id } 
      });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        user: { select: { name: true, email: true } },
        orderItems: true
      }
    });

    if (order) {
      res.status(200).json({ 
        success: true, 
        order: { ...order, _id: order.id } 
      });
    } else {
      res.status(404).json({ success: false, message: 'Order not found' });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
exports.updateOrderToPaid = async (req, res, next) => {
  try {
    let order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: { orderItems: true }
    });

    if (order) {
      const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;

      let isVerified = false;
      
      // If it's a mock order, skip real signature check
      if (razorpay_order_id?.startsWith('order_mock_')) {
          isVerified = true;
      } else {
          // Verify real razorpay signature
          const body = razorpay_order_id + "|" + razorpay_payment_id;
          const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');
          
          if (expectedSignature === razorpay_signature) {
              isVerified = true;
          }
      }

      if (isVerified) {
        // Reduce stock
        for (const item of order.orderItems) {
          const product = await prisma.product.findUnique({ where: { id: item.productId } });
          if(product) {
            await prisma.product.update({
              where: { id: item.productId },
              data: { stock: product.stock - item.qty }
            });
          }
        }

        const updatedOrder = await prisma.order.update({
          where: { id: req.params.id },
          data: {
            isPaid: true,
            paidAt: new Date(),
            paymentResult: {
              razorpay_payment_id: razorpay_payment_id || `pay_mock_${Date.now()}`,
              razorpay_order_id,
              razorpay_signature,
            }
          },
          include: { orderItems: true }
        });

        res.status(200).json({ 
          success: true, 
          order: { ...updatedOrder, _id: updatedOrder.id } 
        });
      } else {
         res.status(400).json({ success: false, message: 'Invalid payment signature' });
      }
    } else {
      res.status(404).json({ success: false, message: 'Order not found' });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
exports.updateOrderToDelivered = async (req, res, next) => {
  try {
    const orderExists = await prisma.order.findUnique({ where: { id: req.params.id } });

    if (orderExists) {
      const updatedOrder = await prisma.order.update({
        where: { id: req.params.id },
        data: {
          isDelivered: true,
          deliveredAt: new Date(),
          orderStatus: 'Delivered'
        },
        include: { orderItems: true }
      });
      res.status(200).json({ 
        success: true, 
        order: { ...updatedOrder, _id: updatedOrder.id } 
      });
    } else {
      res.status(404).json({ success: false, message: 'Order not found' });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { orderItems: true }
    });
    const ordersWithId = orders.map(o => ({ ...o, _id: o.id }));
    res.status(200).json({ success: true, orders: ordersWithId });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true } },
        orderItems: true
      }
    });
    const ordersWithId = orders.map(o => ({ ...o, _id: o.id }));
    res.status(200).json({ success: true, orders: ordersWithId });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Razorpay order
// @route   POST /api/orders/razorpay
// @access  Private
exports.createRazorpayOrder = async (req, res, next) => {
  try {
    const { amount } = req.body;
    
    // Check if keys are placeholders
    const isPlaceholder = !process.env.RAZORPAY_KEY_ID || 
                          process.env.RAZORPAY_KEY_ID.includes('placeholder');

    if (isPlaceholder) {
      console.warn('Using MOCK Razorpay order for development/demo purposes');
      return res.status(200).json({
        success: true,
        order: {
          id: `order_mock_${Date.now()}`,
          amount: amount * 100,
          currency: 'INR'
        }
      });
    }

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: "receipt_order_" + Date.now(),
    };

    const order = await instance.orders.create(options);
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error('Razorpay Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
