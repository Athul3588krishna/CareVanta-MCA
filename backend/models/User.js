import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[1-9]\d{6,14}$/;

/**
 * All supported account roles in CAREVANTA.
 * Note: ADMIN accounts must only be created via a secure seed process,
 * never through public registration endpoints.
 */
export const USER_ROLES = Object.freeze({
  ADMIN: "ADMIN",
  GUARDIAN: "GUARDIAN",
  ELDERLY: "ELDERLY",
  CARETAKER: "CARETAKER",
});

/**
 * Roles allowed during public self-registration.
 * Registration controllers must validate incoming roles against this list.
 */
export const PUBLIC_REGISTRATION_ROLES = Object.freeze([
  USER_ROLES.GUARDIAN,
  USER_ROLES.ELDERLY,
  USER_ROLES.CARETAKER,
]);

const normalizePhone = (value) => {
  if (typeof value !== "string") return value;
  return value.replace(/[\s\-()]/g, "");
};

const isValidProfileImageUrl = (value) => {
  if (value === null || value === undefined || value === "") return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const removeSensitiveFields = (_doc, ret) => {
  delete ret.password;
  delete ret.__v;
  return ret;
};

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required."],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters long."],
      maxlength: [100, "Full name cannot exceed 100 characters."],
    },
    email: {
      type: String,
      required: [true, "Email address is required."],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "Email address cannot exceed 254 characters."],
      match: [EMAIL_REGEX, "Please provide a valid email address."],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required."],
      unique: true,
      trim: true,
      set: normalizePhone,
      match: [
        PHONE_REGEX,
        "Please provide a valid phone number (7 to 15 digits, optional leading +).",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: [8, "Password must be at least 8 characters long."],
      validate: {
        validator: function (value) {
          if (!this.isModified("password")) return true;
          return Buffer.byteLength(value, "utf8") <= 72;
        },
        message: "Password cannot exceed 72 bytes.",
      },
      select: false,
    },
    role: {
      type: String,
      enum: {
        values: Object.values(USER_ROLES),
        message: "{VALUE} is not a valid user role.",
      },
      required: [true, "User role is required."],
      uppercase: true,
      trim: true,
    },
    profileImage: {
      type: String,
      default: null,
      trim: true,
      validate: {
        validator: isValidProfileImageUrl,
        message: "Profile image must be a valid HTTP or HTTPS URL.",
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { transform: removeSensitiveFields },
    toObject: { transform: removeSensitiveFields },
  }
);

// Compound and query indexes (unique indexes on email and phone are already defined above)
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ role: 1, isVerified: 1 });
userSchema.index({ createdAt: -1 });

// Hash password before saving whenever it is created or modified (Mongoose 9 async hook style)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * Compare a plaintext password candidate against the user's stored hash.
 * Requires the document to be queried with `.select("+password")`.
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
  if (typeof candidatePassword !== "string" || candidatePassword.length === 0) {
    return false;
  }

  if (!this.password) {
    throw new Error(
      "Password hash is not loaded on this user document. Query with '.select(\"+password\")'."
    );
  }

  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
