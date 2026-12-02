
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Destinations from "../pages/Destinations";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/destinations",
    element: <Destinations />,
  },
]);
