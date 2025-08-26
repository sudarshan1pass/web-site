import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { Link, Outlet, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const Products = [
    {
      name: "Web Developer",
    },
    {
      name: "App Developer",
    },
  ];

  const handleDrawerToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleServiceToggle = () => {
    setIsServiceOpen((prev) => !prev);
  };

  // Close service dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        serviceRef.current &&
        !serviceRef.current.contains(event.target as Node)
      ) {
        setIsServiceOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const links = [
    { path: "/", title: "Home" },
    { path: "/About", title: "AboutUs" },
    { path: "/Services", title: "Service" },
    { path: "/Portfolio", title: "Portfolio" },
  ];

  return (
    <Box>
      {/* Top Navbar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 30px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <img src="/Navbar.png" alt="Logo" style={{ width: "150px" }} />
        </Box>

        {/* Desktop Links */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 10,
            position: "relative",
          }}
        >
          {links.map((elem, index) => {
            if (elem.title === "Service") {
              return (
                <Box key={index} sx={{ position: "relative" }} ref={serviceRef}>
                  <Button
                    onClick={handleServiceToggle}
                    endIcon={
                      isServiceOpen ? (
                        <ArrowDropUpIcon />
                      ) : (
                        <ArrowDropDownIcon />
                      )
                    }
                    color="inherit"
                  >
                    {elem.title}
                  </Button>

                  {isServiceOpen && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "40px",
                        left: 0,
                        backgroundColor: "white",
                        boxShadow: 3,
                        borderRadius: "5px",
                        zIndex: 1000,
                        minWidth: "180px",
                      }}
                    >
                      <Box>
                        {Products.map((elem, index) => (
                          <ListItem
                            key={index}
                            onClick={() => {
                              navigate("/Services"); 
                              setIsServiceOpen(false); 
                            }}
                            sx={{
                              color: "black",
                              fontSize: "18px",
                              cursor: "pointer",
                            }}
                          >
                            <ListItemText primary={elem.name} />
                          </ListItem>
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              );
            }
            return (
              <Button
                key={index}
                component={Link}
                to={elem.path}
                variant={elem.title === "Home" ? "contained" : "text"}
                color={elem.title === "Home" ? "primary" : "inherit"}
              >
                {elem.title}
              </Button>
            );
          })}
        </Box>

        {/* Contact Us - Desktop */}
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "25px",
              color: "black",
              border: "1px solid black",
              padding: "8px 25px",
            }}
          >
            Contact Us
          </Button>
        </Box>

        {/* Mobile Menu Button */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <IconButton
            color="inherit"
            aria-label="menu"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Drawer for Mobile View */}
      <Drawer
        anchor="right"
        open={isMenuOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            height: "40%",
            top: "10%",
          },
        }}
      >
        <Box width="300px" onClick={handleDrawerToggle}>
          <List>
            {links.map((link, index) => (
              <ListItem
                key={index}
                sx={{ color: "black", textAlign: "center" }}
                component={Link}
                to={link.path}
              >
                <ListItemText primary={link.title} />
              </ListItem>
            ))}
            <ListItem>
              <Button
                variant="outlined"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  ml: "15%",
                  borderRadius: "25px",
                  color: "black",
                  border: "1px solid black",
                  padding: "8px 25px",
                }}
              >
                Contact Us
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Routing Outlet */}
      <Box>
        <Outlet />
      </Box>
    </Box>
  );
};

export default Navbar;
