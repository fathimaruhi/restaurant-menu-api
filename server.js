
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
const menu = [
  { id: 1, name: "Margherita Pizza", category: "Main Course", price: 350, isVegetarian: true, description: "Classic tomato and mozzarella pizza", image: "https://static.vecteezy.com/system/resources/previews/068/978/403/large_2x/classic-margherita-pizza-with-melted-mozzarella-fresh-basil-and-rich-tomato-sauce-served-on-wooden-board-perfect-for-sharing-and-enjoying-photo.jpeg" },

  { id: 2, name: "Chicken Biryani", category: "Main Course", price: 420, isVegetarian: false, description: "Aromatic basmati rice with chicken", image: "https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani.jpg" },

  { id: 3, name: "Paneer Tikka", category: "Appetizer", price: 260, isVegetarian: true, description: "Grilled paneer cubes with spices", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn-stvhbpCIHk4_aVCxb0aekKPAJPLWM2FeA&s" },

  { id: 4, name: "Garlic Bread", category: "Appetizer", price: 150, isVegetarian: true, description: "Crispy garlic bread slices", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfL31isyKSF6ePBjgCktnqCwCv-9k_1DyU2Q&s" },

  { id: 5, name: "Gulab Jamun", category: "Dessert", price: 120, isVegetarian: true, description: "Sweet syrupy dessert balls", image: "https://lh3.googleusercontent.com/proxy/l_kTQMS8MGXB8MymE79h57-xFNLDnWA5_Xrc3NK0xuaI6fmduzbt00mAofpI25Kb5ayjTNSWxnu1zj7YMXpYa7nZwriOEf2ww_4IDlVnzjmbA7WPZcr-KllKW1Vo0kTMZKCTHeFshFnFi4QZpgpEJku-GHEoky7WkGGBkZFC9rvqlrHOxGhg" },

  { id: 6, name: "Masala Chai", category: "Beverage", price: 80, isVegetarian: true, description: "Hot spiced tea", image: "https://cdn.shopify.com/s/files/1/0281/4092/9076/files/Masala-Chai-Cup_480x480.jpg?v=1629295652" },

  { id: 7, name: "Veg Burger", category: "Main Course", price: 180, isVegetarian: true, description: "Juicy veggie patty with fresh vegetables", image: "https://www.seriouseats.com/thmb/_c-xbP-tch4dpSTxKE1zY16sHo8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20231204-SEA-VeganBurger-FredHardy-00-dbf603c78b694bfd99489b85ab44f4c4.jpg" },

  { id: 8, name: "Chicken Wings", category: "Appetizer", price: 300, isVegetarian: false, description: "Crispy spicy chicken wings", image: "https://thumbs.dreamstime.com/b/crispy-fried-chicken-wings-wooden-table-kentucky-88919528.jpg" },

  { id: 9, name: "Pasta Alfredo", category: "Main Course", price: 280, isVegetarian: true, description: "Creamy alfredo pasta with herbs", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Biwe9vr8cX3SPTjsquB_lxgHLfCMF2g3faqvg7rXHiJsMCfZpHGbJKwTd5WTd8H7alg&usqp=CAU" },

  { id: 10, name: "Chocolate Brownie", category: "Dessert", price: 140, isVegetarian: true, description: "Warm chocolate brownie with nuts", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfpG2_5vYnWM7Ia1OF3DNb6Tzf5txv_3SbQw&s" },

  { id: 11, name: "Cold Coffee", category: "Beverage", price: 150, isVegetarian: true, description: "Chilled creamy iced coffee", image: "https://media.istockphoto.com/id/1371303553/photo/coffee-and-chocolate-cocktail-with-whipped-cream.jpg?s=612x612&w=0&k=20&c=O3ZIVpWd6ADADg0ELcjkqD1qkWPJsvKE4AU_yoLdm5Y=" },

  { id: 12, name: "Mutton Curry", category: "Main Course", price: 520, isVegetarian: false, description: "Slow-cooked spicy mutton curry", image: "https://myfoodstory.com/wp-content/uploads/2016/12/Easy-Mutton-Curry-4.jpg" },

  { id: 13, name: "French Fries", category: "Appetizer", price: 120, isVegetarian: true, description: "Crispy golden french fries", image: "https://media.istockphoto.com/id/1443993866/photo/french-fries-with-ketchup-and-cocktail-sauce.jpg?s=612x612&w=0&k=20&c=URpOsc5tds8tOfxK4ZO3Tkx6mwLho7fL_pTBSNdziBU=" },

  { id: 14, name: "Vanilla Ice Cream", category: "Dessert", price: 90, isVegetarian: true, description: "Classic vanilla ice cream", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTw-9zG6xFziblZYQGQJJiX17CgBWmbq3LqA&s" },

  { id: 15, name: "Lemonade", category: "Beverage", price: 70, isVegetarian: true, description: "Refreshing lemon beverage", image: "https://media.istockphoto.com/id/1401150816/photo/two-glasses-of-lemonade-with-mint-and-lemons.jpg?s=612x612&w=0&k=20&c=LuuInHwGO11q3aBbAmyMy4JvZ3njV4R0IRE10klTLew=" },

  { id: 16, name: "Butter chicken", category: "Appetizer", price: 350, isVegetarian: false, description: " tasty butter chicken", image: "https://images.immediate.co.uk/production/volatile/sites/30/2021/02/butter-chicken-ac2ff98.jpg?quality=90&resize=440,400" }
];


app.use(express.static(path.join(__dirname, 'public')));

app.get('/menu', (req, res) => res.json(menu));

app.get('/menu/vegetarian', (req, res) => 
  res.json(menu.filter(i => i.isVegetarian))
);

app.get('/menu/categories', (req, res) => {
  const categories = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  res.json({
    categories: Object.keys(categories).map(cat => ({
      name: cat,
      itemCount: categories[cat]
    }))
  });
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);

