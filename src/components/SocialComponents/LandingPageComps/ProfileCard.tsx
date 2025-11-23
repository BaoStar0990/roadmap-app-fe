"use client";

import { Paper, Box, Typography, Divider } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import { useApi } from "../../../context/providers/useApi";
import { useState } from "react";
import UserRelationshipCard from "./UserRelationshipCard";

interface OpenCard {
  type: string,
  isCardOpen: boolean
}

export default function ProfileCard() {

  //Get current user
  const context = useApi();
  const userInfo = context?.userInfo;

  /**Check follower card opened */
  const [cardOpen, setCardOpen] = useState<OpenCard>({
    type: "",
    isCardOpen: false
  })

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
      <Link to="/account/profile">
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
            src={userInfo?.avatar !== undefined && userInfo.avatar!.length > 0 ? userInfo.avatar! : chibi}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </Box>
      </Link>

      {/* Name */}
      <Link to="/account/profile">
        <Typography
          variant="h3"
          className="text-center font-bold text-white"
          sx={{
            fontSize: { xs: "16px", sm: "20px" },
            fontWeight: 700,
            letterSpacing: "-0.5px",
          }}
        >
          {`${userInfo?.firstName} ${userInfo?.lastName}`}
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
        <Box className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
          onClick={() => setCardOpen({ type: "Friends", isCardOpen: true })}
        >
          <Typography
            className="text-white font-bold"
            sx={{
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {userInfo?.totalFriends || 0}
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
        <Box className="flex flex-col items-center cursor-pointer hover:opacity-80 transition"
          onClick={() => setCardOpen({ type: "Followers", isCardOpen: true })}
        >
          <Typography
            className="text-white font-bold"
            sx={{
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {userInfo?.totalFollowers || 0}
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

      <UserRelationshipCard open={cardOpen.isCardOpen} type={cardOpen.type} onClose={() => setCardOpen({
        type: "",
        isCardOpen: false
      })} />
    </Paper>
  );
}
