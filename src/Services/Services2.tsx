import { Box, Typography, Grid, Card, CardMedia, CardContent, Chip, Stack } from '@mui/material';
import React from 'react';

const projects = [
  {
    title: 'Kick-eez',
    tags: ['B2B', 'Recoil Pads'],
    image: '/services2.0.png'
  },
  {
    title: 'Slides 365',
    tags: ['D2C', 'E-Commerce'],
    image: '/services2.1.png'
  },
  {
    title: '2ndamendmentguns',
    tags: ['E-Commerce', 'Firearms'],
    image: '/services2.2.png'
  },
  {
    title: '2ndamendmentarmory',
    tags: ['E-Commerce', 'Firearms'],
    image: '/services2.3.png'
  },
  {
    title: 'Servapure',
    tags: ['E-Commerce', 'D2C'],
    image: '/services2.4.png'
  },
  {
    title: 'Top Brass Tactical',
    tags: ['E-Commerce', 'Tactical Gear'],
    image: '/services2.5.png'
  },
  {
    title: 'Sight and Scopes',
    tags: ['B2B', 'Drop Shipping'],
    image: '/services2.6.png'
  },
  {
    title: 'Black Rhino Concealment',
    tags: ['D2C', 'Kydex Holsters'],
    image: '/services2.7.png'
  }
];

const Services2: React.FC = () => {
  return (
    <Box sx={{ px: 3, py: 5, textAlign: 'center' }}>
      <Typography variant="subtitle2" gutterBottom>
        Our Work
      </Typography>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Recent Websites We've Launched
      </Typography>
      <Typography variant="body2" color="primary" sx={{ mb: 4 }}>
        View some of our recent websites below
      </Typography>

      <Grid container spacing={3} justifyContent="center" sx={{margin:"10px 50px 0px 100px",cursor:"pointer"}}>
        {projects.map((project, index) => (
          <Box  key={index}>
            <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <CardMedia
                component="img"
                height="200"
                width={'300'}
                image={project.image}
                alt={project.title}
              />
              <CardContent>
                <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" mb={1}>
                  {project.tags.map((tag, idx) => (
                    <Chip key={idx} label={tag} size="small" color="default" />
                  ))}
                </Stack>
                <Typography variant="subtitle1" fontWeight="medium">
                  {project.title}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default Services2;