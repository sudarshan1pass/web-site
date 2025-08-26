import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  IconButton,
} from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import AOS from "aos";
import "aos/dist/aos.css";

const Building: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      {/* Header Text */}
      <Box textAlign="center" pt={6} data-aos="fade-up">
        <Typography variant="h3" fontWeight={600}>
          Building The Best Of E-Commerce
        </Typography>
        <Typography variant="h5" fontWeight={500}>
          See What we’ve achieved for brands like yours
        </Typography>
      </Box>

      {/* Arrows and Main Content */}
      <Grid
        container
        alignItems="center"
        justifyContent="center"
        spacing={2}
        mt={5}
        data-aos="zoom-in-up"
      >
        {/* Left Arrow */}
        <Grid item>
          <IconButton sx={{ border: "2px solid #1976d2" }}>
            <ArrowBackIosIcon />
          </IconButton>
        </Grid>

        {/* Main Content Card */}
        <Grid item>
          <Box
            sx={{
              border: "2px solid #2e7d32",
              padding: "20px 50px",
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              gap: 3,
              alignItems: "center",
            }}
            data-aos="fade-right"
          >
            {/* Text Section */}
            <Box flex={1}>
              <Typography variant="h5" fontWeight="600">
                2ndamendmentguns
              </Typography>
              <Box
                sx={{
                  display: "inline-block",
                  mt: 1,
                  px: 2,
                  py: 1,
                  backgroundColor: "primary.light",
                  color: "primary.dark",
                  borderRadius: 3,
                }}
              >
                Store Design & Development
              </Box>

              <Grid container spacing={2} mt={3} sx={{ textAlign: "center" }}>
                <Grid item>
                  <Typography variant="h6" fontWeight="bold">
                    80%
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Increase in Sales
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6" fontWeight="bold">
                    120%
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Conversion Rate
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6" fontWeight="bold">
                    140%
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Order Value
                  </Typography>
                </Grid>
              </Grid>

              <Button
                variant="outlined"
                color="primary"
                sx={{ mt: 3, borderRadius: 50 }}
              >
                VIEW CASE STUDY
              </Button>
            </Box>

            {/* Image Section */}
            <Box
              sx={{
                width: {
                  xs: "100%",
                  sm: "400px",
                  md: "350px",
                  lg: "400px",
                },
                height: {
                  xs: "200px",
                  lg: "300px",
                },
                backgroundImage: "url(laptop.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                position: "relative",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "100%",
                  height: "auto",
                }}
              >
                <img
                  src="air.png"
                  alt="logo"
                  style={{ width: "100%", height: "auto" }}
                />
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* Right Arrow */}
        <Grid item>
          <IconButton sx={{ backgroundColor: "#1976d2", color: "white" }}>
            <ArrowForwardIosIcon />
          </IconButton>
        </Grid>
      </Grid>

      {/* Pagination Progress */}
      <Box display="flex" justifyContent="center" alignItems="center" mt={6} data-aos="fade-in">
        <Typography variant="h5" fontWeight={600} px={1}>
          02
        </Typography>
        <Box
          sx={{
            width: 150,
            height: 8,
            backgroundColor: "grey.300",
            position: "relative",
            mx: 2,
          }}
        >
          <Box sx={{ width: "53%", height: "100%", backgroundColor: "blue" }} />
        </Box>
        <Typography variant="h5" fontWeight={600} px={1}>
          04
        </Typography>
      </Box>

      {/* View All Work Button */}
      <Box textAlign="center" mt={3} data-aos="fade-up">
        <Button variant="outlined" color="primary" sx={{ borderRadius: 50 }}>
          VIEW ALL WORK
        </Button>
      </Box>
    </Box>
  );
};

export default Building;
