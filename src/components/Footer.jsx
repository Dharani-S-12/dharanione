import React from 'react';
import { Box, Container, Typography, Grid, Link, IconButton, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Footer = () => {
  return (
    <Box component="footer" sx={{ 
      bgcolor: 'primary.main', 
      color: 'white', 
      pt: 6, 
      pb: 3,
      mt: 'auto'
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Information */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              D.ONE
            </Typography>
            <Typography variant="body2" paragraph sx={{ mb: 2 }}>
              Your one-stop shop for premium products at competitive prices.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" sx={{ color: 'white' }}>
                <FacebookIcon />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <TwitterIcon />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <InstagramIcon />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white' }}>
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Quick Links
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link 
                component={RouterLink} 
                to="/" 
                color="inherit" 
                underline="hover"
              >
                Home
              </Link>
              <Link 
                component={RouterLink} 
                to="/about" 
                color="inherit" 
                underline="hover"
              >
                About Us
              </Link>
              <Link 
                component={RouterLink} 
                to="/contact" 
                color="inherit" 
                underline="hover"
              >
                Contact Us
              </Link>
              <Link 
                component={RouterLink} 
                to="/order" 
                color="inherit" 
                underline="hover"
              >
                My Cart
              </Link>
            </Box>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Categories
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link 
                component={RouterLink} 
                to="/" 
                color="inherit" 
                underline="hover"
              >
                Electronics
              </Link>
              <Link 
                component={RouterLink} 
                to="/" 
                color="inherit" 
                underline="hover"
              >
                Furniture
              </Link>
              <Link 
                component={RouterLink} 
                to="/" 
                color="inherit" 
                underline="hover"
              >
                Kitchen & Home
              </Link>
              <Link 
                component={RouterLink} 
                to="/" 
                color="inherit" 
                underline="hover"
              >
                Wearables
              </Link>
            </Box>
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Contact Us
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Box display="flex" alignItems="center" gap={1}>
                <LocationOnIcon fontSize="small" />
                <Typography variant="body2">
                  123 Shopping Avenue, Digital City
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <PhoneIcon fontSize="small" />
                <Typography variant="body2">
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <EmailIcon fontSize="small" />
                <Typography variant="body2">
                  support@done-shop.com
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

        {/* Copyright & Legal */}
        <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center">
          <Typography variant="body2" sx={{ mb: { xs: 1, sm: 0 } }}>
            © {new Date().getFullYear()} D.ONE. All rights reserved.
          </Typography>
          <Box display="flex" gap={2}>
            <Link color="inherit" underline="hover">
              <Typography variant="body2">Privacy Policy</Typography>
            </Link>
            <Link color="inherit" underline="hover">
              <Typography variant="body2">Terms of Service</Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;