import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import App from "./App";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { value: true, element: <Home /> },
      {
        path: "shop",
        element: <Shop />,
      },
      { path: "cart", element: <Cart /> },
    ],
  },
];

export default routes;
