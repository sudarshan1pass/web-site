import { Box, Typography, Paper } from "@mui/material";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from "react";

const Technologies:React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  
    // AOS Initialize
    useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }, []);
  
  const platforms = [
    {
      image: "shop.png",
      name: "Shopify",
      description:
        "Over 4.4 million businesses are thriving on Shopify. Let’s put your business right at the top with our powerful Shopify stores and mobile Apps.",
    },
    {
      image: "Magento.png",
      // name: "Magento",
      description:
        "Big brands are thriving with Magento stores. Are you missing out? We can build a feature-rich Magento 2 store for you to lead and scale online!",
    },
    {
      image: "Bigcommerce.png",
      // name: "BigCommerce",
      description:
        "Sell Smarter, not harder with BigCommerce! We build easy-to-use stores that grab more attention and crush the competition.",
    },
    {
      image: "Woocommerce.png",
      // name: "WooCommerce",
      description:
        "Over 4.4 million businesses are thriving on Shopify. Let’s put your business right at the top with our powerful Shopify stores and mobile Apps.",
    },
    {
      image:"custom.png",
      name: "Custom Commerce",
      description:
        "Headless commerce transforms e-commerce by decoupling the front-end design from back-end functionality.",
    },
    {
      image: "header.jpg",
      name: "Headless",
      description:
        "Headless commerce transforms e-commerce by decoupling the front-end design from back-end functionality.",
    },
  ];

  return (
    <Box sx={{ pt: 12,  }}>
      {/* Heading Section */}
      <Typography variant="h4" fontWeight={500} textAlign="center" gutterBottom>
        Technologies We Use
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box
          sx={{
            height: 8,
            width: 150,
            backgroundColor: "rgb(130,168,239)",
            borderRadius: 1,
          }}
        />
      </Box>
      <Typography variant="h4" fontWeight={500} textAlign="center" gutterBottom>
        Building Tech-Driven Ecommerce Stores
      </Typography>

      {/* Platforms Flex Grid */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          // margin:"0px 100px",
          margin:{
            xs:"0px 20px",
            sm:"0px 20px",
            lg:"0px 100px",
            md:" 0px 50px",
            
          },
          gap: 3,
          mt: 4,
        }}
        data-aos="fade-up"
      >
        {platforms.map((platform, index) => (
          <Paper
            key={index}
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
              transition: "box-shadow 0.3s ease",
              "&:hover": {
                boxShadow: 6,
              },
              width: { xs: "100%", sm: "45%", lg: "350px" }, // responsive widths
              height: "300px",
              display: "flex",
              justifyContent:"flex-start",
              flexDirection: "column",
              // alignItems: "center",
              // textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            {platform.image ? (
                <Box
                  component="img"
                  src={platform.image}
                  alt={platform.name ? "Platform" : ""}
                  sx={{
                    height: 50,
                    width: 200,
                    objectFit: "contain",
                    mb: 2,
                  }}
                />
              
            ) : (
              <Box
                sx={{
                  height: 50,
                  width: 200,
                    bgcolor: "grey.300",
                  mb: 2,
                  display: "flex",
                    justifyContent: "center",
                  alignItems: "center",
                }}
              ></Box>
            )}
            <Typography variant="h5" fontWeight={600} gutterBottom>
              {/* {platform.name || "Platform"} */}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: "left" }}
              pt={3}
            >
              {platform.description}
            </Typography>
          </Paper>
        ))}
      </Box>
    
    </Box>
  );
};

export default Technologies;
