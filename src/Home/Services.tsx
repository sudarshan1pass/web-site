import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Button,
  Box,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

const service = [
  {
    title: "Digital Transformation",
    points: [
      "Ecommerce Audit & Strategy",
      "Scalability Roadmap",
      "Ecommerce Platform Selection",
      "Streamlined Tech Stack",
    ],
  },
  {
    title: "Store Design & Development",
    points: [
      "Ecommerce Store UI/UX",
      "Theme-Based Development",
      "Custom Shopify Development",
      "Custom BigCommerce Development",
    ],
  },
  {
    title: "Platform Migration",
    points: [
      "Magento to Shopify",
      "Shopify to BigCommerce",
      "BigCommerce to Shopify",
      "Shopify to Magento",
    ],
  },
  {
    title: "Custom Tech Stack Development",
    points: [
      "Checkout Customisation",
      "Custom Tech Stack",
      "Operations Automation",
      "Cloud Migration",
    ],
  },
  {
    title: "Third Party Integration",
    points: [
      "Payment Gateways",
      "Shipping Solutions",
      "Customer Support Tools",
    ],
  },
  {
    title: "App Development",
    points: [
      "iOS App Development",
      "Android App Development",
      "Cross Platform App Development",
    ],
  },
];

const Services: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Box>
      <Container sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h3" align="center" fontWeight="bold" gutterBottom>
          Our Services
        </Typography>

        <Typography
          variant="h6"
          align="center"
          sx={{ maxWidth: "1000px", mx: "auto", mb: { xs: 4, md: 6 } }}
        >
          We build exceptional <strong>ecommerce</strong> stores for ambitious
          mid-market brands and enterprises that{" "}
          <strong>accelerate conversions.</strong> We are widely regarded as the
          best commerce transformation company.
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4, // spacing between cards
          }}
        >
          {service.map((elem, index) => (
            <Card
              key={index}
              variant="outlined"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              sx={{
                width: "300px",
                height: 307,
                borderColor: "grey.300",
                background: "linear-gradient(#55507F, #515766)",
                borderRadius: 2,
                boxShadow: "none",
                display: "flex",
                flexDirection: "column",
                padding: "10px 20px",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <strong style={{ color: "white", paddingTop: "10px" }}>
                  {(index + 1).toString().padStart(2, "0")}
                </strong>
              </Box>

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  color="white"
                  gutterBottom
                >
                  {elem.title}
                </Typography>
                <List dense>
                  {elem.points.map((point, idx) => (
                    <ListItem
                      sx={{ color: "white", py: 0.5 }}
                      key={idx}
                      disableGutters
                    >
                      <ListItemText primary={point} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Box display="flex" justifyContent="center" mt={6}>
          <Button
            variant="outlined"
            color="primary"
            aria-label="Start your project"
            sx={{
              borderRadius: "999px",
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
              ":hover": {
                backgroundColor: "primary.main",
                color: "#fff",
              },
            }}
          >
            START YOUR PROJECT
            <ArrowForwardIcon />
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
