import Joi from "joi";
import baseDto from "../../../common/dto/baseDto.js";

class RegisterDto extends baseDto {
  static schema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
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
    role: Joi.string().valid("customer", "seller").default("customer"),
  });
}

export default RegisterDto;
