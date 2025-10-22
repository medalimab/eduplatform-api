const asyncHandler = require('express-async-handler');
const Profile = require('../models/Profile');
const User = require('../models/User');

exports.createProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { bio, website } = req.body;

  const user = await User.findById(userId);
  if (!user) { res.status(404); throw new Error('Utilisateur non trouvé'); }

  const exists = await Profile.findOne({ user: userId });
  if (exists) { res.status(409); throw new Error('Profil existe déjà'); }

  const profile = await Profile.create({ user: userId, bio, website });
  res.status(201).json(profile);
});

exports.getProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const profile = await Profile.findOne({ user: userId }).populate('user', 'username email');
  if (!profile) { res.status(404); throw new Error('Profil non trouvé'); }
  res.status(200).json(profile);
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { bio, website } = req.body;
  const profile = await Profile.findOneAndUpdate(
    { user: userId },
    { $set: { bio, website } },
    { new: true }
  );
  if (!profile) { res.status(404); throw new Error('Profil non trouvé'); }
  res.status(200).json(profile);
});
