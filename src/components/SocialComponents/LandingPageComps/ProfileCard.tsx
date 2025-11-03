"use client"

import { Paper, Box, Typography, Divider } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import type { UserResponse } from "../../../types/dto/user.dto"
import { useEffect, useState } from "react"
import { userService } from "../../../features/auth/services/user.service"

export default function ProfileCard() {

  const [userInfo, setUserInfo] = useState<UserResponse | null>(null);

  useEffect(() => {

    (async () => {
      try {
        const userInfo = await userService.getProfile();
        setUserInfo(userInfo.result!);
      } catch (error) {
        console.error("Failed to load posts", error);
      }
    })()

  }, [])

  return (
    <Paper
      elevation={3}
      className="w-full max-w-sm mx-auto p-8"
      sx={{
        backgroundColor: "var(--background-primary)",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        borderRadius: "1rem",
      }}
    >
      {/* Profile Image with Blue Glow Border */}
      <Link to="/">
        <Box
          className="relative w-32 h-32 rounded-full"
          sx={{
            border: "4px solid var(--border-color)",
            boxShadow: "0 0 30px rgba(75, 147, 255, 0.6)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={chibi}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </Box>
      </Link>

      {/* Name */}
      <Link to="/">
        <Typography
          variant="h3"
          className="text-center font-bold text-white"
          sx={{
            fontSize: { xs: "16px", sm: "20px" },
            fontWeight: 700,
            letterSpacing: "-0.5px",
          }}
        >
          {`${userInfo?.firstName} ${userInfo?.lastName}` || "N/A"}
        </Typography>
      </Link>


      {/* Email */}
      <Link to={`mailto:${userInfo?.email}`}>
        <Typography
          variant="body2"
          className="text-center text-gray-400"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
          }}
        >
          {`${userInfo?.email}` || "N/A"}
        </Typography>
      </Link>


      {/* Divider */}
      <Divider
        sx={{
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          margin: "0",
        }}
      />

      {/* Stats Container */}
      <Box
        className="w-full flex justify-around"
        sx={{
          display: "flex",
          justifyContent: "space-around",
          gap: 4,
        }}
      >
        {/* Friends Stat */}
        <Link to="/social/friends">
          <Box className="flex flex-col items-center">
            <Typography
              className="text-white font-bold"
              sx={{
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              999
            </Typography>
            <Typography
              className="text-gray-400"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
              }}
            >
              Friends
            </Typography>
          </Box>
        </Link>

        {/* Followers Stat */}
        <Link to="/social/followers">
          <Box className="flex flex-col items-center">
            <Typography
              className="text-white font-bold"
              sx={{
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              999
            </Typography>
            <Typography
              className="text-gray-400"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
              }}
            >
              Followers
            </Typography>
          </Box>
        </Link>
      </Box>
    </Paper>
  )
}
