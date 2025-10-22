const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Course = require('../models/Course');
const User = require('../models/User');

exports.addReview = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { rating, comment, userId } = req.body;

  if (!rating || !userId) { res.status(400); throw new Error('rating et userId sont requis'); }
  const course = await Course.findById(courseId);
  if (!course) { res.status(404); throw new Error('Cours non trouvé'); }

  const user = await User.findById(userId);
  if (!user) { res.status(404); throw new Error('Utilisateur non trouvé'); }

  const review = await Review.create({ rating, comment, course: courseId, user: userId });
  res.status(201).json(review);
});

exports.getCourseReviews = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const reviews = await Review.find({ course: courseId })
    .populate('user', 'username email')
    .sort({ createdAt: -1 });
  res.status(200).json(reviews);
});
