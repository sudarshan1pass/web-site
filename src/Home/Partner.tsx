import React, { useEffect ,useState} from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Partner: React.FC = () => {
  return (
    <Box>
    <Box
      sx={{
        position: 'relative',
        backgroundColor: '#03164d',
       padding:"20px 10%",
        overflow: 'hidden',
        py: 10,
        pt:12,
        mt:10,
        textAlign: 'center',
      }}
    >

      {/* Left wave image */}
      <Box
        component="img"
        src="layer.png" // 👈 left image path
        alt="wave left"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        //   opacity: 0.3,
        }}
      />

      {/* Right wave image */}
      <Box
        component="img"
        src="layer.png" // 👈 right image path
        alt="wave right"
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          transform: 'rotate(100deg)',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        //   opacity: 0.3,
        }}
      />

      {/* Main Content */}
      <Container sx={{ position: 'relative', zIndex: 2 }} maxWidth="md">
        <Typography variant="h5" color="white" gutterBottom    data-aos="fade-right">
          Ready to <span style={{ color: '#fbbc05', fontWeight: 600 }}>Partner</span> with You for Success
        </Typography>

        <Typography variant="body1" color="#d1d5db" sx={{ mb: 4,  //padding:"0px 120px"
          padding:{
            xs:"0px 30px",
            sm:"0px 20px",
            md:"0px 30px",
            lg:"0px 120px",
          }
         }}     data-aos="fade-left">
          We're here to help turn your entrepreneurial dreams into reality, quickly and efficiently.
          Share your needs with us and let's get started!
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: 'white',
            color: '#03164d',
            borderRadius: '999px',
            px: 4,
            py: 1.5,
            fontWeight: 600,
            '&:hover': {
              backgroundColor: '#f1f1f1',
            },
            
          }} 
          endIcon={<span style={{ fontWeight: 'bold',fontSize:"23px" }}>→</span>}
        >
          LET'S GET STARTED
        </Button>
      </Container>
    </Box>
    
    </Box>
  );
};

export default Partner;
