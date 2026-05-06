import Joi from "joi";
import baseDto from "../../../common/dto/baseDto.js";

class LoginDto extends baseDto {
  static schema = Joi.object({
    email: Joi.string().email().lowercase().required(),
    password: Joi.string()
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      )
      .min(8)
      .messages({
        "string.pattern.base":
          "Password must include uppercase, lowercase, number, and special character",
        "string.min": "Password must be at least 8 characters long",
      }),
  });
}

export default LoginDto;
