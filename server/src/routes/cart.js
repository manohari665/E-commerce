import { Router } from 'express';
import CartItem from '../schemas/Cart.js';
import Product from '../schemas/Product.js';

const router = Router();

router.get('/', async (_req, res) => {
  const items = await CartItem.find({}).populate('productId').lean();
  res.json(items);
});

router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let item = await CartItem.findOne({ productId });
    const newQty = (item?.quantity || 0) + Number(quantity);

    const totalPrice = product.price * newQty;

    if (item) {
      item.quantity = newQty;
      item.totalPrice = totalPrice;
      await item.save();
    } else {
      item = await CartItem.create({ productId, quantity: newQty, totalPrice });
    }

    const items = await CartItem.find({}).populate('productId').lean();
    res.status(201).json(items);
  } catch (err) {
    res.status(400).json({ message: 'Bad request' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const { quantity } = req.body; // absolute new quantity
    if (typeof quantity !== 'number') return res.status(400).json({ message: 'quantity is required' });

    const item = await CartItem.findById(req.params.id).populate('productId');
    if (!item) return res.status(404).json({ message: 'Cart item not found' });

    if (quantity <= 0) {
      await CartItem.findByIdAndDelete(req.params.id);
    } else {
      item.quantity = quantity;
      item.totalPrice = item.productId.price * quantity;
      await item.save();
    }

    const items = await CartItem.find({}).populate('productId').lean();
    res.json(items);
  } catch (err) {
    res.status(400).json({ message: 'Invalid request' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    const items = await CartItem.find({}).populate('productId').lean();
    res.json(items);
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

export default router;
