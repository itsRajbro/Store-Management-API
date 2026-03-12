# 🛒 Store Inventory Management API

A RESTful API built with **Node.js**, **Express**, and **MongoDB Atlas** for managing store inventory.

---

## 🚀 Deployment Links

- **GitHub Repository:** `https://github.com/<your-username>/store-management-api`
- **Render Live API:** `https://store-management-api.onrender.com`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| MongoDB Atlas | Cloud database |
| Mongoose | ODM for MongoDB |
| dotenv | Environment variable management |

---

## 📁 Project Structure

```
store-management-api/
├── config/
│   └── db.js                 # MongoDB Atlas connection
├── controllers/
│   └── productController.js  # Route handler functions
├── middleware/
│   └── errorHandler.js       # Global error handler
├── models/
│   └── Product.js            # Mongoose schema & model
├── routes/
│   └── productRoutes.js      # API route definitions
├── .env                      # Environment variables (not in git)
├── .env.example              # Template for env variables
├── .gitignore
├── package.json
├── server.js                 # Entry point
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/store-management-api.git
cd store-management-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env` and add your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/storeDB?retryWrites=true&w=majority
PORT=5000
```

### 4. Run the server
```bash
# Production
npm start

# Development (with nodemon)
npm run dev
```

---

## 📡 API Endpoints

### Base URL (local): `http://localhost:5000`
### Base URL (deployed): `https://store-management-api.onrender.com`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `POST` | `/products` | Add a new product |
| `GET` | `/products` | Get all products |
| `GET` | `/products/search?name=xyz` | Search by product name |
| `GET` | `/products/category?cat=xyz` | Filter by category |
| `GET` | `/products/:id` | Get product by ID |
| `PUT` | `/products/:id` | Update product |
| `DELETE` | `/products/:id` | Delete product |

---

## 📦 Product Schema

```json
{
  "productName": "String (required)",
  "productCode": "String (required, unique)",
  "category": "Electronics | Clothing | Food | Furniture | Other",
  "supplierName": "String (required)",
  "quantityInStock": "Number (min: 0)",
  "reorderLevel": "Number (min: 1)",
  "unitPrice": "Number (min: 0.01)",
  "manufactureDate": "Date (required)",
  "productType": "Perishable | Non-Perishable",
  "status": "Available | Out of Stock (default: Available)"
}
```

---

## 📬 Sample Postman Request — Add Product

**POST** `/products`

```json
{
  "productName": "Samsung Galaxy S24",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "Samsung India Pvt Ltd",
  "quantityInStock": 50,
  "reorderLevel": 10,
  "unitPrice": 74999.99,
  "manufactureDate": "2024-01-15",
  "productType": "Non-Perishable",
  "status": "Available"
}
```

---

## 🌐 Deploy on Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repository
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variable:
   - `MONGO_URI` → your MongoDB Atlas connection string
6. Click **Deploy**

---

## 🔢 HTTP Status Codes Used

| Code | Meaning |
|------|---------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request |
| `404` | Not Found |
| `500` | Internal Server Error |
