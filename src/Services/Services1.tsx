import { Box, Grid, Typography, Card, CardContent } from '@mui/material';
import React from 'react';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BrushIcon from '@mui/icons-material/Brush';
import CodeIcon from '@mui/icons-material/Code';
import BugReportIcon from '@mui/icons-material/BugReport';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const steps = [
  {
    title: 'Idea',
    description: 'Everything starts with your idea, Let us know what you want and we can begin.',
    icon: <LightbulbIcon color="primary" fontSize="large" />,
  },
  {
    title: 'Analysis',
    description: 'Requirements gathering and then suggest a solution that will meet their goals.',
    icon: <AssignmentIcon color="primary" fontSize="large" />,
  },
  {
    title: 'Graphic',
    description: 'Creating a simple and consistent user interface for an excellent experience.',
    icon: <BrushIcon color="primary" fontSize="large" />,
  },
  {
    title: 'Development',
    description: 'UI/UX Integration and developing both the attractive front-end and solid back-end.',
    icon: <CodeIcon color="primary" fontSize="large" />,
  },
  {
    title: 'Testing',
    description: 'Test site development and put it into diverse testing processes for intense testing.',
    icon: <BugReportIcon color="primary" fontSize="large" />,
  },
  {
    title: 'Launch',
    description: 'After we get your approval, we finally launched your custom-made website.',
    icon: <RocketLaunchIcon color="primary" fontSize="large" />,
  },
];

const Services1: React.FC = () => {
  return (
    <Box sx={{ px: 3, py: 5 }}>
      <Grid container spacing={4}>
        <Box sx={{margin:"30px 420px"}} >
          <Typography variant="h5" fontWeight="bold" textAlign={'center'} gutterBottom>
            Our Smart Approach For{' '}
            <Box component="span" color="primary.main">
              E-Commerce
            </Box>{' '}
            Web Development
          </Typography>
          <Typography variant="subtitle1">
            Transforming Ideas into Online Success with Smart{' '}
            <Box component="span" color="primary.main" fontWeight="medium">
              E-Commerce
            </Box>{' '}
            Solutions
          </Typography>
        </Box>
      </Grid>

      <Grid container spacing={3} sx={{display:"flex",justifyContent:"center",margin:"30px 50px"}} mt={4}>
        {steps.map((step, index) => (
          <Grid  key={index}>
            <Card variant="outlined" sx={{ height: '200px',width:"300px", p: 2, borderColor: 'primary.main' }}>
              <CardContent>
                <Box display="flex" justifyContent="center" mb={2}>
                  {step.icon}
                </Box>
                <Typography variant="h6" align="center" gutterBottom>
                  {step.title}
                </Typography>
                <Typography variant="body2" align="center" color="text.secondary">
                  {step.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Services1;