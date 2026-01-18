# 🛒 Easy Buy - Minimalist E-commerce Platform

**Easy Buy** is a clean, minimalist web application built with **Next.js 14** and **Express.js**. It focuses on providing a streamlined experience for browsing items and managing collections with a sleek black-and-white aesthetic.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB account (for database)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/easy-buy.git](https://github.com/your-username/easy-buy.git)
   cd easy-buy


2. **Frontend Setup:**
# From the root folder
npm install
npm run dev   


3. **Backend Setup:**

Navigate to your server folder.

Install dependencies: npm install

Create a .env file and add your MONGODB_URI.

Start the server: node index.js (or nodemon index.js)



✨ Implemented Features

1. Minimalist Landing Page
A professionally designed 7-section landing page that includes:

Hero & About: Brand story and mission.

Features & Stats: Highlighted services and business achievements.

Product Preview: A glimpse of available items.

Newsletter & Contact: Engagement and location info.

2. Mock Authentication (Cookie-Based)
Secure hardcoded login system using user@gmail.com and 123456.

Credentials are stored in Browser Cookies for persistence.

Middleware Protection: Unauthenticated users are automatically redirected to /login if they try to access the /add-item route.

3. Dynamic Item Listing
Fetches real-time data from an Express.js API.

Each item card displays properties such as Name, Description, Price, and Image.

Clean grid layout using Tailwind CSS.

4. Protected Product Management
A dedicated Add Item page accessible only to logged-in users.

Functional form that sends a POST request to the backend to store data in MongoDB.

Automatic redirect to the Item List page upon successful submission.

5. Global Toast Notifications
Integrated React-Toastify for user feedback.

Includes a smart Global Toast Handler that displays messages across page redirects (e.g., showing "Login Successful" after redirecting to the items page).

🛠️ Tech Stack
Frontend: Next.js (App Router), Tailwind CSS, Lucide React (Icons).

Backend: Node.js, Express.js.

Database: MongoDB.

State/Auth: Cookie-based auth with Next.js Middleware.