import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Box, 
  Paper, 
  Button,
  Card,
  CardMedia,
  CardContent,
  Tabs,
  Tab,
  Divider,
  Chip,
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CachedIcon from '@mui/icons-material/Cached';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const Home = () => {
  const [category, setCategory] = useState('all');

  const handleCategoryChange = (event, newValue) => {
    setCategory(newValue);
  };

  const filteredProducts = category === 'all' 
    ? products 
    : products.filter(product => product.category === category);

  const uniqueCategories = ['all', ...new Set(products.map(product => product.category))];

  return (
    <Box sx={{ pb: 8 }}>
      {/* Hero Section */}
      <Paper 
        sx={{ 
          position: 'relative',
          height: { xs: 400, md: 500 },
          bgcolor: 'primary.main',
          color: 'white',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          mb: 6
        }}
        elevation={0}
      >
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Box sx={{ p: { xs: 3, md: 0 } }}>
                <Typography variant="overline" sx={{ opacity: 0.8, letterSpacing: 2 }}>
                  Welcome to D.ONE
                </Typography>
                <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2, mt: 1 }}>
                  Premium Products at Unbeatable Prices
                </Typography>
                <Typography variant="subtitle1" sx={{ mb: 4, maxWidth: 450 }}>
                  Discover our curated collection of high-quality products for your every need. From cutting-edge electronics to stylish home essentials.
                </Typography>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                >
                  Shop Now
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box 
                sx={{
                  position: 'relative',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Box
                  component="img"
                  src="/api/placeholder/500/400"
                  alt="Hero product"
                  sx={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Paper>

      {/* Features Section */}
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <LocalShippingIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Free Shipping
              </Typography>
              <Typography variant="body2" color="text.secondary">
                On orders over $50
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <CachedIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Easy Returns
              </Typography>
              <Typography variant="body2" color="text.secondary">
                30-day return policy
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <SecurityIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Secure Payment
              </Typography>
              <Typography variant="body2" color="text.secondary">
                100% secure checkout
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <SupportAgentIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                24/7 Support
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Round-the-clock assistance
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Featured Categories */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
            Shop by Category
          </Typography>
          <Grid container spacing={3}>
            {uniqueCategories.filter(cat => cat !== 'all').map((category) => (
              <Grid item xs={6} sm={4} md={3} key={category}>
                <Card 
                  sx={{ 
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                    }
                  }}
                >
                  <Box sx={{ position: 'relative', pt: '60%' }}>
                    <CardMedia
                      component="img"
                      image={`/api/placeholder/400/300?text=${category}`}
                      alt={category}
                      sx={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                      }}
                    />
                  </Box>
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h6" component="h3" sx={{ textTransform: 'capitalize' }}>
                      {category.replace('-', ' ')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Product Listing */}
        <Box sx={{ mb: 8 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
              Featured Products
            </Typography>
            <Button color="primary" endIcon={<ArrowForwardIcon />}>
              View All
            </Button>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Tabs 
              value={category}
              onChange={handleCategoryChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="product categories"
              sx={{
                mb: 3,
                '& .MuiTab-root': {
                  textTransform: 'capitalize',
                  minWidth: 'auto',
                  px: 3,
                },
              }}
            >
              {uniqueCategories.map((cat) => (
                <Tab 
                  key={cat} 
                  value={cat} 
                  label={cat === 'all' ? 'All Products' : cat.replace('-', ' ')}
                />
              ))}
            </Tabs>
          </Box>

          <Grid container spacing={3}>
            {filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Special Offer */}
        <Paper 
          sx={{ 
            p: 4, 
            mb: 8, 
            bgcolor: 'secondary.light', 
            borderRadius: 3,
            overflow: 'hidden',
            position: 'relative',
          }}
          elevation={0}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="overline" color="secondary.dark" sx={{ letterSpacing: 2, fontWeight: 'bold' }}>
                Limited Time Offer
              </Typography>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 2, mt: 1 }}>
                Get 20% Off on All Electronics
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Use code <Chip label="DONE20" sx={{ mx: 1 }} /> at checkout to avail this special discount. Hurry, offer valid for a limited time only!
              </Typography>
              <Button 
                variant="contained" 
                color="secondary" 
                size="large"
              >
                Shop Electronics
              </Button>
            </Grid>
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box 
                component="img" 
                src="/api/placeholder/400/300"
                alt="Special offer" 
                sx={{ maxWidth: '100%', maxHeight: 300, objectFit: 'contain' }}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Testimonials */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, fontWeight: 'bold', textAlign: 'center' }}>
            What Our Customers Say
          </Typography>
          <Divider sx={{ mb: 4 }} />
          <Grid container spacing={3}>
            {[1, 2, 3].map((item) => (
              <Grid item xs={12} md={4} key={item}>
                <Card sx={{ height: '100%', p: 3 }}>
                  <Box sx={{ display: 'flex', mb: 2 }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Box 
                        key={star} 
                        component="span" 
                        sx={{ color: 'warning.main', mr: 0.5, fontSize: 20 }}
                      >
                        ★
                      </Box>
                    ))}
                  </Box>
                  <Typography variant="body1" paragraph sx={{ mb: 2, fontStyle: 'italic' }}>
                    "D.ONE has the best selection of products at amazing prices. Their customer service is exceptional, and shipping is always fast."
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box 
                      component="img" 
                      src="/api/placeholder/50/50"
                      alt="Customer" 
                      sx={{ width: 40, height: 40, borderRadius: '50%', mr: 2 }}
                    />
                    <Box>
                      <Typography variant="subtitle2">Customer Name</Typography>
                      <Typography variant="caption" color="text.secondary">Loyal Customer</Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;