const getUserProfile = async (req, res, next) => {
  try {
    return res.json(req.user);
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserProfile };
