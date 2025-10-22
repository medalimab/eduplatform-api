const express = require('express');
const { addReview, getCourseReviews } = require('../controllers/reviewController');
const router = express.Router({ mergeParams: true });


router.post('/:courseId/reviews', addReview);
router.get('/:courseId/reviews', getCourseReviews);

module.exports = router;
