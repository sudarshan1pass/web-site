import { Box, Typography, Button, Grid } from '@mui/material';
import React from 'react';

const About2: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: '300px', // Full screen height
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: '#f0f2f5', // Optional background
        px: 2,
      }}
    >
      <Box
        sx={{
          backgroundColor: '#003366',
          color: 'white',
          borderRadius: 3,
          p: { xs: 3, md: 5 },
          maxWidth: 1000,
          width: '100%',
        }}
      >
        <Grid container spacing={4} alignItems="center">
          {/* Left Side Content */}
          <Grid item xs={12} md={7}>
            <Typography variant="h5" fontWeight="bold" mb={2}>
              Not sure from where to start?
            </Typography>
            <Typography variant="body1" mb={3}>
              Contact us today to schedule a consultation with our experts and learn
              how we can help you to reach your goal with the best results.
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap">
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#00f2fe',
                  color: '#000',
                  borderRadius:"20px",
                  padding:"2px 15px",
                  '&:hover': {
                    backgroundColor: '#00c9e0',
                  },
                }}
              >
                Get FREE consultation
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#0b4f84',
                  color: '#fff',
                  borderRadius:"20px",
                  padding:"10px 20px",
                  '&:hover': {
                    backgroundColor: '#083c63',
                  },
                }}
              >
                Book a call
              </Button>
            </Box>
          </Grid>

          {/* Right Side Image */}
          {/* <Grid item xs={12} md={5} textAlign="center">
            <Box
              component="img"
              src="/clutch-badge.png" // Replace with your actual path
              alt="Clutch 2021"
              sx={{
                maxWidth: '100%',
                height: 'auto',
                maxHeight: 200,
                mx: 'auto',
              }}
            />
          </Grid> */}
        </Grid>
      </Box>
    </Box>
  );
};

export default About2;
