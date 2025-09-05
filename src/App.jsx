import AppLayout from "./ui/AppLayout";
import Home from "./ui/Home";
import Menu, { loader as menuLoader } from "./features/menu/Menu";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { router } from "./routes";

// Sample menu data for demonstration
const sampleMenu = [
  {
    id: 1,
    name: "Margherita",
    unitPrice: 12,
    ingredients: ["tomato", "mozzarella", "basil"],
    soldOut: false,
    imageUrl:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop",
  },
  {
    id: 2,
    name: "Pepperoni",
    unitPrice: 15,
    ingredients: ["tomato", "mozzarella", "pepperoni"],
    soldOut: false,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop",
  },
  {
    id: 3,
    name: "Quattro Stagioni",
    unitPrice: 18,
    ingredients: [
      "tomato",
      "mozzarella",
      "ham",
      "mushrooms",
      "artichokes",
      "olives",
    ],
    soldOut: true,
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop",
  },
];

function App() {
  return <RouterProvider router={router} />;
}

export default App;
