import { Profile } from '../models/index.js';
import { AppError } from '../middleware/errorHandler.js';

export async function getProfile(req, res, next) {
  try {
    let profile = await Profile.findOne({ where: { user_id: req.user.id } });
    if (!profile) {
      profile = await Profile.create({ user_id: req.user.id });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const { full_name, student_id, college, cgpa, notes, profile_image } = req.body;
    let profile = await Profile.findOne({ where: { user_id: req.user.id } });
    if (!profile) {
      profile = await Profile.create({ user_id: req.user.id });
    }
    const updates = {};
    if (full_name !== undefined) updates.full_name = full_name;
    if (student_id !== undefined) updates.student_id = student_id;
    if (college !== undefined) updates.college = college;
    if (cgpa !== undefined) updates.cgpa = cgpa != null ? parseFloat(cgpa) : null;
    if (notes !== undefined) updates.notes = notes;
    if (profile_image !== undefined) updates.profile_image = profile_image;
    if (cgpa != null && (cgpa < 0 || cgpa > 10)) {
      throw new AppError('CGPA must be between 0 and 10', 400);
    }
    await profile.update(updates);
    res.json(profile);
  } catch (err) {
    next(err);
  }
}
