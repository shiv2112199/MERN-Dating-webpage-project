import { userModel } from "../model/schema.js";

export const getNearbyUsers = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ msg: "Unauthorized" });
    }
    // Get logged in user
    const currentUser = await userModel.findById(req.user);

    if (!currentUser) {
      return res.status(404).json({ msg: "User not found" });
    }
    if (!currentUser.location || !Array.isArray(currentUser.location.coordinates)) {
      return res.status(400).json({ msg: "User location not set" });
    }

    const users = await userModel.find({
      _id: { $ne: req.user }, // exclude self

      location: {
        $near: {
          $geometry: currentUser.location,
          $maxDistance: 10000, // 10 km (in meters)
        },
      },
    }).select("-password"); // hide password

    res.json(users);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
