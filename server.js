import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dns from 'dns';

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

// Serve frontend in production environment
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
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
