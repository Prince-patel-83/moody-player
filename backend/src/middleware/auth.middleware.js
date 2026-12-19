const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {

   const token  = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Authentication token is required.",
        success:false,
      });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decodedToken.userId;
    console.log("sucess")
    next();
  } catch (error) {
    console.log("auth fail")
    return res.status(401).json({
      message: "Invalid or expired token.",
      success:false,
    });
  }
};

module.exports = protect;