// routes/authRutes.js 
const express = require('express')

const router = express.Router()
const {

    register,
    forgotPassword,
    verifyOtp,
    resetPassword,
    login
    
}=require('../controllers/userCtrl');

// register 
router.post('/register',register);

// Send Otp 
router.post('/forgot-password',forgotPassword);

// Verify OTP 
router.post('/verify-otp',verifyOtp);

// Reset Password after otp verified 
router.post('/reset-password',resetPassword);

// Login 
router.post('/login',login);




module.exports =router