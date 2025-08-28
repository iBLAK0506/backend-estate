import { User } from "../src/models/User.js";
import { HttpError } from "../src/utils/error.js";

export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    res.json({ user });
  } catch (e) {
    next(e);
  }
}

export async function updateMe(req, res, next) {
  try {
    const { name, avatarUrl } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, avatarUrl },
      { new: true }
    );
    res.json({ user });
  } catch (e) {
    next(e);
  }
}

export async function getPublicProfile(req, res, next) {
  try {
    const user = await User.findById(req.params.id).select(
      "name avatarUrl role createdAt"
    );
    if (!user) throw new HttpError(404, "User not found");
    res.json({ user });
  } catch (e) {
    next(e);
  }
}

export async function addFavorite(req, res, next) {
  try {
    const { propertyId } = req.params;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $addToSet: { favorites: propertyId } },
      { new: true }
    ).populate("favorites");
    res.json({ favorites: user.favorites });
  } catch (e) {
    next(e);
  }
}

export async function removeFavorite(req, res, next) {
  try {
    const { propertyId } = req.params;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { favorites: propertyId } },
      { new: true }
    ).populate("favorites");
    res.json({ favorites: user.favorites });
  } catch (e) {
    next(e);
  }
}

export async function listFavorites(req, res, next) {
  try {
    const user = await User.findById(req.user.id).populate("favorites");
    res.json({ favorites: user.favorites });
  } catch (e) {
    next(e);
  }
}
