import * as authService from "./auth.service.js";
import apiResponse from "../../common/utils/api-response.js";
import apiError from "../../common/utils/api-errors.js";

const register = async (req, res) => {
  const user = await authService.register(req.body);
  apiResponse.created(res, "Registration success", user);
};

const verify = async (req, res) => {
  await authService.verify({ token: req.params.token });
  apiResponse.ok(res, "Email verified successfully");
};

const login = async (req, res) => {
  const { user, accessToken, refershToken } = await authService.login(req.body);

  res.cookie("refreshToken", refershToken, {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  apiResponse.ok(res, "Login successful", { user, accessToken });
};

const refresh = async (req, res) => {
  const token = req.cookies?.refreshToken;

  const accessToken = await authService.refresh(token);

  apiResponse.ok(res, "Token refreshed", { accessToken });
};

const logout = async (req, res) => {
  await authService.logout(req.user.id);

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
  });
  apiResponse.ok(res, "Logout success");
};

const forgotPassword = async (req, res) => {
  await authService.forgotPassword(req.body.email);
  apiResponse.ok(res, "If the email exists, a reset link has been sent");
};

const resetPassword = async (req, res) => {
  await authService.resetPassword({
    token: req.params.token,
    password: req.body.password,
  });

  apiResponse.ok(res, "Password reset successful");
};

const getMe = async (req, res) => {
  const user = await authService.getMe(req.user.id);

  apiResponse.ok(res, "User fetched successfully", user);
};

const uploadAvatar = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      throw apiError.badRequest(
        "No file uploaded, please upload a file name 'avatar'",
      );
    }

    const result = await authService.avatarUpload(req.user.id, file);

    apiResponse.ok(res, "Avatar upload successful", result);
  } catch (error) {
    console.error("Upload error: ", error);
    throw apiError.internal(error.message || "Failed to uplaod avatar");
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
  uploadAvatar,
};
