const express = require('express');
const { createUser, getUsers, getUserById, getUserCourses } = require('../controllers/userController');
const router = express.Router();

router.post('/', createUser);          
router.get('/', getUsers);             
router.get('/:id', getUserById);       
router.get('/:userId/courses', getUserCourses); 

module.exports = router;
