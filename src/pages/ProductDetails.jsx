import React, { useState, useEffect, useContext } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Box, 
  Button, 
  Rating,
  Tabs,
  Tab,
  Divider,
  TextField,
  Alert,
  Chip,
  IconButton,
  Breadcrumbs,
  Card,
  CardContent,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CachedIcon from '@mui/icons-material/Cached';
import SecurityIcon from '@mui/icons-material/Security';
import ShareIcon from '@mui/icons-material/Share';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useParams, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const TabPanel = (props) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  
  useEffect(() => {
    // Find product by ID
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      // Product not found
      navigate('/');
    }
    
    // Reset state when product changes
    setQuantity(1);
    setTabValue(0);
    setAddedToCart(false);
  }, [id, navigate]);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleQuantityChange = (event) => {
    const value = parseInt(event.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };
  
  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
      setAddedToCart(true);
      
      // Reset notification after 3 seconds
      setTimeout(() => {
        setAddedToCart(false);
      }, 3000);
    }
  };
  
  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };
  
  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };
  
  // If product is null, show loading
  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5">Loading product...</Typography>
      </Container>
    );
  }
  
  // Find related products (same category)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  
  // Mock images array (in a real app, these would come from the product data)
  const productImages = [
    `/api/placeholder/600/600?text=${product.title}`,
    `/api/placeholder/600/600?text=${product.title}%20View%202`,
    `/api/placeholder/600/600?text=${product.title}%20View%203`,
    `/api/placeholder/600/600?text=${product.title}%20View%204`,
  ];
  
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          aria-label="breadcrumb"
          sx={{ mb: 4 }}
        >
          <Link 
            underline="hover" 
            color="inherit" 
            onClick={() => navigate('/')}
            sx={{ cursor: 'pointer' }}
          >
            Home
          </Link>
          <Link
            underline="hover"
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ cursor: 'pointer', textTransform: 'capitalize' }}
          >
            {product.category}
          </Link>
          <Typography color="text.primary">{product.title}</Typography>
        </Breadcrumbs>
        
        {addedToCart && (
          <Alert 
            severity="success" 
            sx={{ mb: 3 }}
            onClose={() => setAddedToCart(false)}
          >
            Product added to your cart!
          </Alert>
        )}
        
        <Grid container spacing={6}>
          {/* Product Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative' }}>
              <Box
                component="img"
                src={productImages[currentImageIndex]}
                alt={product.title}
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  mb: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
              />
              
              {/* Image thumbnails */}
              <Grid container spacing={2}>
                {productImages.map((img, index) => (
                  <Grid item xs={3} key={index}>
                    <Box
                      component="img"
                      src={img}
                      alt={`${product.title} thumbnail ${index + 1}`}
                      onClick={() => handleThumbnailClick(index)}
                      sx={{
                        width: '100%',
                        height: 80,
                        objectFit: 'cover',
                        borderRadius: 1,
                        cursor: 'pointer',
                        border: index === currentImageIndex ? '2px solid' : '2px solid transparent',
                        borderColor: index === currentImageIndex ? 'primary.main' : 'transparent',
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
          
          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Chip 
                  label={product.category} 
                  size="small" 
                  color="primary" 
                  sx={{ 
                    textTransform: 'capitalize',
                    borderRadius: 1,
                    mb: 1,
                  }} 
                />
                <IconButton onClick={handleFavoriteToggle} color={isFavorite ? 'secondary' : 'default'}>
                  {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
              </Box>
              
              <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                {product.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={product.rating} precision={0.5} readOnly />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  ({Math.floor(Math.random() * 500) + 10} reviews)
                </Typography>
              </Box>
              
              <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 3 }}>
                ${product.price.toFixed(2)}
              </Typography>
              
              <Typography variant="body1" paragraph>
                {product.description || 'A premium quality product from D.ONE. This versatile item is perfect for everyday use with its durable construction and elegant design. Experience unmatched quality and value.'}
              </Typography>
              
              {/* Stock status */}
              <Box sx={{ mb: 3 }}>
                <Typography 
                  variant="subtitle2" 
                  sx={{ 
                    color: 'success.main',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <Box 
                    component="span" 
                    sx={{ 
                      width: 8, 
                      height: 8, 
                      borderRadius: '50%', 
                      bgcolor: 'success.main', 
                      display: 'inline-block',
                      mr: 1,
                    }} 
                  />
                  In Stock
                </Typography>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              {/* Add to cart section */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                <TextField
                  label="Quantity"
                  type="number"
                  value={quantity}
                  onChange={handleQuantityChange}
                  InputProps={{ inputProps: { min: 1 } }}
                  size="small"
                  sx={{ width: 100, mr: 2 }}
                />
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large"
                  startIcon={<AddShoppingCartIcon />}
                  onClick={handleAddToCart}
                  sx={{ flexGrow: 1, py: 1.5 }}
                >
                  Add to Cart
                </Button>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Button 
                  variant="outlined" 
                  color="primary"
                  size="large"
                  onClick={() => navigate('/order')}
                  sx={{ width: '48%' }}
                >
                  Buy Now
                </Button>
                <Button 
                  variant="outlined" 
                  color="secondary"
                  size="large"
                  startIcon={<ShareIcon />}
                  sx={{ width: '48%' }}
                >
                  Share
                </Button>
              </Box>
              
              {/* Features */}
              <Card variant="outlined" sx={{ mb: 3 }}>
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <LocalShippingIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="caption" display="block">
                          Free Shipping
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <CachedIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="caption" display="block">
                          Easy Returns
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <SecurityIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="caption" display="block">
                          Warranty
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
        
        {/* Product Tabs */}
        <Box sx={{ mt: 8 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange} 
              aria-label="product tabs"
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                }
              }}
            >
              <Tab label="Description" id="product-tab-0" />
              <Tab label="Specifications" id="product-tab-1" />
              <Tab label="Reviews" id="product-tab-2" />
              <Tab label="Shipping & Returns" id="product-tab-3" />
            </Tabs>
          </Box>
          <TabPanel value={tabValue} index={0}>
            <Typography variant="body1" paragraph>
              {product.description || `The ${product.title} is a premium quality product designed to enhance your everyday experience. Crafted with meticulous attention to detail and using only the finest materials, this product offers both functionality and elegance.`}
            </Typography>
            <Typography variant="body1" paragraph>
              Key features include superior build quality, elegant design, and exceptional performance. This product is ideal for both personal use and as a thoughtful gift for friends and family.
            </Typography>
            <Typography variant="body1">
              At D.ONE, we pride ourselves on offering only the best products at competitive prices. The {product.title} is no exception, providing excellent value for money and long-lasting durability.
            </Typography>
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Product Specifications
                </Typography>
                <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse' }}>
                  <Box component="tbody">
                    {[
                      { name: 'Brand', value: 'D.ONE' },
                      { name: 'Model', value: `DN-${Math.floor(Math.random() * 1000)}` },
                      { name: 'Category', value: product.category },
                      { name: 'Material', value: 'Premium Quality' },
                      { name: 'Weight', value: `${(Math.random() * 5).toFixed(2)} kg` },
                      { name: 'Dimensions', value: `${Math.floor(Math.random() * 30) + 10}cm x ${Math.floor(Math.random() * 30) + 10}cm x ${Math.floor(Math.random() * 15) + 5}cm` },
                    ].map((spec, index) => (
                      <Box component="tr" key={index} sx={{ 
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        '&:last-child': { border: 'none' }
                      }}>
                        <Box component="td" sx={{ py: 2, pr: 6, color: 'text.secondary' }}>
                          {spec.name}
                        </Box>
                        <Box component="td" sx={{ py: 2, fontWeight: 500 }}>
                          {spec.value}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Package Contents
                </Typography>
                <Box sx={{ mb: 4 }}>
                  <ul style={{ paddingLeft: '20px', marginTop: 0 }}>
                    <li><Typography variant="body1" paragraph>{product.title}</Typography></li>
                    <li><Typography variant="body1" paragraph>User Manual</Typography></li>
                    <li><Typography variant="body1" paragraph>Warranty Card</Typography></li>
                    <li><Typography variant="body1">Accessories (if applicable)</Typography></li>
                  </ul>
                </Box>
                
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Warranty Information
                </Typography>
                <Typography variant="body1">
                  This product comes with a 1-year manufacturer's warranty covering defects in materials and workmanship under normal use.
                </Typography>
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Customer Reviews
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h3" component="span" sx={{ fontWeight: 'bold', mr: 2 }}>
                  {product.rating.toFixed(1)}
                </Typography>
                <Box>
                  <Rating value={product.rating} precision={0.5} readOnly />
                  <Typography variant="body2" color="text.secondary">
                    Based on {Math.floor(Math.random() * 500) + 10} reviews
                  </Typography>
                </Box>
              </Box>
            </Box>
            
            <Divider sx={{ mb: 4 }} />
            
            {/* Sample reviews */}
            {[
              { name: 'John Smith', rating: 5, date: '2 weeks ago', comment: 'Excellent product! Exceeded my expectations in every way. The quality is outstanding and it works perfectly.' },
              { name: 'Sarah Johnson', rating: 4, date: '1 month ago', comment: 'Very good product overall. Sleek design and works as described. The only minor issue is that setup could be more intuitive.' },
              { name: 'Michael Brown', rating: 5, date: '2 months ago', comment: 'Absolutely love this! Fast shipping and the product is exactly what I needed. Will definitely buy from D.ONE again.' }
            ].map((review, index) => (
              <Box key={index} sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {review.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {review.date}
                  </Typography>
                </Box>
                <Rating value={review.rating} size="small" readOnly sx={{ mb: 1 }} />
                <Typography variant="body2">{review.comment}</Typography>
                {index < 2 && <Divider sx={{ mt: 4 }} />}
              </Box>
            ))}
            
            <Button 
              variant="outlined" 
              color="primary" 
              sx={{ mt: 2 }}
            >
              Write a Review
            </Button>
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Shipping Information
                </Typography>
                <Typography variant="body1" paragraph>
                  We offer the following shipping options:
                </Typography>
                <Box component="ul" sx={{ pl: 2, mb: 3 }}>
                  <li>
                    <Typography variant="body1" paragraph>
                      <strong>Standard Shipping (3-5 business days):</strong> Free on orders over $50, otherwise $5.99
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body1" paragraph>
                      <strong>Express Shipping (1-2 business days):</strong> $12.99
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body1">
                      <strong>International Shipping (7-14 business days):</strong> Rates calculated at checkout
                    </Typography>
                  </li>
                </Box>
                <Typography variant="body1">
                  Please note that shipping times may vary during peak seasons and holidays. All orders are processed within 24 hours of placement.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Return Policy
                </Typography>
                <Typography variant="body1" paragraph>
                  We want you to be completely satisfied with your purchase. If for any reason you're not happy with your order, we accept returns under the following conditions:
                </Typography>
                <Box component="ul" sx={{ pl: 2 }}>
                  <li>
                    <Typography variant="body1" paragraph>
                      Items can be returned within 30 days of delivery
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body1" paragraph>
                      Products must be in their original condition and packaging
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body1" paragraph>
                      Include the original receipt or proof of purchase
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body1">
                      Refunds will be processed within 5-7 business days after we receive the returned item
                    </Typography>
                  </li>
                </Box>
              </Grid>
            </Grid>
          </TabPanel>
        </Box>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
              Related Products
            </Typography>
            <Grid container spacing={3}>
              {relatedProducts.map((relatedProduct) => (
                <Grid item xs={12} sm={6} md={3} key={relatedProduct.id}>
                  <ProductCard product={relatedProduct} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProductDetails;