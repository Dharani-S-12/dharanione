import React, { useState, useContext } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Box, 
  Paper, 
  Stepper,
  Step,
  StepLabel,
  Button,
  Divider,
  TextField,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  FormLabel,
  Card,
  CardContent,
  Alert,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaymentIcon from '@mui/icons-material/Payment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const steps = ['Shopping Cart', 'Shipping Details', 'Payment', 'Confirmation'];

const Order = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
  });
  
  const [paymentDetails, setPaymentDetails] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'credit',
  });
  
  const [errors, setErrors] = useState({});
  
  // Calculate order summary
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.07; // 7% tax
  const total = subtotal + shipping + tax;
  
  const handleNext = () => {
    if (activeStep === 0 && cart.length === 0) {
      setErrors({ cart: 'Your cart is empty' });
      return;
    }
    
    if (activeStep === 1) {
      // Validate shipping details
      const newErrors = {};
      Object.keys(shippingDetails).forEach(key => {
        if (!shippingDetails[key]) {
          newErrors[key] = 'This field is required';
        }
      });
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }
    
    if (activeStep === 2) {
      // Validate payment details
      const newErrors = {};
      Object.keys(paymentDetails).forEach(key => {
        if (key !== 'paymentMethod' && !paymentDetails[key]) {
          newErrors[key] = 'This field is required';
        }
      });
      
      if (paymentDetails.cardNumber && !/^\d{16}$/.test(paymentDetails.cardNumber)) {
        newErrors.cardNumber = 'Please enter a valid 16-digit card number';
      }
      
      if (paymentDetails.cvv && !/^\d{3,4}$/.test(paymentDetails.cvv)) {
        newErrors.cvv = 'Please enter a valid CVV';
      }
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }
    
    setErrors({});
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    
    // After completing the order
    if (activeStep === 3) {
      clearCart();
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };
  
  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };
  
  const handleRemoveItem = (id) => {
    removeFromCart(id);
  };
  
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Your Shopping Cart
            </Typography>
            
            {cart.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <ShoppingCartIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Your cart is empty
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Looks like you haven't added any products to your cart yet.
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </Button>
              </Box>
            ) : (
              <>
                <List>
                  {cart.map((item) => (
                    <Paper key={item.id} sx={{ mb: 2, p: 2 }}>
                      <ListItem disableGutters>
                        <Box 
                          component="img"
                          src={`/api/placeholder/80/80?text=${item.title}`}
                          alt={item.title}
                          sx={{ width: 80, height: 80, mr: 2, objectFit: 'cover', borderRadius: 1 }}
                        />
                        <ListItemText
                          primary={<Typography variant="subtitle1" fontWeight={500}>{item.title}</Typography>}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                ${item.price.toFixed(2)} × {item.quantity}
                              </Typography>
                            </Box>
                          }
                        />
                        <Typography variant="subtitle1" fontWeight="bold" sx={{ mr: 2 }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </Typography>
                        <ListItemSecondaryAction>
                          <IconButton 
                            edge="end" 
                            onClick={() => handleRemoveItem(item.id)}
                            size="small"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    </Paper>
                  ))}
                </List>
                
                {errors.cart && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {errors.cart}
                  </Alert>
                )}
              </>
            )}
          </Box>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Shipping Details
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Please enter your shipping information below.
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={shippingDetails.firstName}
                  onChange={handleShippingChange}
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={shippingDetails.lastName}
                  onChange={handleShippingChange}
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={shippingDetails.address}
                  onChange={handleShippingChange}
                  error={!!errors.address}
                  helperText={errors.address}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  name="city"
                  value={shippingDetails.city}
                  onChange={handleShippingChange}
                  error={!!errors.city}
                  helperText={errors.city}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="State/Province"
                  name="state"
                  value={shippingDetails.state}
                  onChange={handleShippingChange}
                  error={!!errors.state}
                  helperText={errors.state}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ZIP/Postal Code"
                  name="zipCode"
                  value={shippingDetails.zipCode}
                  onChange={handleShippingChange}
                  error={!!errors.zipCode}
                  helperText={errors.zipCode}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Country"
                  name="country"
                  value={shippingDetails.country}
                  onChange={handleShippingChange}
                  error={!!errors.country}
                  helperText={errors.country}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={shippingDetails.phone}
                  onChange={handleShippingChange}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  required
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              Payment Method
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Please enter your payment details below.
            </Typography>
            
            <FormControl component="fieldset" sx={{ mb: 3 }}>
              <FormLabel component="legend">Select Payment Method</FormLabel>
              <RadioGroup
                name="paymentMethod"
                value={paymentDetails.paymentMethod}
                onChange={handlePaymentChange}
                row
              >
                <FormControlLabel 
                  value="credit" 
                  control={<Radio />} 
                  label="Credit Card" 
                />
                <FormControlLabel 
                  value="debit" 
                  control={<Radio />} 
                  label="Debit Card" 
                />
                <FormControlLabel 
                  value="paypal" 
                  control={<Radio />} 
                  label="PayPal" 
                />
              </RadioGroup>
            </FormControl>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name on Card"
                  name="cardName"
                  value={paymentDetails.cardName}
                  onChange={handlePaymentChange}
                  error={!!errors.cardName}
                  helperText={errors.cardName}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Card Number"
                  name="cardNumber"
                  value={paymentDetails.cardNumber}
                  onChange={handlePaymentChange}
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Expiry Date (MM/YY)"
                  name="expiryDate"
                  value={paymentDetails.expiryDate}
                  onChange={handlePaymentChange}
                  error={!!errors.expiryDate}
                  helperText={errors.expiryDate}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="CVV"
                  name="cvv"
                  value={paymentDetails.cvv}
                  onChange={handlePaymentChange}
                  error={!!errors.cvv}
                  helperText={errors.cvv}
                  required
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 3:
        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 3 }}>
            <CheckCircleIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Thank You!
            </Typography>
            <Typography variant="h6" gutterBottom>
              Your order has been placed successfully
            </Typography>
            <Typography variant="body1" color="text.secondary" align="center" paragraph>
              We've sent a confirmation email to your email address with your order details.
            </Typography>
            <Typography variant="body1" paragraph>
              Order Number: <strong>D-ONE-{Math.floor(Math.random() * 10000)}</strong>
            </Typography>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => navigate('/')}
              sx={{ mt: 3 }}
            >
              Continue Shopping
            </Button>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };
  
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 2 }}>
              <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
              
              {getStepContent(activeStep)}
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  disabled={activeStep === 0 || activeStep === steps.length - 1}
                  onClick={handleBack}
                  startIcon={<ArrowBackIcon />}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                  disabled={cart.length === 0 && activeStep === 0}
                >
                  {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                </Button>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Order Summary
                </Typography>
                <List dense>
                  <ListItem disableGutters>
                    <ListItemText primary="Subtotal" />
                    <Typography variant="body1">
                      ${subtotal.toFixed(2)}
                    </Typography>
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemText 
                      primary="Shipping" 
                      secondary={subtotal > 100 ? "Free shipping on orders over $100" : "Standard shipping"} 
                    />
                    <Typography variant="body1">
                      ${shipping.toFixed(2)}
                    </Typography>
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemText primary="Tax (7%)" />
                    <Typography variant="body1">
                      ${tax.toFixed(2)}
                    </Typography>
                  </ListItem>
                  <Divider sx={{ my: 2 }} />
                  <ListItem disableGutters>
                    <ListItemText 
                      primary={
                        <Typography variant="subtitle1" fontWeight="bold">
                          Total
                        </Typography>
                      } 
                    />
                    <Typography variant="subtitle1" fontWeight="bold">
                      ${total.toFixed(2)}
                    </Typography>
                  </ListItem>
                </List>
              </CardContent>
            </Card>
            
            {activeStep < steps.length - 1 && (
              <Card elevation={0} sx={{ borderRadius: 2, mt: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    Need Help?
                  </Typography>
                  <Typography variant="body2" paragraph>
                    If you have any questions about your order, please contact our customer support.
                  </Typography>
                  <Button 
                    variant="outlined" 
                    color="primary"
                    fullWidth
                    onClick={() => navigate('/contact')}
                  >
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Order;