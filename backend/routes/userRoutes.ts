const express=require('express');
const router=express.Router();

const {signUpUser}=require('../controllers/userControllers');
router.post('/signup',signUpUser);

module.exports=router;