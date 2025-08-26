import React, { useState, useEffect } from "react";
import { Box, Typography, Tabs, Tab, Paper, Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AOS from 'aos';
import 'aos/dist/aos.css';

const phases = [
  {
    label: "Discovery Phase",
    content: `A discovery phase is necessary to align business goals with an engineering team, avoid costly mistakes, and plan a smooth start of actual product development.

Our experienced business analysts and software architects map user journeys, conduct technical analyses, and define requirements and project scope for precise cost estimation. After the discovery phase, you'll receive a team composition plan, vision and scope document, technical and cost proposal with estimates, UX/UI prototype, and project plan based on your business objectives.`,
  },
  {
    label: "Strategy Phase",
    content: "Content for Strategy Phase...",
  },
  {
    label: "Design Phase",
    content: "Content for Design Phase...",
  },
  {
    label: "Development Phase",
    content: "Content for Development Phase...",
  },
  {
    label: "Quality Assurance Phase",
    content: "Content for Quality Assurance Phase...",
  },
  {
    label: "Launch & Post-Launch Support Phase",
    content: "Content for Launch & Post-Launch Support Phase...",
  },
];

const Process: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  // AOS Initialize
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Box mt={5} mb={3} sx={{
      backgroundColor:"#F7F8FC",
      padding:{
        xs:"10px 0px",
        sm:"10px 0px",
        md:"20px 0px",
        lg:"50px 0px",
      }
    }}>
      {/* Title */}
      <Typography 
        variant="h4" 
        textAlign="center" 
        gutterBottom 
        data-aos="fade-up"
      >
        Our Process
      </Typography>

      {/* Tabs + Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
          mt: 4,
          px: 2,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Tabs Section */}
        <Tabs
          orientation="vertical"
          value={selectedTab}
          onChange={(e, newValue) => setSelectedTab(newValue)}
          TabIndicatorProps={{ style: { display: "none" } }}
          sx={{ minWidth: "400px" }}
          data-aos="fade-right"
        >
          {phases.map((phase, index) => (
            <Tab
              key={index}
              label={phase.label}
              sx={{
                alignItems: "flex-start",
                color: selectedTab === index ? "primary.main" : "nono",
                borderBottom:
                  selectedTab === index
                    ? "2px solid #1976d2"
                    : "2px solid #E5ECF8",
                fontWeight: selectedTab === index ? "bold" : "normal",
                textTransform: "none",
              }}
            />
          ))}
        </Tabs>

        {/* Content Area */}
        <Paper
          elevation={2}
          sx={{
            p: 3,
            maxWidth: "600px",
          }}
          data-aos="fade-left"
        >
          <SearchIcon sx={{ fontSize: "43px", color: "#3E99FF",cursor:"pointer" }} />
          <Typography variant="h5" gutterBottom fontWeight={700}>
            {phases[selectedTab].label}
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontFamily: "inherit", whiteSpace: "pre-line" }}
          >
            {phases[selectedTab].content}
          </Typography>
        </Paper>
      </Box>

      {/* Button */}
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        mt={5}
        data-aos="zoom-in"
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "white",
            color: "blue",
            border:"1px solid blue",
            borderRadius: "999px",
            px: 4,
            py: 1.5,
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "blue",
              color:"white"
            },
          }}
        >
          Let's Connect <ArrowForwardIcon/>
        </Button>
      </Box>
    </Box>
  );
};

export default Process;
