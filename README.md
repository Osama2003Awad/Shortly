Login system with role-based access (Admin, User)

Protected routes using custom guards

Unauthorized access handling

 Routing

React Router v6

Dedicated pages for:

Login

Home

Dashboard

Posts

Products

Pricing

Admin CRM

Upload

Users (Admin only)

404 Not Found

 Layout System

Persistent Navbar and Sidebar

Layout automatically hidden on:

Login page

Not Found (404) page

Smooth sidebar transitions

 Dark / Light Mode

Theme toggle

Fully styled for both modes

Internationalization (i18n)

Arabic / English language support

RTL / LTR layout switching

 Global Loader

Centralized loading indicator

Controlled via a shared loader service


Admin:
Email: admin@test.com
Password: 123456

User:
Email: user@test.com
Password: 123456


project structure 

src/
│
├── auth/
│   └── AuthContext.jsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
        └── Footer.jsx
│   └── common/
│       └── Loader.jsx
│
├── pages/
│   ├── Login/
│   ├── Home/
│   ├── Dashboard/
│   ├── Posts/
│   ├── Pricing/
│   ├── Product/
│   ├── Users/
│   ├── AdminCRM/
│   ├── Upload/
│   ├── NotFound/
│   └── Unauthorized/
│
├── routes/
│   └── AppRoutes.jsx
│
├── services/
│   └── loader.js
│
├── theme/
│   └── ThemeContext.jsx
│
├── App.jsx
└── main.jsx


Install dependencies
npm install


Run the project
npm run dev