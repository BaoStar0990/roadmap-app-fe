"use client";

import { Paper, Box, Typography, Divider } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import { useApi } from "../../../context/providers/useApi";
import { useEffect, useState } from "react";
import UserRelationshipCard from "./UserRelationshipCard";

import '../ReuseComps/custom/texts/UnderlineHoverText.css'
import type { UserResponse } from "../../../types/dto/user.dto";
import { setUser } from "../../../store/slices/auth/userSlice";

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

  //State of user info
  const [userInfoState, setUserInfo] = useState<UserResponse | undefined>(userInfo)

  useEffect(() => {
    setUserInfo(userInfo)
  }, [userInfo])

  return (
    <>
      {
        userInfo
          ?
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
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 0 50px rgba(75, 147, 255, 1), 0 0 80px rgba(75, 147, 255, 0.8)",
                    transform: "scale(1.05)",
                  },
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
                className="text-center font-bold text-white hover-underline"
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
                  {userInfoState?.totalFriends || 0}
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
                  {userInfoState?.totalFollowers || 0}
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
            })}
              setUserInfo={(key: string, action: string) => {
                if (action === 'INCREASE') {
                  setUserInfo({ ...userInfo, [key]: ++userInfo.totalFriends})
                }
                else {
                  setUserInfo({ ...userInfo, [key]: --userInfo.totalFriends})
                }
              }}
            />
          </Paper>
          :
          <div className="bg-gray-900 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-gray-800 rounded-3xl p-8 shadow-2xl">
              {/* Avatar Skeleton */}
              <div className="flex justify-center mb-4">
                <div className="w-30 h-30 rounded-full bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse bg-[length:200%_100%]"></div>
              </div>

              {/* Name Skeleton */}
              <div className="flex justify-center mb-2">
                <div className="w-32 h-8 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse"></div>
              </div>

              {/* Email Skeleton */}
              <div className="flex justify-center mb-6">
                <div className="w-48 h-5 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse"></div>
              </div>

              {/* Stats Skeleton */}
              <div className="flex justify-around mb-8">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse mx-auto mb-2"></div>
                  <div className="w-16 h-5 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse mx-auto"></div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse mx-auto mb-2"></div>
                  <div className="w-20 h-5 rounded-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse mx-auto"></div>
                </div>
              </div>

            </div>
          </div>
      }
    </>
  )
}
