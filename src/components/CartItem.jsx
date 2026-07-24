import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  TextField,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  const { id, name, price, image, quantity } = item;

  const handleQuantityChange = (event) => {
    const newQuantity = parseInt(event.target.value);
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity);
    }
  };

  const handleIncrement = () => {
    updateQuantity(id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(id, quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(id);
  };

  return (
    <Card sx={{ mb: 2, overflow: 'visible' }}>
      <Box sx={{ display: 'flex', p: 2 }}>
        <CardMedia
          component="img"
          sx={{ width: 100, height: 100, objectFit: 'contain' }}
          image={image}
          alt={name}
        />
        <CardContent sx={{ flex: '1 0 auto', py: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography component="div" variant="h6" sx={{ mb: 1 }}>
                {name}
              </Typography>
              <Typography variant="subtitle1" color="primary" component="div" sx={{ fontWeight: 'bold' }}>
                ${price.toFixed(2)}
              </Typography>
            </Box>
            <IconButton 
              aria-label="delete" 
              onClick={handleRemove}
              size="small"
              sx={{ mt: -1, mr: -1 }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
            <IconButton 
              size="small" 
              onClick={handleDecrement}
              disabled={quantity <= 1}
              sx={{ bgcolor: 'grey.200', '&:hover': { bgcolor: 'grey.300' } }}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <TextField
              type="number"
              variant="outlined"
              size="small"
              value={quantity}
              onChange={handleQuantityChange}
              InputProps={{ inputProps: { min: 1, style: { textAlign: 'center' } } }}
              sx={{ width: 60, mx: 1, '& input': { p: 1 } }}
            />
            <IconButton 
              size="small" 
              onClick={handleIncrement}
              sx={{ bgcolor: 'grey.200', '&:hover': { bgcolor: 'grey.300' } }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
            <Typography variant="body1" sx={{ ml: 'auto', fontWeight: 'bold' }}>
              ${(price * quantity).toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Box>
      <Divider />
    </Card>
  );
};

export default CartItem;