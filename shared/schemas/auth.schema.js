import { z } from 'zod';
var passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long")
    .refine(function (val) { return /[a-z]/.test(val); }, {
    message: "Password must contain at least one lowercase letter",
})
    .refine(function (val) { return /[A-Z]/.test(val); }, {
    message: "Password must contain at least one uppercase letter",
})
    .refine(function (val) { return /[0-9]/.test(val); }, {
    message: "Password must contain at least one number",
})
    .refine(function (val) { return /[!@#$%^&*(),.?":{}|<>]/.test(val); }, {
    message: "Password must contain at least one special character",
})
    .refine(function (val) { return !/\s/.test(val); }, {
    message: "Password must not contain spaces",
});
export var BirthdaySchema = z.object({
    year: z.number().int().min(1900).max(new Date().getFullYear()),
    month: z.number().int().min(1).max(12),
    day: z.number().int().min(1).max(31),
});
// Signup Payload Schema
export var SignupPayloadSchema = z.object({
    email: z.string().min(10).max(200).email("A valid email is required"),
    password: passwordSchema,
    name: z.string().min(2, "Name is too short").max(100),
    username: z.string()
        .min(3, "Username must be 3+ chars")
        .max(30)
        .regex(/^[a-zA-Z0-9_]+$/, "Only alphanumeric and underscores allowed"),
    birthday: BirthdaySchema,
});
// Sign In Payload
export var SigninPayloadSchema = z.object({
    email: z.string().email("A valid email is required"),
    password: passwordSchema
});
