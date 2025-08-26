import { Box, capitalize, Typography, Button } from "@mui/material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Portfolio1 from "./Portfolio1";
import Portfolio2 from "./Portfolio2";
import { useEffect, useState } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const PortfolioMain:React.FC = () => {
   const [selectedTab, setSelectedTab] = useState(0);
    
      // AOS Initialize
      useEffect(() => {
        AOS.init({
          duration: 1000,
          once: true,
        });
      }, []);
  return (
    <Box>
      <Box mt={5}>
        <Typography
          variant="h3"
          color="initial"
          textAlign="center"
          fontFamily={"capital"}
        >
          OUR PORTFOLIO
        </Typography>
        <Typography
          variant="h6"
          color="initial"
          textAlign="center"
          sx={{
            padding: {
              xs: "0px 20px",
              sm: "0px 40px",
              md: "0px 60px",
              lg: "0px 35%",
            },
          }}
        >
          We design project designed with passion on time, within budget of full
          value
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: {
            xs: "column", // mobile view: stack vertically
            md: "row", // desktop: row
          },
          gap: {
            xs: 2,
            md: 4,
          },
          mt: 5,
        }}
      >
        <Box
          sx={{
            width: {
              xs: "90%",
              sm: "80%",
              md: "40%",
              lg: "30%",
            },
            boxShadow: 3, // shadow effect
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "background.paper", // optional for white background
          }}   data-aos="fade-up"
        >
          <img src="/Portfoilo.png" alt="Portfolio 1" width="100%" />
          <Box sx={{ p: 2 }}>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              sx={{ cursor: "pointer" }}
            >
              www.2ndAmendment.com
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: {
              xs: "90%",
              sm: "80%",
              md: "40%",
              lg: "29%",
            },
            boxShadow: 3, // shadow effect
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: "background.paper", // optional for white background
          }}
          data-aos="fade-up"
        >
          <img src="/Portfoilo1.png" alt="Portfolio 2" width="100%" />
          <Box sx={{ p: 2 }}>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              sx={{ cursor: "pointer" }}
            >
              www.kickeez.com
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box
        mt={8}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Button
          variant="outlined"
          sx={{
            borderRadius: "20px",
            padding: "5px 15px",
            fontFamily: "inherit",
            borderColor: "primary.main", // Border color
            color: "primary.main", // Text color
            backgroundColor: "transparent", // Ensure background is transparent
            "&:hover": {
                backgroundColor: "primary.light", // Optional hover background
            },
          }}
        >
          Let's Get Together  <ArrowForwardIcon/>
        </Button>
      </Box>
      <Portfolio1/>
      <Portfolio2/>
    </Box>
  );
};

export default PortfolioMain;
