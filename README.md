Café Aroma – Restaurant Menu API
1. About the Restaurant

Café Aroma is a cozy and modern multi-cuisine restaurant offering handcrafted dishes prepared with fresh ingredients. Our menu includes a blend of Indian, Italian, and continental flavors. Whether you're craving comfort food or gourmet meals, Café Aroma has something for everyone.

2. Project Description

This project is a Restaurant Menu Display API built using Node.js and Express.js.
It provides multiple API endpoints to fetch menu data and includes a simple frontend webpage that displays the menu, vegetarian options, and categories. The frontend uses HTML, CSS, and JavaScript (Fetch API) to interact with the backend.

3. Menu Categories Available

Appetizer

Main Course

Dessert

Beverage



4. Project Structure
project-folder/
│
├── server.js
├── package.json
├── README.md
├── .gitignore
│
└── public/
     ├── index.html
     ├── styles.css
     └── images/
          ├── margherita.jpg
          ├── chicken-biryani.jpg
          ├── paneer-tikka.jpg
          ├── ... (other food images)
1. GET /menu
Endpoint URL:
/menu

HTTP Method:
GET

Description:

Returns a list of all available menu items, including name, price, category, vegetarian status, description, and image path.

Sample Response:
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 350,
    "isVegetarian": true,
    "description": "Classic tomato and mozzarella pizza",
    "image": "/images/margherita.jpg"
  },
  {
    "id": 2,
    "name": "Chicken Biryani",
    "category": "Main Course",
    "price": 420,
    "isVegetarian": false,
    "description": "Aromatic basmati rice with chicken",
    "image": "/images/chicken-biryani.jpg"
  }
]

📌 2. GET /menu/vegetarian
Endpoint URL:
/menu/vegetarian

HTTP Method:
GET

Description:

Returns a filtered list of only vegetarian menu items (isVegetarian: true).

Sample Response:
[
  {
    "id": 3,
    "name": "Paneer Tikka",
    "category": "Appetizer",
    "price": 260,
    "isVegetarian": true,
    "description": "Grilled paneer cubes with spices",
    "image": "/images/paneer-tikka.jpg"
  }
]

📌 3. GET /menu/categories
Endpoint URL:
/menu/categories

HTTP Method:
1️ GET /menu

HTTP Method: GET
Use: Fetch all menu items

2️ GET /menu/vegetarian

HTTP Method: GET
Use: Fetch only vegetarian dishes

3️ GET /menu/categories

HTTP Method: GET
Use: Fetch all categories and item counts

Description:

Returns all unique menu categories along with how many dishes belong to each category.

Sample Response:
{
  "categories": [
    {
      "name": "Appetizer",
      "itemCount": 5
    },
    {
      "name": "Main Course",
      "itemCount": 6
    },
    {
      "name": "Dessert",
      "itemCount": 3
    },
    {
      "name": "Beverage",
      "itemCount": 2
    }
  ]
}
6. Installation & Setup Instructions
Step 1 — Clone the Repository
 git clone https://github.com/fathimaruhi/restaurant-menu-api.git
Step 2 — Navigate to the Project Directory
cd restaurant-menu-api

Step 3 — Install Dependencies
npm install

Step 4 — Start the Server
node server.js

Step 5 — Access the Frontend

Open your browser and visit:

http://localhost:3000

Step 6 — Access API Endpoints

Full Menu:
http://localhost:3000/menu

Vegetarian Menu:
http://localhost:3000/menu/vegetarian

Categories:
http://localhost:3000/menu/categories

✨ 7. Features

✔️ Node.js + Express backend

✔️ 3 fully functional API endpoints

✔️ Frontend webpage connected with Fetch API

✔️ Elegant nude–brown UI theme

✔️ Responsive food cards with images

✔️ Vegetarian filter endpoint

✔️ Category list with item counts

✔️ Clean project structure

✔️ Easy to install and run

✔️ No database required (in-memory menu data)

8. GitHub Repository Link
https://github.com/fathimaruhi/restaurant-menu-api.git

9. Author Information
fathima ruhi