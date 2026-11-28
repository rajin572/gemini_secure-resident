import * as z from "zod";

export const OTP_LENGTH = 6;

export const otpSchema = z.object({
  otp: z
    .string()
    .regex(
      new RegExp(`^\\d{${OTP_LENGTH}}$`),
      `Enter the ${OTP_LENGTH}-digit verification code`
    ),
});

export type OtpFormValues = z.infer<typeof otpSchema>;
