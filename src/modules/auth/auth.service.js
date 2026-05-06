import apiError from "../../common/utils/api-errors.js";
import {
  generateAccessToken,
  generateRefreshToken,
  generateResetToken,
  hashToken,
  verifyRefreshToken,
} from "../../common/utils/jwt.utils.js";
import User from "./auth.model.js";
import {
  sendVerificationEmail,
  sendForgotPasswordEmail,
} from "../../common/utils/email.js";
import fs from "node:fs";
import imagekit from "../../common/config/imagekit.js";

const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) throw apiError.conflict("email already exists");

  const { rawToken, hashedToken } = generateResetToken();
  const user = await User.create({
    name,
    email,
    password,
    role,
    verificationToken: hashedToken,
    verificationTokenExpire: Date.now() + 10 * 60 * 1000,
  });

  try {
    await sendVerificationEmail(email, rawToken);
  } catch (error) {
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save({ validateBeforeSave: false });

    throw apiError.internal("Failed to send verification email");
  }

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.verificationToken;
  return userObj;
};

const verify = async ({ token }) => {
  if (!token) throw apiError.badRequest("Token is invalid");
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    verificationToken: hashedToken,
    verificationTokenExpire: { $gt: Date.now() },
  }).select("+verificationToken +verificationTokenExpire");

  if (!user) throw apiError.badRequest("Token is invalid or expired");

  if (user.isVerified) {
    throw apiError.badRequest("User already verified");
  }

  user.isVerified = true;
  user.verificationToken = undefined;
  user.verificationTokenExpire = undefined;

  await user.save({ validateBeforeSave: false });

  return;
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) throw apiError.unauthorized("Invalid email or password");

  const isMatch = await user.comparePassword(password);

  if (!isMatch) throw apiError.unauthorized("Invalid email or password");

  if (!user.isVerified)
    throw apiError.forbidden("Please verify your email before login");

  const accessToken = generateAccessToken({ id: user._id, role: user.role });

  const refershToken = generateRefreshToken({ id: user._id });

  user.refreshToken = hashToken(refershToken);

  await user.save({ validateBeforeSave: false });

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.refreshToken;

  return { user: userObj, accessToken, refershToken };
};

const refresh = async (token) => {
  if (!token) throw apiError.unauthorized("Refresh token missing");

  let decoded;
  try {
    decoded = verifyRefreshToken(token);
  } catch {
    throw apiError.unauthorized("Invalid refresh token");
  }

  const user = await User.findById(decoded.id).select("+refreshToken");

  if (!user) throw apiError.unauthorized("User not found");

  if (user.refreshToken !== hashToken(token)) {
    throw apiError.unauthorized("Invalid refresh token");
  }

  const accessToken = generateAccessToken({ id: user._id, role: user.role });

  return accessToken;
};

const logout = async (userId) => {
  const user = await User.findById(userId);

  if (!user) throw apiError.unauthorized("User not found");

  user.refreshToken = undefined;
  await user.save({ validateBeforeSave: false });
};

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) return;

  if (!user.isVerified) {
    throw apiError.badRequest("Please verify your email first");
  }

  const { rawToken, hashedToken } = generateResetToken();

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

  await user.save();

  try {
    await sendForgotPasswordEmail(email, rawToken);
  } catch (error) {
    console.log("Forgot password email failed:", error);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });

    throw apiError.internal("Failed to send reset email");
  }
};

const resetPassword = async ({ token, password }) => {
  if (!token) throw apiError.badRequest("Token is invalid");
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  }).select("+resetPasswordToken +resetPasswordExpire +password");

  if (!user) throw apiError.badRequest("Token is invalid or expired");

  const isSame = await user.comparePassword(password);
  if (isSame) throw apiError.badRequest("New password must be different");

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  user.refreshToken = undefined;
  await user.save({ validateBeforeSave: false });
};

const getMe = async (UserId) => {
  const user = await User.findById(UserId);

  if (!user) throw apiError.notFound("No user found");

  return { id: user._id, name: user.name, email: user.email, role: user.role };
};

const avatarUpload = async (userId, file) => {
  try {
    const fileStream = fs.createReadStream(file.path);

    const uplaodResponse = await imagekit.files.upload({
      file: fileStream,
      fileName: file.filename,
      folder: "/user-avatar",
    });

    await User.findByIdAndUpdate(
      userId,
      { avatar: uplaodResponse.url },
      { new: true },
    );

    fs.unlinkSync(file.path);

    return {
      url: uplaodResponse.url,
      fileId: uplaodResponse.fileId,
    };
  } catch (error) {
    try {
      if (file.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    } catch (error) {
      throw apiError.conflict("Error deleting temp file");
    }
    throw error;
  }
};

export {
  register,
  verify,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
  getMe,
  avatarUpload,
};
