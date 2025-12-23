"use client";

import { Paper, Box, Typography, Divider, Button } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react";
import UserRelationshipCard from "./UserRelationshipCard";
// import { feedService } from "../../../features/social-network/apis/feed.service";

import '../ReuseComps/custom/texts/UnderlineHoverText.css'
import type { UserResponse } from "../../../types/dto/user.dto";
import { useApi } from "../../../context/providers/useApi";

import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import { feedService } from "../../../features/social-network/apis/feed.service";

interface OpenCard {
  type: string,
  isCardOpen: boolean
}

interface ProfileCardProps {
  userInfo?: UserResponse;
  handleFollowArg?: (userId: string, status: boolean) => void;
}


export default function ProfileCard({ userInfo, handleFollowArg }: ProfileCardProps) {

  //Get current user
  const currentUser = useApi()?.userInfo

  /**Check follower card opened */
  const [cardOpen, setCardOpen] = useState<OpenCard>({
    type: "",
    isCardOpen: false
  })

  //State of user info
  const [userInfoState, setUserInfo] = useState<UserResponse | undefined>(userInfo)

  //State for friend/follow actions
  const [isFriend, setIsFriend] = useState(false)
  const [isFollowed, setIsFollowed] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setUserInfo(userInfo)
    if (userInfo && currentUser) {
      setIsFriend(userInfo.isFriend || false)
      setIsFollowed(userInfo.isFollowed || false)
      setLoading(false)
    }
  }, [userInfo, currentUser])

  //Handle add friend
  const handleAddFriend = async () => {
    try {
      setLoading(true)
      if (userInfo?.uid) {
        if (isFriend) {
          await feedService.unfriendUser(userInfo?.uid)
          setIsFriend(false)
        } else {
          await feedService.requestFriend(userInfo?.uid)
          setIsFriend(true)
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  //Handle follow
  const handleFollow = async () => {
    try {
      setLoading(true)
      if (userInfo?.uid) {
        if (isFollowed) {
          await feedService.unfollowUser(userInfo?.uid, { requestType: 'FOLLOW' })
          setIsFollowed(false)
          if (handleFollowArg) {
            handleFollowArg(userInfo.uid, false)
          }
        } else {
          await feedService.followUser(userInfo?.uid, { requestType: 'FOLLOW' })
          setIsFollowed(true)
          if (handleFollowArg) {
            handleFollowArg(userInfo.uid, true)
          }
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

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
                className="text-center font-bold text-white glow-text"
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

            {/* Action Buttons - Show only if not viewing own profile */}
            {currentUser && currentUser.uid != userInfo?.uid && (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  gap: 2,
                  marginTop: 2,
                }}
              >
                <Button
                  fullWidth
                  variant={isFriend ? "outlined" : "contained"}
                  onClick={handleAddFriend}
                  disabled={loading || userInfo.friendRequest}
                  startIcon={isFriend ? <PersonRemoveIcon /> : <PersonAddIcon />}
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    color: isFriend ? "#4b93ff" : "white",
                    borderColor: isFriend ? "#4b93ff" : "transparent",
                    borderWidth: "2px",
                    backgroundColor: isFriend ? "transparent" : "var(--primary-color, #4b93ff)",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "14px",
                    padding: "10px 20px",
                    borderRadius: "12px",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: isFriend
                      ? "none"
                      : "0 4px 12px rgba(75, 147, 255, 0.3)",
                    "&:hover": {
                      backgroundColor: isFriend
                        ? "rgba(107, 114, 128, 0.15)"
                        : "var(--primary-color-hover, #3a7ae6)",
                      borderColor: isFriend ? "#4b93ff" : "transparent",
                      transform: "translateY(-2px)",
                      boxShadow: isFriend
                        ? "0 4px 12px rgba(107, 114, 128, 0.2)"
                        : "0 6px 20px rgba(75, 147, 255, 0.4)",
                    },
                    "&:active": {
                      transform: "translateY(0)",
                    },
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
                      transition: "left 0.5s",
                    },
                    "&:hover::before": {
                      left: "100%",
                    },
                    "&.Mui-disabled": {
                      backgroundColor: isFriend ? "transparent" : "rgba(75, 147, 255, 0.3)",
                      color: isFriend ? "rgba(75, 147, 255, 0.5)" : "rgba(255, 255, 255, 0.5)",
                      borderColor: isFriend ? "rgba(75, 147, 255, 0.3)" : "transparent",
                      cursor: "not-allowed",
                      opacity: 0.6,
                      boxShadow: "none",
                    },
                  }}
                >
                  {userInfo.friendRequest ? "Requested" : isFriend ? "Unfriend" : "Add Friend"}
                </Button>

                <Button
                  fullWidth
                  variant={isFollowed ? "outlined" : "contained"}
                  onClick={handleFollow}
                  disabled={loading}
                  startIcon={isFollowed ? <PersonRemoveIcon /> : <PersonAddAltIcon />}
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    color: isFollowed ? "#4b93ff" : "white",
                    borderColor: isFollowed ? "#4b93ff" : "transparent",
                    borderWidth: "2px",
                    backgroundColor: isFollowed ? "transparent" : "var(--primary-color, #4b93ff)",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "14px",
                    padding: "10px 20px",
                    borderRadius: "12px",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: isFollowed
                      ? "none"
                      : "0 4px 12px rgba(75, 147, 255, 0.3)",
                    "&:hover": {
                      backgroundColor: isFollowed
                        ? "rgba(107, 114, 128, 0.15)"
                        : "var(--primary-color-hover, #3a7ae6)",
                      borderColor: isFollowed ? "#9ca3af" : "transparent",
                      transform: "translateY(-2px)",
                      boxShadow: isFollowed
                        ? "0 4px 12px rgba(107, 114, 128, 0.2)"
                        : "0 6px 20px rgba(75, 147, 255, 0.4)",
                    },
                    "&:active": {
                      transform: "translateY(0)",
                    },
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
                      transition: "left 0.5s",
                    },
                    "&:hover::before": {
                      left: "100%",
                    },
                  }}
                >
                  {isFollowed ? "Unfollow" : "Follow"}
                </Button>
              </Box>
            )}

            <UserRelationshipCard open={cardOpen.isCardOpen} type={cardOpen.type} onClose={() => setCardOpen({
              type: "",
              isCardOpen: false
            })}
              setUserInfo={(key: string, action: string, total?: number) => {
                if (userInfoState) {
                  if (action === 'INCREASE') {
                    setUserInfo({ ...userInfoState, [key]: total ?? ++userInfo.totalFriends })
                  }
                  else {
                    setUserInfo({ ...userInfoState, [key]: total ?? --userInfo.totalFriends })
                  }
                }
              }}
              userInfoById={userInfoState}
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
