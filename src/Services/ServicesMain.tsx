import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  IconButton,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WebIcon from "@mui/icons-material/Web";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import Services1 from "./Services1";
import Services2 from "./Services2";
import Services3 from "./Services3";

const services = [
  {
    title: "UI/UX DESIGN",
    icon: <DesignServicesIcon fontSize="large" color="primary" />,
    description: `An ordinary solution can dominate the industry with significant design which is why, We at Kushel Digi make sure to provide you with innovative and user-friendly designs. User Interface and User Experience design is an integral part of any digital marketing strategy and online enterprise.`,
  },
  {
    title: "E-COMMERCE DEVELOPMENT",
    icon: <ShoppingCartIcon fontSize="large" color="primary" />,
    description: `The growth of any business requires the use of e-commerce as a channel and instrument. Everything is now easy to reach and merely a click away. E-commerce solutions have made the relationship between the client and the consumer more effective and user-friendly.`,
  },
  {
    title: "WEBSITE & APP DEVELOPMENT",
    icon: <WebIcon fontSize="large" color="primary" />,
    description: `Our team of experts strives to develop the ideal website in accordance with your needs and expectations. Having a website for your business increases your credibility and awareness among the audiences.`,
  },
];

const ServicesMain: React.FC = () => {
  return (
    <Box>
      <Box sx={{ textAlign: "center", py: 5, px: 2 }}>
        {/* <Typography variant="h4" gutterBottom>
        OUR SERVICES
      </Typography> */}
        <Typography variant="h3" gutterBottom>
          We are expert in
        </Typography>
        <Grid container spacing={3} justifyContent="center" sx={{ mt: 2 }}>
          {services.map((service, index) => (
            <Grid sx={{ height: "350px", width: "300px" }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 3,
                }}
              >
                {service.icon}
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
                <IconButton color="primary">
                  <ArrowForwardIcon />
                </IconButton>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box mt={4}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#0b4f84",
              color: "#fff",
              borderRadius: "50px",
              padding: "10px 20px",
              "&:hover": {
                backgroundColor: "#083c63",
              },
            }}
            endIcon={<ArrowForwardIcon />}
          >
            Get Started
          </Button>
        </Box>
      </Box>
      <Services1 />
      <Services2 />
      <Services3 />
    </Box>
  );
};

export default ServicesMain;
