const { prisma } = require('../config/db');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res, next) => {
  try {
    const { keyword, category, brand, minPrice, maxPrice, sort, pageNumber, limit } = req.query;
    
    let where = {};

    // Keyword Search
    if (keyword) {
      where.name = { contains: keyword };
    }

    // Category Filter
    if (category && category !== 'All') {
      where.category = category;
    }

    // Brand Filter
    if (brand && brand !== 'All') {
      where.brand = brand;
    }

    // Price Filter
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }

    const pageSize = Number(limit) || 12;
    const page = Number(pageNumber) || 1;

    // Sorting
    let orderBy = { createdAt: 'desc' };
    if (sort === 'priceAsc') orderBy = { price: 'asc' };
    if (sort === 'priceDesc') orderBy = { price: 'desc' };
    if (sort === 'ratingDesc') orderBy = { ratings: 'desc' };

    const count = await prisma.product.count({ where });
    const products = (await prisma.product.findMany({
      where,
      orderBy,
      take: pageSize,
      skip: pageSize * (page - 1)
    })).map(p => ({ ...p, _id: p.id }));

    res.status(200).json({
      success: true,
      products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: {
        reviews: {
          include: { user: true }
        }
      }
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const productWithId = { ...product, _id: product.id };
    res.status(200).json({ success: true, product: productWithId });
  } catch (err) {
    next(err);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = async (req, res, next) => {
  try {
    const data = { ...req.body };
    delete data._id;
    delete data.id;
    delete data.userId;
    delete data.createdAt;
    delete data.updatedAt;
    
    const product = await prisma.product.create({ 
      data: { ...data, userId: req.user.id } 
    });

    res.status(201).json({
      success: true,
      product
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await prisma.product.findUnique({ where: { id: req.params.id } });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const data = { ...req.body };
    delete data._id;
    delete data.id;
    delete data.userId;
    delete data.createdAt;
    delete data.updatedAt;

    product = await prisma.product.update({
      where: { id: req.params.id },
      data
    });

    res.status(200).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id } });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await prisma.product.delete({ where: { id: req.params.id } });

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
exports.createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: { reviews: true }
    });

    if (product) {
      const alreadyReviewed = product.reviews.find(
        (r) => r.userId === req.user.id
      );

      if (alreadyReviewed) {
        return res.status(400).json({ success: false, message: 'Product already reviewed' });
      }

      await prisma.review.create({
        data: {
          name: req.user.name,
          rating: Number(rating),
          comment,
          userId: req.user.id,
          productId: req.params.id
        }
      });

      const updatedProduct = await prisma.product.findUnique({
        where: { id: req.params.id },
        include: { reviews: true }
      });

      const numReviews = updatedProduct.reviews.length;
      const ratings =
        updatedProduct.reviews.reduce((acc, item) => item.rating + acc, 0) /
        (numReviews || 1);

      await prisma.product.update({
        where: { id: req.params.id },
        data: { numReviews, ratings }
      });

      res.status(201).json({ success: true, message: 'Review added' });
    } else {
      res.status(404).json({ success: false, message: 'Product not found' });
    }
  } catch (err) {
    next(err);
  }
};
