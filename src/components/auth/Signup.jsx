
import React, { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";

import {
  EmailOutlined,
  LockOutlined,
  PhoneOutlined,
  Visibility,
  VisibilityOff,
  ShoppingBagOutlined,
} from "@mui/icons-material";

import Person2Icon from '@mui/icons-material/Person2';

import { Link, useNavigate } from "react-router-dom";
import './auth.css'
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../redux/feature/GetSlice";
import { showToast } from "../toastmessage/ToastMessage";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const dispatch = useDispatch()
  const adminData = useSelector((state) => state)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
    role: "admin",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(signupUser(formData));
      if (result.payload.status === 201) {
        showToast(result);
        navigate("/");
      }

    } catch (error) {
      showToast(error);
    }


  };

  return (
    <Box className="auth-page">
      <Box className="auth-wrapper">

        {/* Left Image Section */}
        <Box className="auth-image-section">
          <img
            src="/assest/images/Login-Paper-bag.jpg"
            alt="Yuvi Paper Bag Banner"
            className="auth-banner-image"
          />


        </Box>

        {/* Right Signup Section */}
        <Box className="auth-form-section">
          <Box className="auth-form-container signup-container">

            <Box className="auth-mobile-logo">
              <ShoppingBagOutlined />
              <Typography variant="h6">
                YUVI PAPER BAG
              </Typography>
            </Box>

            <Box className="auth-heading">
              <Typography variant="h4">
                Create Account
              </Typography>

              <Typography>
                Enter your details to create your account.
              </Typography>
            </Box>

            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              className="auth-form"
            >

              {/* Name */}
              <Box className="auth-field">
                <Typography className="auth-label">
                  Full Name
                </Typography>

                <TextField
                  fullWidth
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person2Icon sx={{ color: "#777", fontSize: 22 }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              {/* Email */}
              <Box className="auth-field">
                <Typography className="auth-label">
                  Email Address
                </Typography>

                <TextField
                  fullWidth
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlined />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              {/* Phone */}
              <Box className="auth-field">
                <Typography className="auth-label">
                  Mobile Number
                </Typography>

                <TextField
                  fullWidth
                  name="number"
                  type="tel"
                  placeholder="Enter 10 digit mobile number"
                  value={formData.number}
                  onChange={handleChange}
                  inputProps={{
                    maxLength: 10,
                  }}
                  slotProps={{
                    htmlInput: {
                      maxLength: 10,
                      inputMode: "numeric",
                    },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneOutlined />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              {/* Password */}
              <Box className="auth-field">
                <Typography className="auth-label">
                  Password
                </Typography>

                <TextField
                  fullWidth
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlined />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              {/* Confirm Password */}
              <Box className="auth-field">
                <Typography className="auth-label">
                  Confirm Password
                </Typography>

                <TextField
                  fullWidth
                  name="confirmPassword"
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlined />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            edge="end"
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="auth-submit"
              >
                Create Account
              </Button>

            </Box>

            <Typography className="auth-switch">
              Already have an account?
              <Link to="/" className="auth-link">
                Login
              </Link>
            </Typography>

          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default Signup;
