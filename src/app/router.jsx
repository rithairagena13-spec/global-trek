import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Destinations from "../pages/Destinations";
import Itinerary from "../pages/Itinerary";
import Budget from "../pages/Budget";
import Checkout from "../pages/Checkout";
import Preferences from "../pages/Preferences";
import { RouteError, NotFound } from "../pages/RouteError";

const errorElement = <RouteError />;

export const router = createBrowserRouter([
  { path: "/", element: <Home />, errorElement },
  { path: "/preferences", element: <Preferences />, errorElement },
  { path: "/destinations", element: <Destinations />, errorElement },
  { path: "/itinerary", element: <Itinerary />, errorElement },
  { path: "/budget", element: <Budget />, errorElement },
  { path: "/checkout", element: <Checkout />, errorElement },
  { path: "*", element: <NotFound /> },
]);