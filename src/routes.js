import { createBrowserRouter } from "react-router-dom";

import AppLayout from "./ui/AppLayout";
import Home from "./ui/Home";
import Menu, { loader as menuLoader } from "./features/menu/Menu";
import Order, { loader as orderLoader } from "./features/order/Order";
import Error from "./ui/Error.jsx";
import CreateOrder, {
  action as createOrderAction,
} from "./features/order/CreateOrder.jsx";
import Cart from "./features/cart/Cart.jsx";

export const router = createBrowserRouter([
  {
    Component: AppLayout,
    ErrorBoundary: Error,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/menu",
        Component: Menu,
        loader: menuLoader,
        ErrorBoundary: Error,
      },
      {
        path: "/cart",
        Component: Cart,
      },
      {
        path: "/order/:orderId",
        Component: Order,
        loader: orderLoader,
        ErrorBoundary: Error,
      },
      {
        path: "/order/new",
        Component: CreateOrder,
        action: createOrderAction,
      },
    ],
  },
]);
