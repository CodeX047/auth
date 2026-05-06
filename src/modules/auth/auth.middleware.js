import apiError from "../../common/utils/api-errors.js";
import User from "./auth.model.js";
import { verifyAccessToken } from "../../common/utils/jwt.utils.js";

const authenticate = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) throw apiError.unauthorized("Not authenticate");

  const decode = verifyAccessToken(token);

  const user = await User.findById(decode.id);

  if (!user) throw apiError.unauthorized("User no longer exists");

  req.user = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  next();
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw apiError.forbidden(
        "You do not have premission to perform this action",
      );
    }
    next();
  };
};

export { authenticate, authorize };
