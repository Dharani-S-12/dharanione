import React from 'react';
import { 
  Card, 
  CardActionArea, 
  CardActions, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box, 
  Rating, 
  Chip
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { id, name, price, rating, image, category, stock } = product;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
        }
      }}
    >
      <CardActionArea 
        component={RouterLink} 
        to={`/product/${id}`}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative', pt: '75%' }}>
          <CardMedia
            component="img"
            image={image}
            alt={name}
            sx={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              objectPosition: 'center'
            }}
          />
          {stock <= 5 && stock > 0 && (
            <Chip 
              label="Low Stock" 
              color="warning" 
              size="small"
              sx={{ 
                position: 'absolute', 
                top: 8, 
                right: 8
              }} 
            />
          )}
          {stock === 0 && (
            <Chip 
              label="Out of Stock" 
              color="error" 
              size="small"
              sx={{ 
                position: 'absolute', 
                top: 8, 
                right: 8
              }} 
            />
          )}
          <Chip 
            label={category} 
            size="small"
            sx={{ 
              position: 'absolute', 
              top: 8, 
              left: 8, 
              bgcolor: 'rgba(255,255,255,0.8)', 
              color: 'text.primary'
            }} 
          />
        </Box>
        
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {name}
          </Typography>
          
          <Box display="flex" alignItems="center" mb={1}>
            <Rating value={rating} precision={0.1} size="small" readOnly />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              {rating}
            </Typography>
          </Box>
          
          <Typography variant="h6" color="primary" fontWeight="bold">
            ${price.toFixed(2)}
          </Typography>
        </CardContent>
      </CardActionArea>
      
      <CardActions sx={{ justifyContent: 'space-between', p: 2, pt: 0 }}>
        <Button 
          size="small" 
          color="primary"
          component={RouterLink}
          to={`/product/${id}`}
        >
          View Details
        </Button>
        <Button 
          variant="contained" 
          size="small" 
          color="secondary"
          startIcon={<ShoppingCartIcon />}
          onClick={handleAddToCart}
          disabled={stock === 0}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;