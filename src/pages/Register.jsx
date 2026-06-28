import React, {
  useState,
} from "react";
import "../css/Register.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BASE_URL from "../config/api";

function Register() {
  const navigate =
    useNavigate();

  const [otpSent, setOtpSent] =
    useState(false);

  const [
    generatedOtp,
    setGeneratedOtp,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      fullName: "",
      mobile: "",
      email: "",
      password: "",
      otp: "",
    });

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Send OTP
  const sendOtp = () => {
    if (
      !formData.fullName.trim() ||
      !formData.mobile.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      toast.error(
        "Please fill all fields"
      );
      return;
    }

    if (
      !/^\d{10}$/.test(
        formData.mobile
      )
    ) {
      toast.error(
        "Mobile number must be 10 digits"
      );
      return;
    }

    if (
      formData.password.length < 6
    ) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    const otp = Math.floor(
      1000 +
        Math.random() * 9000
    );

    setGeneratedOtp(
      String(otp)
    );

    setOtpSent(true);

    toast.success(
      `Your OTP is: ${otp}`
    );
  };

  // Verify OTP + Register
  const verifyOtp =
    async () => {
      if (
        formData.otp !==
        generatedOtp
      ) {
        toast.error(
          "Invalid OTP"
        );
        return;
      }

      try {
        setLoading(true);

        const response =
          await axios.post(
            `${BASE_URL}/api/user/register`,
            {
              fullName:
                formData.fullName,
              mobile:
                formData.mobile,
              email:
                formData.email,
              password:
                formData.password,
            }
          );

        if (
          response.data.success
        ) {
          toast.success(
            response.data.message
          );

          navigate("/login");
        }
      } catch (error) {
        console.log(error);

        toast.error(
          error.response?.data
            ?.message ||
            "Registration Failed"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <section className="register-page">
      <div className="register-box">
        <h2>
          Create Account
        </h2>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={
            formData.fullName
          }
          onChange={
            handleChange
          }
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={
            formData.mobile
          }
          onChange={
            handleChange
          }
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={
            formData.email
          }
          onChange={
            handleChange
          }
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={
            formData.password
          }
          onChange={
            handleChange
          }
        />

        {!otpSent ? (
          <button
            onClick={
              sendOtp
            }
          >
            Send OTP
          </button>
        ) : (
          <>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={
                formData.otp
              }
              onChange={
                handleChange
              }
            />

            <button
              onClick={
                verifyOtp
              }
              disabled={
                loading
              }
            >
              {loading
                ? "Registering..."
                : "Verify OTP"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default Register;