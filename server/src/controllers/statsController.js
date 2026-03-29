const { prisma } = require('../config/db');

// @desc    Get dashboard stats
// @route   GET /api/stats
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const firstDayOfYear = new Date(today.getFullYear(), 0, 1);

    // 1. Revenue Stats (Today, Month, Year)
    const paidOrders = await prisma.order.findMany({
      where: { isPaid: true },
      select: { totalPrice: true, paidAt: true }
    });

    let totalRevenue = 0;
    let todayRevenue = 0;
    let monthRevenue = 0;
    let yearRevenue = 0;

    paidOrders.forEach(order => {
      totalRevenue += order.totalPrice;
      const paidAt = new Date(order.paidAt);
      if (paidAt >= today) todayRevenue += order.totalPrice;
      if (paidAt >= firstDayOfMonth) monthRevenue += order.totalPrice;
      if (paidAt >= firstDayOfYear) yearRevenue += order.totalPrice;
    });

    const revenueStats = { totalRevenue, todayRevenue, monthRevenue, yearRevenue };

    // 2. Sales by Category
    const soldItems = await prisma.orderItem.findMany({
      where: { order: { isPaid: true } },
      include: { product: { select: { category: true } } }
    });

    const categoryMap = {};
    soldItems.forEach(item => {
      const cat = item.product?.category || 'Unknown';
      if (!categoryMap[cat]) {
        categoryMap[cat] = { _id: cat, count: 0, revenue: 0 };
      }
      categoryMap[cat].count += item.qty;
      categoryMap[cat].revenue += (item.qty * item.price);
    });
    
    const categoryStats = Object.values(categoryMap).sort((a, b) => b.count - a.count);

    // 3. Monthly Sales History (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentOrders = await prisma.order.findMany({
      where: { isPaid: true, paidAt: { gte: thirtyDaysAgo } },
      select: { paidAt: true, totalPrice: true }
    });

    const monthlyMap = {};
    recentOrders.forEach(order => {
      const dateStr = new Date(order.paidAt).toISOString().split('T')[0];
      if (!monthlyMap[dateStr]) {
        monthlyMap[dateStr] = { _id: dateStr, total: 0, orders: 0 };
      }
      monthlyMap[dateStr].total += order.totalPrice;
      monthlyMap[dateStr].orders += 1;
    });

    const monthlySales = Object.values(monthlyMap).sort((a, b) => a._id.localeCompare(b._id));

    // 4. Product Availability
    const products = await prisma.product.findMany({
      select: { stock: true }
    });

    let totalProducts = products.length;
    let outOfStock = 0;
    let lowStock = 0;

    products.forEach(p => {
      if (p.stock === 0) outOfStock++;
      else if (p.stock <= 5) lowStock++;
    });

    const stock = { totalProducts, outOfStock, lowStock };

    res.status(200).json({
      success: true,
      revenue: revenueStats,
      categories: categoryStats,
      monthlySales,
      stock
    });
  } catch (err) {
    next(err);
  }
};
