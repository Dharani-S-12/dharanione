import React from 'react';
// Fix imports by using @mui/lab for Timeline components
import { 
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Avatar,
  Divider,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
// Import Timeline components from @mui/lab instead of @mui/material
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StoreIcon from '@mui/icons-material/Store';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const About = () => {
  const teamMembers = [
    {
      name: 'Jane Smith',
      position: 'CEO & Founder',
      image: '/api/placeholder/200/200',
      bio: 'Jane has over 15 years of experience in retail and e-commerce, with a passion for connecting customers with high-quality products.',
    },
    {
      name: 'Michael Johnson',
      position: 'Chief Operations Officer',
      image: '/api/placeholder/200/200',
      bio: 'Michael oversees all operational aspects of D.ONE, ensuring smooth logistics and excellent customer experiences.',
    },
    {
      name: 'Sarah Williams',
      position: 'Head of Product',
      image: '/api/placeholder/200/200',
      bio: 'Sarah leads our product curation team, with an eye for quality and a deep understanding of customer needs.',
    },
    {
      name: 'David Chen',
      position: 'CTO',
      image: '/api/placeholder/200/200',
      bio: 'David manages our technology infrastructure, continuously improving our website for the best possible shopping experience.',
    },
  ];

  const values = [
    {
      title: 'Quality',
      description: 'We meticulously curate our product selection to ensure only the highest quality items make it to our customers.',
      icon: <WorkspacePremiumIcon fontSize="large" sx={{ color: 'primary.main' }} />,
    },
    {
      title: 'Customer Satisfaction',
      description: 'We prioritize our customers above all else, with responsive service and a generous return policy.',
      icon: <PeopleIcon fontSize="large" sx={{ color: 'primary.main' }} />,
    },
    {
      title: 'Innovation',
      description: 'We constantly evolve our offerings and technology to stay at the forefront of e-commerce.',
      icon: <TrendingUpIcon fontSize="large" sx={{ color: 'primary.main' }} />,
    },
    {
      title: 'Integrity',
      description: 'We operate with transparency and honesty in all our business practices.',
      icon: <StoreIcon fontSize="large" sx={{ color: 'primary.main' }} />,
    },
  ];

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="overline" color="primary" sx={{ letterSpacing: 2, mb: 2, display: 'block' }}>
            OUR STORY
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 3 }}>
            About D.ONE
          </Typography>
          <Typography variant="subtitle1" sx={{ maxWidth: 700, mx: 'auto', mb: 5 }}>
            Your one-stop destination for premium products at competitive prices. 
            Founded in 2018, we've been on a mission to make quality products accessible to everyone.
          </Typography>
          <Box
            component="img"
            src="/api/placeholder/1200/400"
            alt="D.ONE team"
            sx={{
              width: '100%',
              maxHeight: 400,
              objectFit: 'cover',
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Our Mission */}
        <Paper sx={{ p: 4, mb: 8, borderRadius: 2 }} elevation={2}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph>
                At D.ONE, we believe everyone deserves access to high-quality products without breaking the bank. Our mission is to curate the best selection of products across various categories, ensuring that each item meets our strict quality standards.
              </Typography>
              <Typography variant="body1">
                We work directly with manufacturers and suppliers to cut out middlemen, passing the savings on to you while maintaining exceptional quality. From electronics to home goods, we strive to be your trusted source for all your shopping needs.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/api/placeholder/600/400"
                alt="Our mission"
                sx={{
                  width: '100%',
                  borderRadius: 2,
                }}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Company Values */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
            Our Values
          </Typography>
          <Grid container spacing={3}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      {value.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Company History */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
            Our Journey
          </Typography>
          <Timeline position="alternate">
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" component="h3">
                    2018: Foundation
                  </Typography>
                  <Typography>D.ONE was founded with a small selection of electronics and home products.</Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" component="h3">
                    2020: Expansion
                  </Typography>
                  <Typography>We expanded our product range and launched our mobile app.</Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="primary" />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" component="h3">
                    2022: Growth
                  </Typography>
                  <Typography>We reached 100,000 customers and introduced international shipping.</Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color="primary" />
              </TimelineSeparator>
              <TimelineContent>
                <Paper elevation={3} sx={{ p: 3 }}>
                  <Typography variant="h6" component="h3">
                    2024: Innovation
                  </Typography>
                  <Typography>Completely redesigned our platform with enhanced features and user experience.</Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </Box>

        {/* Why Choose Us */}
        <Box sx={{ mb: 8, p: 4, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
            Why Choose D.ONE?
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <List>
                {[
                  'Curated selection of premium products',
                  'Competitive pricing through direct partnerships',
                  'Fast and reliable shipping options',
                  'Secure payment processing',
                ].map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircleIcon sx={{ color: 'white' }} />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List>
                {[
                  '30-day hassle-free returns',
                  '24/7 customer support',
                  'Reward points on every purchase',
                  'Regular promotions and discounts',
                ].map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircleIcon sx={{ color: 'white' }} />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>
        </Box>

        {/* Meet the Team */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
            Meet Our Team
          </Typography>
          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <Box sx={{ pt: 3 }}>
                    <Avatar
                      src={member.image}
                      alt={member.name}
                      sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
                    />
                  </Box>
                  <CardContent>
                    <Typography variant="h6" component="h3">
                      {member.name}
                    </Typography>
                    <Typography variant="subtitle2" color="primary" sx={{ mb: 2 }}>
                      {member.position}
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      {member.bio}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default About;