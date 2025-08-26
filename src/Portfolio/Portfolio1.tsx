import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Portfolio1:React.FC = () => {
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
      <Box
        mt={4}
        sx={{ height: "500px", width: "100%", backgroundColor: "#24204E" }}
      >
        {}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "center",
            alignItems: "center",
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            py: { xs: 4, sm: 6, md: 8, lg: 10 },
            gap: { xs: 4, sm: 5, md: 6, lg: 8 },
          }}
          data-aos="fade-down"
        >
          {/* Image Circle Box */}
          <Box
            sx={{
              margin: {
                xs: "0 auto",
                sm: "0 auto",
                md: "0 auto",
                lg: "0 80px 0 120px", // responsive lg margin
              },
              height: {
                xs: "200px",
                sm: "260px",
                md: "320px",
                lg: "350px",
              },
              width: {
                xs: "80%",
                sm: "70%",
                md: "60%",
                lg: "30%",
              },
              backgroundColor: "#2F2B57",
              borderRadius: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              sx={{ position: "relative", width: "600px", margin: "0 auto" }}
            >
              <img src="/laptop.png" alt="logo" width="100%" />
              <Box
                sx={{
                  position: "absolute",
                  top: "10%",
                  left: "12%",
                  width: "75%",
                  height: "80%",
                  overflow: "hidden",
                }}
              >
                <img src="/screen.png" alt="logo" width="100%" height="100%" />
              </Box>
            </Box>
          </Box>

          {/* Text Section */}
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
              width: {
                xs: "100%",
                sm: "90%",
                md: "80%",
                lg: "50%",
              },
              px: { xs: 2, sm: 3, md: 4, lg: 5 },
              pt: { xs: 2, sm: 3, md: 4, lg: 5 },
            }}
             data-aos="fade-down"
          >
            <Typography
              variant="h3"
              color="white"
              fontFamily="inherit"
              fontWeight={800}
              sx={{
                fontSize: {
                  xs: "2rem",
                  sm: "2.4rem",
                  md: "2.8rem",
                  lg: "3rem",
                },
                mb: { xs: 2, lg: 3 },
              }}
            >
              DigitalMna
            </Typography>

            <Typography
              variant="h6"
              color="white"
              sx={{
                display: "flex-start",
                fontSize: {
                  xs: "0.9rem",
                  sm: "1rem",
                  md: "1.1rem",
                  lg: "1.2rem",
                },
                pr: { xs: 0, sm: 2, md: 3, lg: 8 }, // padding-right responsive
                pl: { xs: 0, sm: 1, md: 2, lg: 0 }, // padding-left responsive
              }}
            >
              Crypto apps are mobile or web applications designed to facilitate
              various activities related to cryptocurrencies. These apps allow
              users to buy, sell, trade, and manage their digital assets
              securely. Features often include real-time price tracking.
            </Typography>
          </Box>
        </Box>
      </Box>
      {}
      <Box
        // mt={4}
        sx={{ height: "500px", width: "100%", backgroundColor: "#437B81" }}
      >
        {}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "center",
            alignItems: "center",
            px: { xs: 2, sm: 4, md: 6, lg: 20 },
            py: { xs: 4, sm: 6, md: 8, lg: 10 },
            gap: { xs: 4, sm: 5, md: 6, lg: 8 },
          }}
        >
          {/* Text Section */}
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
              width: {
                xs: "100%",
                sm: "90%",
                md: "80%",
                lg: "50%",
              },
              //   px: { xs: 2, sm: 3, md: 4, lg: 5 },
              //   pt: { xs: 2, sm: 3, md: 4, lg: 5 },
            }}
          >
            <Typography
              variant="h3"
              color="white"
              fontFamily="inherit"
              fontWeight={800}
              sx={{
                fontSize: {
                  xs: "2rem",
                  sm: "2.4rem",
                  md: "2.8rem",
                  lg: "3rem",
                },
                mb: { xs: 2, lg: 3 },
                pr: { xs: 0, sm: 2, md: 3, lg: 0 }, // padding-right responsive
                pl: { xs: 0, sm: 1, md: 2, lg: 8 }, // padding-left responsive
              }}
            >
              Buildlink
            </Typography>

            <Typography
              variant="h6"
              color="white"
              sx={{
                display: "flex-start",
                fontSize: {
                  xs: "0.9rem",
                  sm: "1rem",
                  md: "1.1rem",
                  lg: "1.2rem",
                },
                pr: { xs: 0, sm: 2, md: 3, lg: 0 }, // padding-right responsive
                pl: { xs: 0, sm: 1, md: 2, lg: 8 }, // padding-left responsive
              }}
            >
              A dealing application is a software platform designed to
              facilitate trading and transactions in financial markets. It
              provides users with tools for executing buy and sell orders,
              monitoring market conditions, analyzing financial data, and
              managing portfolios.
            </Typography>
          </Box>
          {/* Image Circle Box */}
          <Box
            sx={{
              margin: {
                xs: "0 auto",
                sm: "0 auto",
                md: "0 auto",
                lg: "0 80px 0 120px", // responsive lg margin
              },
              height: {
                xs: "200px",
                sm: "260px",
                md: "320px",
                lg: "350px",
              },
              width: {
                xs: "80%",
                sm: "70%",
                md: "60%",
                lg: "30%",
              },
              backgroundColor: "#5E8E93",
              borderRadius: "80%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              sx={{ position: "relative", width: "600px", margin: "0 auto" }}
            >
              <img src="/laptop.png" alt="logo" width="100%" />
              <Box
                sx={{
                  position: "absolute",
                  top: "10%",
                  left: "12%",
                  width: "75%",
                  height: "80%",
                  overflow: "hidden",
                }}
              >
                <img src="/screen1.png" alt="logo" width="100%" height="100%" />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Portfolio1;
