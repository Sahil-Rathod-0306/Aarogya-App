
import mongoose, { Schema } from "mongoose"
import jwt from "jsonwebtoken"

const userSchema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        phone: {
            type: String,
            unique: true,
            required: true
        },
        patient: { type: String },

        village: { type: String },
        district: { type: String },

        role: {
            type: String,
            enum: ["patient", "asha_worker", "admin"],
            default: "patient"
        },

        refreshToken: {
            type: String
        },
        otp: { type: String },
        otpExpires: { type: Date },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now }
    }
)

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            phone: this.phone,
            email: this.email,
            patient: this.patient,
            village: this.village,
            district: this.district,
            role: this.role,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY, 
        }
    );
};

userSchema.methods.generaRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};

export default mongoose.model("User", userSchema);