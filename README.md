# 🍕 Pizza Palace Kiosk

A self-service pizza ordering kiosk built with React + TypeScript.

## 🚀 How to Run

1. Clone or download the project
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:5173` in your browser

## 🌟 Stretch Goals Implemented

- **Category Filters**: Classic, Veggie, Meat tabs on the menu
- **Quantity Controls**: +/- buttons in cart (auto-removes at 0)
- **Tax & Total Breakdown**: 10% tax + live calculation
- **localStorage Persistence**: Cart survives page refresh
- **Smooth Animations**: Fade-in modals, hover lifts, button transitions

## 🧠 Tricky Challenge & Solution

**Challenge**: Accurately tracking custom pizza variations (size + toppings) in the cart without duplicating items or losing state on refresh.
**Solution**: Instead of generating a new ID for every add, I check if a matching configuration (pizzaId + size + toppings) already exists. If it does, I increment `quantity`. I also serialize the topping array to a string for reliable comparison. This keeps the cart clean and makes `localStorage` serialization straightforward.
