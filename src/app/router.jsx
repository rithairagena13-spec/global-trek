
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Destinations from "../pages/Destinations";
import Itinerary from "../pages/Itinerary";
import Budget from "../pages/Budget";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/destinations",
    element: <Destinations />,
  },
  {
    path: "/itinerary",
    element: <Itinerary />,
  },
  {
    path: "/budget",
    element: <Budget />,
  },
]);
