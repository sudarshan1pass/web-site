import React, { useEffect } from 'react';
import { Box, Typography, Button, Grid, Paper } from '@mui/material';
import About1 from './About1';
import About2 from './About2';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutMain: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <Box>
    <Box sx={{  px: { xs: 2, md: 5, lg: 10 }, py: 6 }}>
      <Box sx={{display:"flex",justifyContent:"center",alignItems:"center"}}>
      <Box>
      <Typography variant="h2" fontWeight="bold" color="grey.200" gutterBottom data-aos="fade-up">
        ABOUT US
      </Typography>

      <Box maxWidth="md">
        <Typography variant="h5" fontWeight="600" color="text.primary" data-aos="fade-up">
          Hire Top Website <br />
          <Box component="span" fontWeight="bold">Designers & Developers</Box>
        </Typography>

        <Typography color="text.secondary" mt={2} data-aos="fade-up">
          If you’re looking to hire expert website designers and developers, you’ve come to the right place
          to construct a website that stands out in aesthetics and functionality. We have the ability to
          offer a wide range of services. As we have a comprehensive understanding of website design and
          exposure across sectors all over the world, we also build websites that provide customers with
          the best first impression on digital platforms. Here’s what we look for when hiring web designers
          to revitalize your company’s online presence.
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 3, backgroundColor: 'grey.800', '&:hover': { backgroundColor: 'grey.700' } }} data-aos="fade-up"
        >
          QUICK ENQUIRY
        </Button>
      </Box>
      </Box>
      <Box>
      {/* Features */}
      <Grid container spacing={3} mt={5} maxWidth="md" data-aos="fade-down">
        {[
          {
            title: 'Great UI / UX',
            desc: 'Our designs have great UI which results in great UX as well.',
          },
          {
            title: 'SEO Friendly',
            desc: 'Our websites are built with features to help your website rank higher.',
          },
          {
            title: 'Clean Coding',
            desc: 'Coding is kept clean and optimised as per industry standard.',
          },
          {
            title: 'Responsive Design',
            desc: 'Our Designs are device friendly across all platforms and screen sizes.',
          },
        ].map((feature, index) => (
          <Box sx={{height:"100px",width:"250px",padding:"50px 20px"}} key={index}>
            <Paper elevation={1} sx={{ p:10 , borderRadius: 2, transition: '0.3s', '&:hover': { boxShadow: 6 },padding:"40px 50px" }}>
              <Typography variant="subtitle1" color="primary" fontWeight="600">
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                {feature.desc}
              </Typography>
            </Paper>
          </Box>
        ))}
      </Grid>
      </Box>
    </Box>
    </Box>
    <About1/>
    <About2/>
    </Box>
  );
};

export default AboutMain;
