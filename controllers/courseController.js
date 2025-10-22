const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const User = require('../models/User');

exports.createCourse = asyncHandler(async (req, res) => {
  const { title, description, instructor } = req.body;
  if (!title || !description || !instructor) {
    res.status(400);
    throw new Error('title, description, instructor sont requis');
  }
  const exists = await Course.findOne({ title });
  if (exists) { res.status(409); throw new Error('Cours déjà existant'); }

  const course = await Course.create({ title, description, instructor });
  res.status(201).json(course);
});

exports.getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find().select('-__v');
  res.status(200).json(courses);
});

exports.getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate('students', 'username email');
  if (!course) { res.status(404); throw new Error('Cours non trouvé'); }
  res.status(200).json(course);
});

exports.enrollUserInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { userId } = req.body;

  const course = await Course.findById(courseId);
  const user = await User.findById(userId);

  if (!course || !user) {
    res.status(404);
    throw new Error('Cours ou utilisateur non trouvé');
  }

  
  if (!course.students.some(id => id.toString() === userId)) {
    course.students.push(userId);
    await course.save();
  }
  if (!user.courses.some(id => id.toString() === courseId)) {
    user.courses.push(courseId);
    await user.save();
  }

  res.status(200).json({ message: 'Inscription réussie' });
});

exports.getCourseStudents = asyncHandler(async (req, res) => {
  const course = await Course
    .findById(req.params.courseId)
    .populate('students', 'username email');
  if (!course) { res.status(404); throw new Error('Cours non trouvé'); }
  res.status(200).json(course.students);
});
