import { Box, Typography, Button } from "@mui/material";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

const Home1:React.FC = () => {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 5,
        }}
      >
        {/* Container with background color */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            padding: "8px 16px",
            backgroundColor: "gray",
            borderRadius: "20px",
          }}
        >
          {/* Circle */}
          <Box
            sx={{
              width: "15px",
              height: "15px",
              backgroundColor: "blue",
              borderRadius: "50%",
              marginRight: "10px",
            }}
          />

          {/* Text */}
          <Typography
            color="white"
            fontSize={{
              xs: "12px",
              sm: "12px",
              md: "10px",
              lg: "17px",
            }}
          >
            Plan It. Design It. Build it. Get found. Make them buy.
          </Typography>
        </Box>
      </Box>
      <Box>
        <Typography
          mt={5}
          sx={{ fontFamily: "inherit" }}
          fontSize={{
            xs: "13px",
            sm: "12px",
            md: "10px",
            lg: "25px",
          }}
          textAlign={"center"}
          color="initial"
        >
          Revolutionize Your E-Commerce with Expert Consulting and Redesigned{" "}
          <br /> Websites that will{" "}
          <strong style={{ color: "blue" }}>Grow your business</strong>
        </Typography>
        <Typography
          textAlign={"center"}
          mt={5}
          fontSize={{
            xs: "13px",
            sm: "12px",
            md: "10px",
            lg: "20px",
          }}
          sx={{ padding: "0px 12px", fontFamily: "inherit" }}
        >
          Is your website working hard for you? A good website or e-commerce
          site is only as good as its conversion rate. No <br /> Matter what
          your business is, your website should be selling for you. Whether
          driving customers through a checkout <br /> Process or getting them to
          fill out a lead form, it's all about converting browsers into buyers.
        </Typography>
        <Typography
          textAlign={"center"}
          mt={5}
          fontSize={{
            xs: "13px",
            sm: "12px",
            md: "10px",
            lg: "20px",
          }}
          sx={{ padding: "0px 12px", fontFamily: "inherit" }}
        >
          The days of simple brochure sites are gone. It is time to increase
          conversion rates and generate More Leads. Kushel <br /> Digi Solutions
          will work with you to ensure that your site is doing the work it
          should be doing. We provide website <br /> Design and programming,
          search engine optimization and conversion optimization services to
          companies of Any Size <br /> And Any type.
        </Typography>
        <Box
          sx={{
            mt:"2%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap:"5%"
          }}
        >
          <Button
            variant="outlined"
            sx={{
              borderRadius: "25px",
              color: "blue",
              border: "1px solid blue",
              padding: "8px 25px",
            }}
          >
            Contact Us
             <ArrowOutwardIcon sx={{color:"blue"}}/>
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderRadius: "25px",
              color: "black",
              border: "1px solid black",
              padding: "8px 25px",
            }}
          >
            Our Portfolio
            <ArrowOutwardIcon/>
          </Button>
        </Box>
      </Box>
   
    </Box>
  );
};

export default Home1;
