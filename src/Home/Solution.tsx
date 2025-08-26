import React from "react";
import { Box, Typography } from "@mui/material";

const Solution: React.FC = () => {
  const solutions = [
    {
      Image: "",
      title: "Responsive Web Design",
      Description:
        "All of our sites are built with a mobile first approach. We make sure your site will be viewable by all.",
    },
    {
      Image: "",
      title: "Consultive approach",
      Description:
        "We work with our clients to truly understand their business and their sales goals to build a solution perfect for them.",
    },
    {
      Image: "",
      title: "Expert advice",
      Description:
        "With more than 20 years in web development and e-commerce consulting there is nothing we have not seen.",
    },
    {
      Image: "",
      title: "Built for conversion",
      Description:
        "Our focus is driving more sales and leads. We build your site to optimize these conversions.",
    },
    {
      Image: "",
      title: "Marketing strategies",
      Description:
        "We will help you develop the perfect strategy to get more clients, and will setup all the tools you need.",
    },
    {
      Image: "",
      title: "Competitive analysis",
      Description:
        "We look at what the leaders in your industry are doing so that you are sure to compete with the best.",
    },
  ];

  return (
    <Box>
      <Box mt={5}>
        <Typography variant="h4" color="initial" textAlign="center">
          Discover why{" "}
          <span style={{ color: "blue", fontWeight: 600 }}>
            Kushel Digi Solutions
          </span>{" "}
          Stands Out
        </Typography>
        <Typography pt={3} variant="h6" color="initial" textAlign="center">
          Discover why Kushel Digi Solutions stands out with innovative
          strategies and personalized service
        </Typography>
      </Box>
      <Box display="grid" gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr 1fr" }}  mt={4} gap={2}>
        {solutions.map((elem, index) => (
          <Box key={index} p={2}  borderRadius="8px" sx={{margin:"0px 100px 0px 100px"}}>
            {/* Optional Image */}
            {elem.Image && (
              <Box mb={1}>
                <img src={elem.Image} alt={elem.title} width="100%" />
              </Box>
            )}
            <Typography variant="h6" fontWeight="bold">
              {elem.title}
            </Typography>
            <Typography variant="body1">{elem.Description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Solution;
