# NextCart 3D - Premium E-Commerce Experience

![NextCart 3D Banner](https://via.placeholder.com/1200x400/0f172a/2dd4bf?text=NextCart+3D+-+Premium+E-Commerce+Experience)

NextCart 3D is a state-of-the-art SaaS e-commerce platform that redefines online shopping logic by incorporating immersive 3D product visualizations, premium glassmorphism design, and a highly scalable backend architecture.

## 🌟 Live Demo
[Live Demo Link (Vercel)](#) | [Backend API (Render)](#)

## ✨ Core Features
- **3D Product Visualization**: Allows users to interact with, rotate, and zoom products using `React Three Fiber`.
- **Premium User Interface**: Built with Tailwind CSS, Framer Motion, and a heavily customized dark-mode aesthetic with modern typography.
- **Robust Authentication**: Secure JWT-based login, registration, and role-based access control (User/Admin).
- **Advanced Product Management**: Admin dashboard capable of creating, updating, or deleting listings.
- **Filtering & Search**: Highly optimized product search, categories filtering, and pagination.
- **Seamless Payment Integration**: Razorpay checkout integration with secure backend verification.
- **Order Tracking**: Persistent cart state, order history, and dynamic stock management.
- **Review System**: User product ratings and reviews.
- **Responsive Layout**: Designed to provide the same premium feel on PC, tablet, or mobile.

## 🛠️ Technology Stack
**Frontend:**
- React (Vite)
- Tailwind CSS
- React Router DOM
- Framer Motion (Animations)
- React Three Fiber / Drei (3D)
- Axios & Zustand (State Management)

**Backend:**
- Node.js (Express)
- MongoDB & Mongoose
- JSON Web Token (JWT) + bcryptjs
- Razorpay API
- Cloudinary & Multer

## 📦 Local Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/nextcart3d.git
cd nextcart3d
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory and add the following:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```
Run the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
```
Start the development server:
```bash
npm run dev
```

## 📸 Screenshots
*(Add high quality screenshots here)*

## 🚀 Deployment
- **Frontend**: Designed to be deployed on Vercel.
- **Backend**: Designed to be deployed on Render or Heroku.
- **Database**: MongoDB Atlas.

---
*Developed as a premier enterprise-level showcase application.*
