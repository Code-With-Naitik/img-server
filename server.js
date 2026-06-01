import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dns from 'dns';
import fs from 'fs';

dns.setDefaultResultOrder('ipv4first');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve directory paths in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// ====================================================
// 🔌 MONGODB DATABASE CONNECTIVITY
// ====================================================

const mongoUri = process.env.MONGO_URI || "mongodb+srv://naitikraiyani88_db_user:Naitik.41105@cluster0.dldars6.mongodb.net/ai_fashion_studio?retryWrites=true&w=majority";

mongoose.connect(mongoUri)
  .then(() => console.log('   MongoDB Atlas Database Connected Successfully.'))
  .catch(err => console.error('   MongoDB Connection Error:', err));

// ====================================================
// 📝 MONGOOSE SCHEMAS & MODELS DEFINITIONS
// ====================================================

const freeSampleSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: { type: String, required: true },
  whatsapp: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  fileName: { type: String, default: 'sample_fabric.jpg' },
  status: { type: String, default: 'Queued in GPUs' },
  submittedAt: { type: Date, default: Date.now }
});

const FreeSample = mongoose.model('FreeSample', freeSampleSchema);

const orderSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  whatsapp: { type: String, required: true },
  background: { type: String, required: true },
  modelType: { type: String, required: true },
  notes: { type: String, default: 'None' },
  fileName: { type: String, default: 'flat_mesh.png' },
  price: { type: Number, default: 299 },
  status: { type: String, default: 'Analyzing Fabric Meshes' },
  orderedAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

const contactMessageSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  whatsapp: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, default: 'Unassigned' },
  sentAt: { type: Date, default: Date.now }
});

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);

const portfolioItemSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  category: { type: String, required: true },
  title: { type: String, required: true },
  img: { type: String, required: true },
  location: { type: String, required: true },
  model: { type: String, required: true },
  time: { type: String, required: true }
});

const PortfolioItem = mongoose.model('PortfolioItem', portfolioItemSchema);

// ====================================================
// 🌱 AUTOMATIC DATABASE SEEDER (PROVISION MOCK DATA)
// ====================================================

const seedDatabase = async () => {
  try {
    const sampleCount = await FreeSample.countDocuments();
    if (sampleCount === 0) {
      await FreeSample.insertMany([
        {
          id: "SMPL-882910",
          name: "Anishka Verma",
          whatsapp: "+91 88888 88888",
          brand: "Verma Silks",
          category: "Saree",
          fileName: "kanjeevaram_flat_lay.jpg",
          status: "Rendered & Sent",
          submittedAt: new Date("2026-05-22T10:15:30.000Z")
        },
        {
          id: "SMPL-441029",
          name: "Rohan Sen",
          whatsapp: "+91 99999 11111",
          brand: "Kora Couture",
          category: "Kurti",
          fileName: "indigo_kurti.png",
          status: "Queued in GPUs",
          submittedAt: new Date("2026-05-22T14:45:00.000Z")
        }
      ]);
      console.log('      Free Sample seed inserted.');
    }

    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      await Order.insertMany([
        {
          id: "ORD-990281",
          name: "Anjali Menon",
          brand: "Vedic Weaves",
          category: "Lehenga",
          whatsapp: "+91 98765 43210",
          background: "Royal Palace Courtyard",
          modelType: "Heritage North Indian Face",
          notes: "Please drape the golden zari border over the left shoulder.",
          fileName: "crimson_lehenga_flat.jpg",
          price: 299,
          status: "Analyzing Fabric Meshes",
          orderedAt: new Date("2026-05-22T11:30:15.000Z")
        },
        {
          id: "ORD-110294",
          name: "Meera Nair",
          brand: "Nair Heritage",
          category: "Saree",
          whatsapp: "+91 77777 77777",
          background: "Contemporary Luxury Cafe",
          modelType: "Classic South Indian Face",
          notes: "Prefer golden hour lighting matching south temple designs.",
          fileName: "emerald_silk_lay.jpg",
          price: 999,
          status: "Completed",
          orderedAt: new Date("2026-05-21T09:12:44.000Z")
        }
      ]);
      console.log('      Order seed inserted.');
    }

    const msgCount = await ContactMessage.countDocuments();
    if (msgCount === 0) {
      await ContactMessage.insertMany([
        {
          id: "MSG-661029",
          name: "Suresh Rao",
          email: "suresh@raoethnic.com",
          whatsapp: "+91 90000 90000",
          message: "Interested in bulk automation. We launch 200+ sarees every month. Do you offer bulk custom API rates?",
          status: "Active Review",
          sentAt: new Date("2026-05-22T08:30:00.000Z")
        },
        {
          id: "MSG-339281",
          name: "Prerna Joshi",
          email: "prerna@joshiweaves.in",
          whatsapp: "+91 95555 55555",
          message: "Can you train a custom face model specifically for our brand's exclusive rights?",
          status: "Unassigned",
          sentAt: new Date("2026-05-22T16:10:22.000Z")
        }
      ]);
      console.log('      Contact messages seed inserted.');
    }

    const portfolioCount = await PortfolioItem.countDocuments();
    if (portfolioCount === 0) {
      await PortfolioItem.insertMany([
        {
          id: 1,
          category: 'sarees',
          title: 'Royal Crimson Banarasi Saree',
          img: '/after_saree.png',
          location: 'City Palace, Udaipur',
          model: 'Royal Empress Model',
          time: 'Palace Golden Hour'
        },
        {
          id: 2,
          category: 'sarees',
          title: 'Imperial Emerald Chanderi Saree',
          img: '/model_green.png',
          location: 'Heritage Haveli, Jaipur',
          model: 'Elegant North Indian Model',
          time: 'Warm Evening Light'
        },
        {
          id: 3,
          category: 'sarees',
          title: 'Kanjeevaram Silk Brocade Saree',
          img: '/model_purple.png',
          location: 'Luxury Suite, Taj Mumbai',
          model: 'Boutique Portrait Model',
          time: 'Soft Interior Window Light'
        },
        {
          id: 4,
          category: 'sarees',
          title: 'Golden Zari Ivory Kanjeevaram Saree',
          img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
          location: 'Arambagh Heritage Pavilions',
          model: 'Classic South Indian Model',
          time: 'Golden Daylight Sun'
        },
        {
          id: 5,
          category: 'lehengas',
          title: 'Royal Crimson Velvet Lehenga',
          img: 'https://images.unsplash.com/photo-1610030470208-eb1a9c39474b?q=80&w=800&auto=format&fit=crop',
          location: 'Udaipur Palace Lake View',
          model: 'Bridal Portrait Archetype',
          time: 'Royal Sunset Glow'
        },
        {
          id: 6,
          category: 'lehengas',
          title: 'Traditional Gold Zardozi Bridal Lehenga',
          img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
          location: 'Royal Haveli Courtyard',
          model: 'Classic North Indian Model',
          time: 'Direct Sunlight & Shadows'
        },
        {
          id: 7,
          category: 'kurtis',
          title: 'Aesthetic Indigo Cotton Kurti',
          img: 'https://images.unsplash.com/photo-1608963503737-f3329246b7a0?q=80&w=800&auto=format&fit=crop',
          location: 'Contemporary Cafe, Mumbai',
          model: 'Modern Fusion Archetype',
          time: 'Bright Morning Light'
        },
        {
          id: 8,
          category: 'kurtis',
          title: 'Casual Linen Pastel Kurtis',
          img: 'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?q=80&w=800&auto=format&fit=crop',
          location: 'Minimalist Studio Loft',
          model: 'Chic Urban Archetype',
          time: 'Clean Daylight Studio'
        },
        {
          id: 9,
          category: 'jewelry',
          title: 'Antique Polki Royal Necklace',
          img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
          location: 'Fine Art Studio Portrait',
          model: 'Classic Indian Model',
          time: 'Dramatic Chiaroscuro Studio'
        },
        {
          id: 10,
          category: 'jewelry',
          title: 'Heritage Temple Gold Bangles',
          img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
          location: 'Fine Art Studio Portrait',
          model: 'Heritage Indian Model',
          time: 'Warm Ambient Studio'
        },
        {
          id: 11,
          category: 'sarees',
          title: 'Vibrant Sunshine Yellow Silk Saree',
          img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop',
          location: 'Jaisalmer Desert Haveli',
          model: 'Chic Festive Archetype',
          time: 'Bright Mid-day Sun'
        },
        {
          id: 12,
          category: 'sarees',
          title: 'Classic Red Banarasi Bridal Saree',
          img: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=800&auto=format&fit=crop',
          location: 'Sacred Temple Pavilions, Varanasi',
          model: 'Bridal Traditional Model',
          time: 'Early Dawn Ambient Light'
        },
        {
          id: 13,
          category: 'sarees',
          title: 'Modern Indigo Georgette Saree',
          img: 'https://images.unsplash.com/photo-1631856955409-dfb5c2a13f70?q=80&w=800&auto=format&fit=crop',
          location: 'Marine Drive Horizon, Mumbai',
          model: 'Contemporary Indigo Muse',
          time: 'Overcast Evening Light'
        },
        {
          id: 14,
          category: 'lehengas',
          title: 'Deep Maroon Velvet Embroidered Lehenga',
          img: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800&auto=format&fit=crop',
          location: 'Mehrangarh Fort Veranda',
          model: 'Regal Rajputana Bride',
          time: 'Golden Sun Rays'
        },
        {
          id: 15,
          category: 'lehengas',
          title: 'Peacock Blue Silk Lehenga Choli',
          img: 'https://images.unsplash.com/photo-1612459284970-e8f027596582?q=80&w=800&auto=format&fit=crop',
          location: 'Luxury Palace Terrace, Udaipur',
          model: 'Modern Ethnic Empress',
          time: 'Misty Blue Hour Sunset'
        },
        {
          id: 16,
          category: 'kurtis',
          title: 'Emerald Green Floral A-Line Kurti',
          img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
          location: 'Chic Botanical Gardens, Pune',
          model: 'Elegant Everyday Muse',
          time: 'Soft Filtered Forest Sun'
        },
        {
          id: 17,
          category: 'lehengas',
          title: 'Imperial Ivory Gold Chanderi Lehenga',
          img: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=800&auto=format&fit=crop',
          location: 'Royal Gardens, Gwalior',
          model: 'Imperial Heritage Muse',
          time: 'Dusk Golden Glow'
        },
        {
          id: 18,
          category: 'jewelry',
          title: 'Heritage Royal Jhumka Earrings',
          img: 'https://images.unsplash.com/photo-1611601679655-7c8bc197f0c6?q=80&w=800&auto=format&fit=crop',
          location: 'Fine Art Portrait Studio',
          model: 'Elite Heritage Muse',
          time: 'Dramatic Chiaroscuro'
        },
        {
          id: 19,
          category: 'lehengas',
          title: 'Maroon Zardozi Velvet Bridal Lehenga',
          img: 'https://images.unsplash.com/photo-1631857455684-a54a2f03665f?q=80&w=800&auto=format&fit=crop',
          location: 'Vintage Palace Suite, Jaipur',
          model: 'Royal Rajputana Bride',
          time: 'Cinematic Ambient Light'
        },
        {
          id: 20,
          category: 'kurtis',
          title: 'Contemporary Pastel Floral Kurti',
          img: 'https://images.unsplash.com/photo-1621012430307-b4774b78d3cb?q=80&w=800&auto=format&fit=crop',
          location: 'Minimalist Terrace Garden',
          model: 'Chic Urban Muse',
          time: 'Soft Natural Day Light'
        },
        {
          id: 21,
          category: 'jewelry',
          title: 'Traditional Gold Wrist cuffs',
          img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop',
          location: 'Fine Art Macro Studio',
          model: 'Traditional Indian Model',
          time: 'Spotlight Shadow'
        },
        {
          id: 22,
          category: 'kurtis',
          title: 'Sage Green Silk Kurti Set',
          img: 'https://images.unsplash.com/photo-1615486511284-88484a9e224e?q=80&w=800&auto=format&fit=crop',
          location: 'Premium Boutique Lounge',
          model: 'Modern Fusion Muse',
          time: 'Clean Day Light'
        },
        {
          id: 23,
          category: 'sarees',
          title: 'Handloom Pink Banarasi Silk Saree',
          img: 'https://images.unsplash.com/photo-1615486511487-127345d89e61?q=80&w=800&auto=format&fit=crop',
          location: 'Heritage Archway, Gwalior',
          model: 'Classic Handloom Muse',
          time: 'Early Morning Sun Rays'
        },
        {
          id: 24,
          category: 'lehengas',
          title: 'Royal Mustard Wedding Lehenga',
          img: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop',
          location: 'Rambagh Palace Courtyard',
          model: 'Elegant Traditional Bride',
          time: 'Warm Sunset Glow'
        }
      ]);
      console.log('      Portfolio items seed inserted.');
    }
  } catch (err) {
    console.error('      Database seeding error:', err);
  }
};

mongoose.connection.once('open', seedDatabase);

// ====================================================
// 🛠️ CORE PUBLIC SERVICE API ENDPOINTS
// ====================================================

// Check status of server
app.get('/api/status', (req, res) => {
  res.status(200).json({
    status: 'online',
    message: 'AI Fashion Studio Neural Graphics Engine is running.',
    timestamp: new Date().toISOString()
  });
});

// Process Free Sample Intake Form
app.post('/api/free-sample', async (req, res) => {
  const { name, whatsapp, brand, category, fileName } = req.body;
  if (!name || !whatsapp || !brand || !category) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const newSample = new FreeSample({
      id: `SMPL-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      whatsapp,
      brand,
      category,
      fileName: fileName || 'unnamed_saree.jpg',
      status: 'Queued in GPUs'
    });
    await newSample.save();
    res.status(201).json({ success: true, message: 'Sample received.', data: newSample });
  } catch (err) {
    console.error('Save Free Sample Error:', err);
    res.status(500).json({ error: 'Database error saving sample request' });
  }
});

// Process Bulk Order intake Form
app.post('/api/order', async (req, res) => {
  const { name, brand, category, whatsapp, background, modelType, notes, fileName, price } = req.body;
  if (!name || !brand || !category || !whatsapp || !modelType || !background) {
    return res.status(400).json({ error: 'Required order parameters are missing.' });
  }

  try {
    const newOrder = new Order({
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      brand,
      category,
      whatsapp,
      background,
      modelType,
      notes: notes || 'None',
      fileName: fileName || 'flat_mesh.png',
      price: price || 299,
      status: 'Analyzing Fabric Meshes'
    });
    await newOrder.save();
    res.status(201).json({ success: true, message: 'Order dispatched.', data: newOrder });
  } catch (err) {
    console.error('Save Order Error:', err);
    res.status(500).json({ error: 'Database error dispatching bulk order' });
  }
});

// Handle general contact forms
app.post('/api/contact', async (req, res) => {
  const { name, email, whatsapp, message } = req.body;
  if (!name || !email || !whatsapp || !message) {
    return res.status(400).json({ error: 'All contact fields are required.' });
  }

  try {
    const newMessage = new ContactMessage({
      id: `MSG-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      whatsapp,
      message,
      status: 'Unassigned'
    });
    await newMessage.save();
    res.status(200).json({ success: true, message: 'Message captured.' });
  } catch (err) {
    console.error('Save Contact Message Error:', err);
    res.status(500).json({ error: 'Database error dispatching message request' });
  }
});

// ====================================================
// 🛠️ ADMIN PORTAL CRUD ENDPOINTS
// ====================================================

// 1. FREE SAMPLES API
app.get('/api/admin/samples', async (req, res) => {
  try {
    const samples = await FreeSample.find().sort({ submittedAt: -1 });
    res.json(samples);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/samples', async (req, res) => {
  const { name, whatsapp, brand, category, status, fileName } = req.body;
  try {
    const newSample = new FreeSample({
      id: `SMPL-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name || 'Unnamed Boutique',
      whatsapp: whatsapp || '+91 99999 99999',
      brand: brand || 'Boutique Center',
      category: category || 'Saree',
      fileName: fileName || 'fabric.jpg',
      status: status || 'Queued in GPUs'
    });
    await newSample.save();
    res.status(201).json({ success: true, data: newSample });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/samples/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await FreeSample.findOneAndUpdate({ id }, req.body, { new: true });
    if (updated) {
      return res.json({ success: true, data: updated });
    }
    res.status(404).json({ error: 'Sample not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/samples/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await FreeSample.findOneAndDelete({ id });
    if (deleted) {
      return res.json({ success: true, message: 'Sample deleted successfully.' });
    }
    res.status(404).json({ error: 'Sample not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. BULK ORDERS API
app.get('/api/admin/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderedAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/orders', async (req, res) => {
  const { name, brand, category, whatsapp, background, modelType, notes, price, status } = req.body;
  try {
    const newOrder = new Order({
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name || 'Client',
      brand: brand || 'Store',
      category: category || 'Saree',
      whatsapp: whatsapp || '+91 99999 99999',
      background: background || 'Royal Palace Courtyard',
      modelType: modelType || 'Heritage North Indian Face',
      notes: notes || 'None',
      fileName: 'manual_flat.jpg',
      price: price ? parseInt(price) : 299,
      status: status || 'Analyzing Fabric Meshes'
    });
    await newOrder.save();
    res.status(201).json({ success: true, data: newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/orders/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await Order.findOneAndUpdate({ id }, req.body, { new: true });
    if (updated) {
      return res.json({ success: true, data: updated });
    }
    res.status(404).json({ error: 'Order not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/orders/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Order.findOneAndDelete({ id });
    if (deleted) {
      return res.json({ success: true, message: 'Order deleted successfully.' });
    }
    res.status(404).json({ error: 'Order not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. CONTACT MESSAGES API
app.get('/api/admin/messages', async (req, res) => {
  try {
    const msgs = await ContactMessage.find().sort({ sentAt: -1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/messages/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await ContactMessage.findOneAndUpdate({ id }, req.body, { new: true });
    if (updated) {
      return res.json({ success: true, data: updated });
    }
    res.status(404).json({ error: 'Message not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/messages/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await ContactMessage.findOneAndDelete({ id });
    if (deleted) {
      return res.json({ success: true, message: 'Message deleted successfully.' });
    }
    res.status(404).json({ error: 'Message not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. PORTFOLIO SHOWCASE API
app.get('/api/admin/portfolio', async (req, res) => {
  try {
    const portfolio = await PortfolioItem.find().sort({ id: 1 });
    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/portfolio', async (req, res) => {
  const { category, title, img, location, model, time } = req.body;
  try {
    const lastItem = await PortfolioItem.findOne().sort({ id: -1 });
    const nextId = lastItem ? lastItem.id + 1 : 1;

    const newItem = new PortfolioItem({
      id: nextId,
      category: category || 'sarees',
      title: title || 'New Collection item',
      img: img || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600',
      location: location || 'Studio Set',
      model: model || 'Heritage Archetype',
      time: time || 'Daylight'
    });
    await newItem.save();
    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/portfolio/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const updated = await PortfolioItem.findOneAndUpdate({ id }, req.body, { new: true });
    if (updated) {
      return res.json({ success: true, data: updated });
    }
    res.status(404).json({ error: 'Portfolio item not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/portfolio/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const deleted = await PortfolioItem.findOneAndDelete({ id });
    if (deleted) {
      return res.json({ success: true, message: 'Portfolio item deleted successfully.' });
    }
    res.status(404).json({ error: 'Portfolio item not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Beautiful interactive status dashboard HTML page
const apiStatusHtmlPage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Fashion Studio | Neural Graphics Engine API</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-gradient: radial-gradient(circle at center, #101223 0%, #07080f 100%);
      --glass-bg: rgba(20, 22, 39, 0.6);
      --glass-border: rgba(255, 255, 255, 0.06);
      --accent-violet: #7c3aed;
      --accent-cyan: #06b6d4;
      --accent-emerald: #10b981;
      --text-main: #f3f4f6;
      --text-muted: #9ca3af;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      background: var(--bg-gradient);
      color: var(--text-main);
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
      overflow-x: hidden;
    }
    .container {
      max-width: 1100px;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 2rem;
      position: relative;
      z-index: 1;
    }
    .background-glow {
      position: absolute;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, rgba(0,0,0,0) 70%);
      top: -100px;
      left: -100px;
      z-index: 0;
      pointer-events: none;
      animation: drift 20s infinite alternate;
    }
    .background-glow-2 {
      position: absolute;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(0,0,0,0) 70%);
      bottom: -150px;
      right: -150px;
      z-index: 0;
      pointer-events: none;
      animation: drift 25s infinite alternate-reverse;
    }
    @keyframes drift {
      0% { transform: translate(0, 0); }
      100% { transform: translate(50px, 50px); }
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 2rem;
      background: var(--glass-bg);
      backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
    }
    .logo-container {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .logo-icon {
      width: 38px;
      height: 38px;
      background: linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-cyan) 100%);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-family: 'Outfit', sans-serif;
      font-size: 1.25rem;
      color: #fff;
      box-shadow: 0 0 20px rgba(124, 58, 237, 0.4);
    }
    .logo-text h1 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.4rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      background: linear-gradient(to right, #fff 40%, var(--text-muted) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .logo-text p {
      font-size: 0.75rem;
      color: var(--accent-cyan);
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-top: -2px;
    }
    .status-badge {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 30px;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--accent-emerald);
      box-shadow: 0 0 15px rgba(16, 185, 129, 0.1);
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      background-color: var(--accent-emerald);
      border-radius: 50%;
      animation: pulse 1.8s infinite;
    }
    @keyframes pulse {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1.5rem;
    }
    @media (max-width: 768px) {
      .grid { grid-template-columns: 1fr; }
    }
    .metric-card {
      background: var(--glass-bg);
      backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .metric-card:hover {
      transform: translateY(-4px);
      border-color: rgba(124, 58, 237, 0.3);
    }
    .metric-title {
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }
    .metric-value {
      font-family: 'Outfit', sans-serif;
      font-size: 1.6rem;
      font-weight: 700;
      color: #fff;
    }
    .metric-footer {
      font-size: 0.75rem;
      color: var(--accent-cyan);
      font-weight: 500;
    }
    .metric-footer.success {
      color: var(--accent-emerald);
    }
    .explorer-section {
      background: var(--glass-bg);
      backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    }
    .section-header {
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 1rem;
    }
    .section-header h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.5rem;
      font-weight: 700;
    }
    .section-header p {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
    }
    .explorer-grid {
      display: grid;
      grid-template-columns: 350px 1fr;
      gap: 2rem;
    }
    @media (max-width: 900px) {
      .explorer-grid { grid-template-columns: 1fr; }
    }
    .endpoint-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .endpoint-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      padding: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .endpoint-item:hover, .endpoint-item.active {
      background: rgba(124, 58, 237, 0.08);
      border-color: rgba(124, 58, 237, 0.4);
      transform: translateX(4px);
    }
    .endpoint-item.active {
      box-shadow: inset 3px 0 0 var(--accent-violet);
    }
    .endpoint-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .method-badge {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .method-badge.get {
      background: rgba(6, 182, 212, 0.15);
      color: var(--accent-cyan);
      border: 1px solid rgba(6, 182, 212, 0.25);
    }
    .method-badge.post {
      background: rgba(124, 58, 237, 0.15);
      color: var(--accent-violet);
      border: 1px solid rgba(124, 58, 237, 0.25);
    }
    .endpoint-path {
      font-family: 'Fira Code', monospace;
      font-size: 0.85rem;
      font-weight: 500;
      color: #fff;
    }
    .endpoint-desc {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .terminal-container {
      background: #05060b;
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      min-height: 380px;
      box-shadow: inset 0 0 20px rgba(0,0,0,0.8);
    }
    .terminal-header {
      background: #0b0c14;
      padding: 0.75rem 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .terminal-buttons {
      display: flex;
      gap: 0.4rem;
    }
    .term-btn {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .term-btn.red { background-color: #ef4444; }
    .term-btn.yellow { background-color: #f59e0b; }
    .term-btn.green { background-color: #10b981; }
    .terminal-title {
      font-size: 0.75rem;
      font-family: 'Fira Code', monospace;
      color: var(--text-muted);
    }
    .copy-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.3rem;
      transition: color 0.2s;
    }
    .copy-btn:hover { color: #fff; }
    .terminal-body {
      flex-grow: 1;
      padding: 1.25rem;
      overflow-y: auto;
      font-family: 'Fira Code', monospace;
      font-size: 0.8rem;
      line-height: 1.5;
      color: #38bdf8;
    }
    .json-key { color: #f472b6; }
    .json-string { color: #34d399; }
    .json-number { color: #fb7185; }
    .json-boolean { color: #38bdf8; }
    .json-null { color: #a78bfa; }
    .run-btn {
      background: linear-gradient(135deg, var(--accent-violet) 0%, #6d28d9 100%);
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0.6rem 1.2rem;
      font-family: 'Outfit', sans-serif;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.2s;
      align-self: flex-start;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }
    .run-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
      filter: brightness(1.1);
    }
    .run-btn:active {
      transform: translateY(0);
    }
    .loader {
      border: 2px solid rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      border-top: 2px solid #fff;
      width: 14px;
      height: 14px;
      animation: spin 0.8s linear infinite;
      display: none;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    footer {
      text-align: center;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: 1rem;
    }
    footer a {
      color: var(--accent-cyan);
      text-decoration: none;
    }
    footer a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="background-glow"></div>
  <div class="background-glow-2"></div>
  
  <div class="container">
    <header>
      <div class="logo-container">
        <div class="logo-icon">AF</div>
        <div class="logo-text">
          <h1>AI Fashion Studio</h1>
          <p>Neural Graphics Engine</p>
        </div>
      </div>
      <div class="status-badge">
        <div class="pulse-dot"></div>
        <span>ENGINE OPERATIONAL</span>
      </div>
    </header>
    
    <div class="grid">
      <div class="metric-card">
        <div class="metric-title">API Status</div>
        <div class="metric-value">Active & Ready</div>
        <div class="metric-footer success">✓ Serving Serverless Functions</div>
      </div>
      <div class="metric-card">
        <div class="metric-title">Database</div>
        <div class="metric-value">Atlas Cluster</div>
        <div class="metric-footer success">✓ Connected Successfully</div>
      </div>
      <div class="metric-card">
        <div class="metric-title">Environment</div>
        <div class="metric-value">Vercel Edge</div>
        <div class="metric-footer">Node.js ES Module Production</div>
      </div>
    </div>
    
    <div class="explorer-section">
      <div class="section-header">
        <h2>Interactive Endpoint Explorer</h2>
        <p>Select any active route to query the backend database in real-time and preview the JSON response.</p>
      </div>
      
      <div class="explorer-grid">
        <div class="endpoint-list">
          <div class="endpoint-item active" data-path="/api/status" data-method="GET" data-desc="Get current heartbeat, server metrics and timestamp.">
            <div class="endpoint-meta">
              <span class="method-badge get">GET</span>
              <span class="endpoint-path">/api/status</span>
            </div>
            <div class="endpoint-desc">Server health check & heartbeat.</div>
          </div>
          
          <div class="endpoint-item" data-path="/api/admin/portfolio" data-method="GET" data-desc="Retrieve the complete high-fidelity AI-generated catalog items.">
            <div class="endpoint-meta">
              <span class="method-badge get">GET</span>
              <span class="endpoint-path">/api/admin/portfolio</span>
            </div>
            <div class="endpoint-desc">Fetch portfolio showcase catalog items.</div>
          </div>
          
          <div class="endpoint-item" data-path="/api/admin/samples" data-method="GET" data-desc="Retrieve active free GPU trial saree rendering requests.">
            <div class="endpoint-meta">
              <span class="method-badge get">GET</span>
              <span class="endpoint-path">/api/admin/samples</span>
            </div>
            <div class="endpoint-desc">Fetch free GPU trial rendering queue.</div>
          </div>
          
          <div class="endpoint-item" data-path="/api/admin/orders" data-method="GET" data-desc="Fetch premium custom design saree fabric orders database.">
            <div class="endpoint-meta">
              <span class="method-badge get">GET</span>
              <span class="endpoint-path">/api/admin/orders</span>
            </div>
            <div class="endpoint-desc">Fetch customized design orders list.</div>
          </div>

          <div class="endpoint-item" data-path="/api/admin/messages" data-method="GET" data-desc="Get client enterprise business inquiry messages.">
            <div class="endpoint-meta">
              <span class="method-badge get">GET</span>
              <span class="endpoint-path">/api/admin/messages</span>
            </div>
            <div class="endpoint-desc">Fetch admin contact form queries.</div>
          </div>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <button class="run-btn" id="run-request">
              <div class="loader" id="btn-loader"></div>
              <span>Execute Request</span>
            </button>
            <div id="status-text" style="font-size: 0.8rem; font-weight: 600; color: var(--accent-emerald);"></div>
          </div>
          
          <div class="terminal-container">
            <div class="terminal-header">
              <div class="terminal-buttons">
                <div class="term-btn red"></div>
                <div class="term-btn yellow"></div>
                <div class="term-btn green"></div>
              </div>
              <div class="terminal-title" id="terminal-url">GET /api/status</div>
              <button class="copy-btn" id="copy-btn">
                <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586A1 1 0 0115 3.414l4 4A1 1 0 0119.586 8V15a2 2 0 01-2 2h-1.5M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path></svg>
                Copy
              </button>
            </div>
            <div class="terminal-body" id="json-output">
              <!-- Initial placeholder content -->
              <span class="json-string">Click "Execute Request" to run server query.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <footer>
      <p>&copy; 2026 AI Fashion Studio. All interfaces powered by Vercel Serverless Architecture. Backend is active.</p>
    </footer>
  </div>
  
  <script>
    const items = document.querySelectorAll('.endpoint-item');
    const runBtn = document.getElementById('run-request');
    const copyBtn = document.getElementById('copy-btn');
    const btnLoader = document.getElementById('btn-loader');
    const statusText = document.getElementById('status-text');
    const termUrl = document.getElementById('terminal-url');
    const jsonOutput = document.getElementById('json-output');
    
    let activePath = '/api/status';
    let activeMethod = 'GET';
    
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        activePath = item.getAttribute('data-path');
        activeMethod = item.getAttribute('data-method');
        termUrl.textContent = \`\${activeMethod} \${activePath}\`;
        jsonOutput.innerHTML = \`<span style="color: var(--text-muted)">Ready to query \${activePath}. Click Execute.</span>\`;
        statusText.textContent = '';
      });
    });
    
    function syntaxHighlight(json) {
      if (typeof json !== 'string') {
        json = JSON.stringify(json, undefined, 2);
      }
      json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return json.replace(/("(\\\\u[a-zA-Z0-9]{4}|\\\\[^u]|[^\\\\"])*"(\\s*:)?|\\b(true|false|null)\\b|-?\\d+(?:\\.\\d*)?(?:[eE][+\\-]?\\d+)?)/g, function (match) {
        let cls = 'json-number';
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = 'json-key';
          } else {
            cls = 'json-string';
          }
        } else if (/true|false/.test(match)) {
          cls = 'json-boolean';
        } else if (/null/.test(match)) {
          cls = 'json-null';
        }
        return '<span class="' + cls + '">' + match + '</span>';
      });
    }
    
    runBtn.addEventListener('click', async () => {
      btnLoader.style.display = 'inline-block';
      runBtn.style.pointerEvents = 'none';
      jsonOutput.innerHTML = '<span style="color: var(--text-muted)">Streaming packets from neural engine...</span>';
      
      const startTime = performance.now();
      try {
        const response = await fetch(activePath);
        const data = await response.json();
        const duration = Math.round(performance.now() - startTime);
        
        statusText.innerHTML = \`STATUS: \${response.status} OK &bull; \${duration}ms\`;
        statusText.style.color = 'var(--accent-emerald)';
        
        jsonOutput.innerHTML = syntaxHighlight(data);
      } catch (err) {
        statusText.textContent = 'STATUS: FAILED';
        statusText.style.color = '#ef4444';
        jsonOutput.innerHTML = \`<span style="color: #ef4444">Error connecting to edge function:\\n\${err.message}</span>\`;
      } finally {
        btnLoader.style.display = 'none';
        runBtn.style.pointerEvents = 'auto';
      }
    });
    
    copyBtn.addEventListener('click', () => {
      const text = jsonOutput.innerText;
      navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✓ Copied';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
        }, 1500);
      });
    });

    // Auto-run first command on load
    setTimeout(() => runBtn.click(), 300);
  </script>
</body>
</html>`;

// Beautiful 404 page HTML
const api404HtmlPage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 | AI Fashion Studio</title>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
  <style>
    body {
      background: radial-gradient(circle at center, #101223 0%, #07080f 100%);
      color: #f3f4f6;
      font-family: 'Inter', sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 0;
      text-align: center;
      padding: 1rem;
    }
    .card {
      background: rgba(20, 22, 39, 0.6);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 16px;
      padding: 3rem 2rem;
      max-width: 480px;
      width: 100%;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
    }
    h1 {
      font-family: 'Outfit', sans-serif;
      font-size: 5rem;
      font-weight: 800;
      margin: 0 0 1rem;
      background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    p {
      color: #9ca3af;
      font-size: 0.9rem;
      margin-bottom: 2rem;
      line-height: 1.5;
    }
    .btn {
      background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
      color: #fff;
      text-decoration: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.9rem;
      transition: all 0.2s;
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>404</h1>
    <h2>Endpoint Not Found</h2>
    <p>The requested route does not exist on the Neural Graphics Engine API. Please check the API documentation or visit the status console.</p>
    <a href="/" class="btn">Return to Console</a>
  </div>
</body>
</html>`;

// Serve frontend in production environment only if it exists
const frontendDistPath = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*all', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
} else {
  // Beautiful interactive status page for the Vercel API backend
  app.get('/', (req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.send(apiStatusHtmlPage);
  });

  // Gorgeous 404 custom page for any other unmatched routes
  app.get('*all', (req, res) => {
    res.status(404).setHeader('Content-Type', 'text/html').send(api404HtmlPage);
  });
}

// Start Server only if not running on Vercel
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`   AI Fashion Studio Server Running on Port ${PORT}  `);
    console.log(`   Environment: ${process.env.NODE_ENV || 'Development'}`);
    console.log(`   Local API URL: http://localhost:${PORT}/api/status`);
    console.log(`====================================================`);
  });
}

export default app;
