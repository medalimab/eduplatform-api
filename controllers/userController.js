const asyncHandler = require('express-async-handler');
const User = require('../models/User');

exports.createUser = asyncHandler(async (req, res) => {
  const { username, email } = req.body;
  if (!username || !email) {
    res.status(400);
    throw new Error('username et email sont requis');
  }
  const exists = await User.findOne({ $or: [{ username }, { email }] });
  if (exists) {
    res.status(409);
    throw new Error('Utilisateur déjà existant (username ou email)');
  }
  const user = await User.create({ username, email });
  res.status(201).json(user);
});

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-__v');
  res.status(200).json(users);
});

exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).populate('courses');
  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }
  res.status(200).json(user);
});

exports.getUserCourses = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId).populate('courses');
  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }
  res.status(200).json(user.courses);
});
