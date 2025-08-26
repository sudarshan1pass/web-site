import React, { useEffect } from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';

const steps = [
  {
    number: '1',
    title: 'Strategy',
    description:
      'We dive deep into your business requirements and develop detailed development plan with key deliverables, budget, and timeline.',
  },
  {
    number: '2',
    title: 'Design',
    description:
      'Initially, you will receive prototypes for the main pages: product page, category page, and homepage. After testing and optimizing their UI/UX, we get your approval and move to design your actual store.',
  },
  {
    number: '3',
    title: 'Development',
    description:
      'You can always choose a pre-built theme for your store. However, if you want to stand out, we will create a custom design that meets your customers’ expectations and business objectives.',
  },
  {
    number: '4',
    title: 'Consulting & IT staff',
    description:
      'We construct your ecommerce architecture from the ground up, customize all website features, and import customers and products into your store. The development is always delivered in sprints, and you’ll have a dedicated project manager reporting on the milestones and details.',
  },
  {
    number: '5',
    title: 'Support',
    description:
      'We construct your ecommerce architecture from the ground up, customize all website features, and import customers and products into your store. The development is always delivered in sprints, and you’ll have a dedicated project manager reporting on the milestones and details.',
  },
];

const About1: React.FC = () => {
   useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
  return (
    <Box>
    <Box sx={{ px: 4, py: 8, backgroundColor: '#f9f9fb' }} mt={10}>
      <Typography variant="h4" align="center" gutterBottom fontWeight={600}>
        This Is How We Create Solutions
      </Typography>
      <Typography variant="subtitle1" align="center" gutterBottom>
        People become addicted to
      </Typography>
      <Typography
        variant="body1"
        align="center"
        sx={{ maxWidth: '800px', mx: 'auto', mb: 6 }}
      >
        We are an end-to-end e-Commerce agency offering services falling under Digital Media, whether you need a content based introductory website or a database driven eCommerce website or any complex business web solution to digitize your business processes and maximize the productivity of your team.
      </Typography>

      <Grid container spacing={4} justifyContent="center" data-aos="fade-up-right">
        {steps.map((step, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={index}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Paper
              elevation={3}
              sx={{ p: 3, textAlign: 'center', borderRadius: 4, width: '100%', maxWidth: 300 }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: '#e2ecff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {step.number}
              </Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                {step.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {step.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
    </Box>
  );
};

export default About1;
