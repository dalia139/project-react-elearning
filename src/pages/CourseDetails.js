import React from 'react';
import { Box, Typography, Button, Grid, Stack, Rating } from '@mui/material';

const CourseDetails = () => {
  return (
    <Box sx={{ bgcolor: '#fff', minHeight: '100vh', p: 4 }}>
      {/* Hero Section  */}
      <Box
        sx={{
          position: 'relative',
          height: 300,
          backgroundImage:
            'url(https://img.freepik.com/free-photo/marketing-strategy-planning-strategy-concept_53876-42950.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 2,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
          mb: 6,
         
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(0,0,0,0.6)',
          }}
        />
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3} }>
            Entrepreneurship 101: Who is your customer?
          </Typography>
  
        </Box>
      </Box>

    
      <Grid container spacing={4}>
      
        <Grid item xs={12} md={4}>
          <Box
            component="img"
            src="https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-6260.jpg"
            alt="Course"
            sx={{ width: '100%', borderRadius: 2 }}
          />
        </Grid>

        <Grid
          item
          xs={12}
          md={8}
          sx={{
            display: 'flex',
            alignItems: 'center', 
          }}
        >
          <Stack
            spacing={2}
            sx={{
              maxWidth: 500,
              ml: 4, 
              width: '100%',
              textAlign: 'center', 
            }}
          >
            <Typography variant="h4">
              Entrepreneurship 101
            </Typography>

            <Typography variant="subtitle1" color="#7BC043" fontWeight="bold">
              Price: $199
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.6 }}
            >
              Learn the basics of entrepreneurship and understand who your customer
              is. This course will guide you through market analysis, business
              planning, and essential strategies to succeed in your startup.
            </Typography>

     
   <Box sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
  
  <Stack direction="row" spacing={6} justifyContent="center" alignItems="center">
    <Box textAlign="center">
      <Typography variant="caption" color="text.secondary">
        Instructor
      </Typography>
      <Typography variant="body2">John Doe</Typography>
    </Box>

    <Box textAlign="center">
      <Typography variant="caption" color="text.secondary">
        Review
      </Typography>
      <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="center">
        <Rating name="course-rating" value={4.5} precision={0.5} size="small" readOnly />
        <Typography variant="body2">(153)</Typography>
      </Stack>
    </Box>

    <Box textAlign="center">
      <Typography variant="caption" color="text.secondary">
        Duration
      </Typography>
      <Typography variant="body2">4 months</Typography>
    </Box>
  </Stack>

  
  <Box mt={3} textAlign="center">
    <Button
      variant="contained"
      sx={{
        bgcolor: '#7BC043',
        '&:hover': { bgcolor: '#6AA63C' },
        textTransform: 'none',
        px: 4,
        py: 1,
      }}
    >
      Join the Course
    </Button>
  </Box>
</Box>


          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CourseDetails;