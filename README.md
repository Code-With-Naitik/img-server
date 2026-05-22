# AI Fashion Studio — Neural Graphics API Server

The backend neural graphics engine and REST API server for **AI Fashion Studio**, built with Express, Node.js, and Mongoose.

---

## ⚡ Technical Stack
- **Web Application Framework**: Express.js
- **Database Connector (ODM)**: Mongoose / MongoDB Atlas
- **Environment Loader**: Dotenv
- **Cross-Origin Handlers**: CORS

---

## 📂 Database Schema Configurations

The database connects via standard MongoDB replica sets and supports four dynamic Mongoose models:
- **`FreeSample`**: Manages GPU pipeline stages (`Queued in GPUs` ➜ `Rendered & Sent`) for custom saree fabric uploads.
- **`Order`**: Configures multi-variable bulk ethnic shoot inputs (model archetypes, Location setups, price tiers).
- **`ContactMessage`**: Operates direct message ticket capture.
- **`PortfolioItem`**: Allows real-time curation of the live portfolio showroom.

---

## 🚀 Dev Installation
```bash
npm install
npm run dev
```
The server will bind ready on port `5000`.
