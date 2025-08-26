import { Box } from "@mui/material";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeMain from "./Home/HomeMain";
import AboutMain from "./Component/About/AboutMain";
import Navbar from "./Component/Navbar";
import ServicesMain from "./Services/ServicesMain";
import PortfolioMain from "./Portfolio/PortfolioMain";


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />, // Always visible
    children: [
      { path: "/", element: <HomeMain /> },
      { path: "/About", element: <AboutMain /> },
      { path: "/Services", element: <ServicesMain /> },
       { path: "/Portfolio", element: <PortfolioMain /> },
      // Add more children here like services, portfolio
    ],
  },
]);

const App = () => {
  return (
    <Box>
      <RouterProvider router={appRouter} />
    </Box>
  );
};

export default App;
