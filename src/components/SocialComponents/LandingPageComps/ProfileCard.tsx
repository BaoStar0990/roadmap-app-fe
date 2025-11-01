"use client"

import { Paper, Box, Typography, Divider } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"

export default function ProfileCard() {
  return (
    <Paper
      elevation={3}
      className="w-full max-w-sm mx-auto p-8"
      sx={{
        backgroundColor: "#1a1f2e",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        borderRadius: "1rem",
      }}
    >
      {/* Profile Image with Blue Glow Border */}
      <Box
        className="relative w-32 h-32 rounded-full"
        sx={{
          border: "4px solid #0066ff",
          boxShadow: "0 0 30px rgba(0, 102, 255, 0.6)",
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

      {/* Name */}
      <Typography
        variant="h3"
        className="text-center font-bold text-white"
        sx={{
          fontSize: { xs: "16px", sm: "20px" },
          fontWeight: 700,
          letterSpacing: "-0.5px",
        }}
      >
        Lamine Yamal
      </Typography>

      {/* Email */}
      <Typography
        variant="body2"
        className="text-center text-gray-400"
        sx={{
          fontSize: "14px",
          fontWeight: 400,
        }}
      >
        lamineyamal@gmail.com
      </Typography>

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

        {/* Followers Stat */}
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
      </Box>
    </Paper>
  )
}
