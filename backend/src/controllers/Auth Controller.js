
import User from "../moduls/User.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/AipError.js";
import { ApiResponse } from "../utils/AipResponse.js";


const generateAccessTokenAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error(
      "Something went wrong while generating Refresh token and Access Token"
    );
  }
};

// Register User
const registerUser = asyncHandler(async (req, res) => {
    const { patient, email, phone, village, district, role } = req.body

    if (!patient) throw new ApiError(401, "patient is required");
    if (!email) throw new ApiError(401, "Email ID is required");
    if (!phone) throw new ApiError(401, "Phone number is required");
    if (!village) throw new ApiError(401, "Village is required");
    if (!district) throw new ApiError(401, "District is required");
    if (!role) throw new ApiError(401, "Role is required");

    const existedUser = await User.findOne( { phone } );
    if (existedUser) {
        throw new ApiError(500, "User already exists with this email or phone");
    }

    await User.create({
        patient,
        email,
        phone,
        village,
        district,
        role,
    });

    res.status(201).json(
        new ApiResponse(201, {}, "User registered successfully")
    );
});

// Login User (send OTP)
const loginUser = asyncHandler(async (req, res) => {
  const { phone, email } = req.body;

  if (!(phone || email))
    throw new ApiError(400, "Phone number or Email ID is required");

  const user = await User.findOne({
    $or: [{ phone }, { email}],
  });

  if (!user)
    throw new ApiError(404, "User does not exist. Please register first.");

  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 min expiry
  await user.save();

  // TODO: integrate with SMS/email provider
  console.log(`OTP for ${user.phone || user.email} is: ${otp}`);

  res.status(200).json(
    new ApiResponse(
      200,
      {},
      "OTP sent successfully. Please verify OTP to login."
    )
  );
});

// Verify OTP and log in
const verifyOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) throw new ApiError(400, "Phone and OTP are required");

  const user = await User.findOne({ phone });
  if (!user || user.otp !== otp || Date.now() > user.otpExpires)
    throw new ApiError(400, "Invalid or expired OTP");

  // Clear OTP
  user.otp = null;
  user.otpExpires = null;
  await user.save();

  // Generate tokens
  const { accessToken, refreshToken } =
    await generateAccessTokenAndRefreshToken(user._id);
  res.json({ message: "OTP sent", otp });
  res.status(200).json(
    new ApiResponse(
      200,
      { accessToken, refreshToken, user },
      "OTP verified, login successful"
    )
  );
});

export { registerUser, loginUser, verifyOtp };
