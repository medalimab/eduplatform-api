const express = require('express');
const {
  createCourse, getCourses, getCourseById,
  enrollUserInCourse, getCourseStudents
} = require('../controllers/courseController');

const router = express.Router();

router.post('/', createCourse);         
router.get('/', getCourses);            
router.get('/:id', getCourseById);      

// Many-to-Many
router.post('/:courseId/enroll', enrollUserInCourse);       
router.get('/:courseId/students', getCourseStudents);       

module.exports = router;
