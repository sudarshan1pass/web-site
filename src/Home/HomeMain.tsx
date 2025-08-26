import { Box, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import Home1 from "./Home1";
import Services from "./Services";
import Partner from "./Partner";
import Process from "./Process";
import Technologies from "./Technologies";
import Building from "./Buliding";
import Solution from "./Solution";
const HomeMain: React.FC = () => {
  return (
    <Box>
      <Box
        sx={{
          backgroundImage:
            "linear-gradient(rgba(9,87,85, 10), rgba(1,76,85, 0.6)), url(Home.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          gap: "0px",
          height: "500px",
          width: "100%",
          margin: 0,
          padding: 0,
        }}
      >
        {/* Add any content here if needed */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pt: "15px",
          }}
        >
          <StarIcon sx={{ color: "yellow" }} />
          <StarIcon sx={{ color: "yellow" }} />
          <StarIcon sx={{ color: "yellow" }} />
          <StarIcon sx={{ color: "yellow" }} />
          <StarIcon sx={{ color: "yellow" }} />
          <Typography variant="h6" color="white">
            4.8 (80+ Reviews)
          </Typography>
        </Box>
        <Box>
          <Typography
            textAlign="center"
            color="white"
            sx={{
              fontSize: {
                xs: "1.5rem", // small screen
                sm: "2rem", // small breakpoint
                md: "3rem", // medium breakpoint
                lg: "4rem", // large breakpoint
              },
            }}
          >
            Crafting exceptional <br />
            ecommerce experiences
          </Typography>
          <Typography
            textAlign={"center"}
            color="white"
            sx={{
              paddingTop: {
                xs: "2rem",
                sm: "2rem",
                md: "14px",
                lg: "0rem",
              },
              paddingBottom: {
                xs: "5rem",
                sm: "0rem",
                md: "0px",
                lg: "0rem",
              },
              fontSize: {
                xs: "1rem", // small screen
                sm: "2rem", // small breakpoint
                md: "14px", // medium breakpoint
                lg: "1.7rem", // large breakpoint
              },
            }}
          >
            Partner with our real people agency for shopify and bigcommerce
            solution
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img src="laptop.png" alt="logo" width={"380px"} />
          <Box
            sx={{
              position: "absolute", // inner image ko box ke andar position karna
              // top: "66%",
              top: {
                xs: "51%",
                sm: "30%",
                md: "40%",
                lg: "65%",
              },
              // right: "14.5%",
              right: { xs: "40%", sm: "", md: "", lg: "20%" },
              transform: "translate(-50%, -50%)",
              width: "30%", // inner image width responsive
              height: "auto",
            }}
          >
            <Box
              component="img"
              src="air.png"
              alt="logo"
              sx={{
                width: {
                  xs: "290px", //
                  sm: "90%",
                  md: "80%",
                  lg: "63%",
                },
                height: "auto",
                display: "block",
                mx: "auto",
              }}
            />
          </Box>
        </Box>
      </Box>
      <Home1 />
      <Services />
      <Building />
      <Technologies />
      <Partner />
      <Process />
      <Solution/>
    </Box>
  );
};

export default HomeMain;
