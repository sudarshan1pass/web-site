import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Grid, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CodeIcon from '@mui/icons-material/Code';
import VerifiedIcon from '@mui/icons-material/Verified';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const phases = [
  {
      icon: <SearchIcon />,
    label: 'Discovery Phase',
    content: {
      heading: 'Discover Phase',
      text: `The Discover Phase is all about understanding the unique needs, goals, and challenges of your e-commerce business.
      
      
      This phase ensures that we have a solid foundation to create a website that aligns with your vision and drives measurable results. Here’s how we approach this phase:`,
    //   image: '/services3.png'
    }
  },
  {
      icon: <EmojiObjectsIcon />,
    label: 'Strategy Phase',
    content: {
      heading: 'Strategy Phase',
      text: 'We define the strategy and roadmap to ensure your product success based on research, goals, and trends.',
      image: 'services3.jpg'
    }
  },
  {
    label: 'Design Phase',
    icon: <DesignServicesIcon />,
    content: {
      heading: 'Design Phase',
      text: 'We create user-centered designs that are visually appealing and intuitive to use.',
      image: 'https://via.placeholder.com/400x300?text=Design+Image'
    }
  },
  {
    label: 'Development Phase',
    icon: <CodeIcon />,
    content: {
      heading: 'Development Phase',
      text: 'We develop your website with clean code and scalable architecture using latest technologies.',
      image: 'https://via.placeholder.com/400x300?text=Development+Image'
    }
  },
  {
    label: 'Quality Assurance Phase',
    icon: <VerifiedIcon />,
    content: {
      heading: 'Quality Assurance Phase',
      text: 'We perform thorough testing and quality checks to ensure your site performs perfectly.',
      image: 'https://via.placeholder.com/400x300?text=QA+Image'
    }
  },
  {
    label: 'Launch & Support Phase',
    icon: <RocketLaunchIcon />,
    content: {
      heading: 'Launch & Support Phase',
      text: 'We launch your site and provide continuous support and maintenance post-launch.',
      image: 'https://via.placeholder.com/400x300?text=Launch+Image'
    }
  }
];

const Services3: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  return (
    <Box sx={{ px: 3, py: 5 }}>
      <Typography variant="subtitle2" textAlign="center">
        HOW IT WORKS
      </Typography>
      <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
        Our Process
      </Typography>

      <Tabs
        value={selectedPhase}
        onChange={(e, newValue) => setSelectedPhase(newValue)}
        centered
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 4 }}
      >
        {phases.map((phase, index) => (
          <Tab
            key={index}
            sx={{margin:"2px 50px"}}
            label={phase.label}
            icon={phase.icon}
            iconPosition="start"
          />
        ))}
      </Tabs>

      <Grid container spacing={4} alignItems="center">
  {/* Text Section */}
  <Grid item xs={12} md={6} sx={{margin:"10px 100px"}}>
    <Box sx={{ p: 2, borderLeft: '4px solid #1976d2', backgroundColor: '#f5faff', borderRadius: 2 }}>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        {phases[selectedPhase].content.heading}
      </Typography>
      <Typography variant="body2" mb={2}>
        {phases[selectedPhase].content.text}
      </Typography>
      <Button
        variant="outlined"
        sx={{
          padding: "10px 30px",
          borderRadius: "40px",
        }}
      >
        LET'S CONNECT <ArrowForwardIcon />
      </Button>
    </Box>
  </Grid>

  {/* Image Section */}
  <Grid item xs={12} md={6} >
    <Box
      component="img"
      src={phases[selectedPhase].content.image}
      alt={phases[selectedPhase].content.heading}
      sx={{ width: '70%', maxHeight: 300, objectFit: 'cover', borderRadius: 2 }}
    />
  </Grid>
</Grid>

    </Box>
  );
};

export default Services3;
