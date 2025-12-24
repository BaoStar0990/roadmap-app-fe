
import { Dialog, DialogContent, IconButton, TextField, InputAdornment, Avatar, Skeleton } from "@mui/material"
import { Close as CloseIcon, PersonRemove, Search as SearchIcon } from "@mui/icons-material"
import { useEffect, useState } from "react"
import chibi from '../../../assets/images/chibi.jpg'
import { useApi } from "../../../context/providers/useApi"
import { feedService } from "../../../features/social-network/apis/feed.service"
import type { UserResponse } from "../../../types/dto/user.dto"
import { CheckIcon } from "lucide-react"
import { Link } from "react-router-dom"

interface FollowersModalProps {
  open: boolean
  type: string
  onClose: () => void
  setUserInfo: (key: string, action: string, total?: number) => void
  userInfoById?: UserResponse
}


export default function UserRelationshipCard({ open, type, onClose, setUserInfo, userInfoById }: FollowersModalProps) {
  const [followers, setFollowers] = useState<UserResponse[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const [activeTab, setActiveTab] = useState<'followers' | 'requests'>('followers');

  const [friendRequests, setFriendRequests] = useState<UserResponse[]>();

  //Get current user
  const context = useApi();
  const userInfo = context?.userInfo;

  // const handleRemove = (id: string) => {
  //   setFollowers(followers.filter((follower) => follower.id !== id))
  // }

  const filteredFollowers = followers.filter(
    (follower) =>
      follower.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      follower.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (follower.firstName + ' ' + follower.lastName).toLowerCase().includes(searchQuery.toLowerCase()) ||
      follower.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getUserRelationship = async () => {
    try {
      if (userInfo && userInfo?.uid == userInfoById?.uid && type) {
        let res;
        if (type == "Followers") {
          res = await feedService.getUserFollowers(userInfo.uid)
          setUserInfo('totalFollowers', 'INCREASE', res.data?.length)
        } else if (type == "Friends") {
          res = await feedService.getUserFriends(userInfo.uid)
          setUserInfo('totalFriends', 'INCREASE', res.data?.length)

          const friendRequests = await feedService.getUserFriendRequests()
          if (friendRequests.data) {
            setFriendRequests(friendRequests.data)
          }

        }
        if (res && res.data) {
          setFollowers(res.data)
        }
      }
      else if (userInfoById) {
        let res;
        if (type == "Followers") {
          res = await feedService.getUserFollowers(userInfoById.uid)
          setUserInfo('totalFollowers', 'INCREASE', res.data?.length)
        } else if (type == "Friends") {
          res = await feedService.getUserFriends(userInfoById.uid)
          setUserInfo('totalFriends', 'INCREASE', res.data?.length)

          setFriendRequests([])

        }
        if (res && res.data) {
          setFollowers(res.data)
        }
      }
      else {
        setFollowers([])
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getUserRelationship()
  }, [type])

  //Accept friend request
  const handleAccept = async (id: string) => {
    try {
      await feedService.acceptFriend(id)
      setUserInfo('totalFriends', 'INCREASE')
      getUserRelationship()
    } catch (error) {
      console.log(error)
    }
  }

  //Reject friend request
  const handleReject = async (id: string) => {
    try {
      await feedService.rejectFriend(id)
      getUserRelationship()
    } catch (error) {
      console.log(error)
    }
  }

  //Unfriend user
  const handleUnfriend = async (id: string) => {
    try {
      await feedService.unfriendUser(id)
      setUserInfo('totalFriends', 'DECREASE')
      getUserRelationship()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => {
        setActiveTab('followers')
        onClose()
      }}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: "var(--background-primary)",
          borderRadius: "16px",
          maxHeight: "600px",
          paddingBottom: "1rem"
        },
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
        <h2 className="ms-3 text-white text-base font-semibold">{type}</h2>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            color: "white",
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </div>

      {/* Tabs */}
      {type == 'Friends' &&
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('followers')}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative hover:cursor-pointer ${activeTab === 'followers'
              ? 'text-white'
              : 'text-gray-400 hover:text-gray-300'
              }`}
          >
            Friends
            {activeTab === 'followers' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
            )}
          </button>
          {
            userInfoById && userInfoById.uid == userInfo?.uid &&
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-3 text-sm font-medium transition-colors relative hover:cursor-pointer ${activeTab === 'requests'
                ? 'text-white'
                : 'text-gray-400 hover:text-gray-300'
                }`}
            >
              Requests
              {friendRequests && friendRequests.length > 0 && (
                <span className="ml-1 px-1.5 ml-3 py-0.5 text-xs bg-red-500 text-white rounded-full">
                  {friendRequests.length}
                </span>
              )}
              {activeTab === 'requests' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
              )}
            </button>
          }
        </div>
      }

      <DialogContent sx={{ p: 0 }}>
        {/* Search Bar */}
        <div className="px-4 py-3">
          <TextField
            fullWidth
            placeholder="Tìm kiếm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            variant="outlined"
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#8e8e8e", fontSize: 20 }} />
                </InputAdornment>
              ),
              sx: {
                bgcolor: "#1a1a1a",
                borderRadius: "8px",
                color: "white",
                "& fieldset": {
                  border: "none",
                },
                "&:hover": {
                  bgcolor: "#1a1a1a",
                },
                "& input::placeholder": {
                  color: "#8e8e8e",
                  opacity: 1,
                },
              },
            }}
          />
        </div>

        {/* Followers List */}
        <div className="max-h-[400px] overflow-y-auto">
          {
            activeTab == 'followers'
              ?
              !filteredFollowers
                ?
                <Skeleton className="mx-4" animation="wave" height={80} />
                :
                filteredFollowers.length <= 0
                  ? <></>
                  :
                  filteredFollowers.map((follower) => (
                    <div
                      key={follower.id}
                      className="flex items-center justify-between px-4 py-2 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <Link to={`/users/${follower.uid}`}>
                          <Avatar src={follower.avatar ?? chibi} alt={follower.username} sx={{ width: 44, height: 44 }} />
                        </Link>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-white text-sm font-medium">{`${follower.firstName} ${follower.lastName}`}</span>
                            {/* {follower.isFollowing && <span className="text-blue-500 text-xs font-medium">· Theo dõi</span>} */}
                          </div>
                          <span className="text-gray-400 text-sm truncate">{follower.email}</span>
                        </div>
                      </div>

                      {/* Unfriend Icon Button */}
                      {
                        type === 'Friends' && userInfo?.uid == userInfoById?.uid &&
                        <IconButton
                          onClick={() => handleUnfriend(follower.uid)}
                          size="small"
                          sx={{
                            color: 'rgba(255, 255, 255, 0.7)',
                            '&:hover': {
                              color: '#ef4444',
                              backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            },
                          }}
                        >
                          <PersonRemove fontSize="small" />
                        </IconButton>
                      }
                    </div>
                  ))
              :
              !friendRequests
                ?
                <Skeleton className="mx-4" animation="wave" height={80} />
                :
                friendRequests.length <= 0
                  ? <></>
                  :
                  friendRequests.map((follower) => (
                    <div
                      key={follower.id}
                      className="flex items-center justify-between px-4 py-2 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <Link to={`/users/${follower.uid}`}>
                          <Avatar src={follower.avatar ?? chibi} alt={follower.username} sx={{ width: 44, height: 44 }} />
                        </Link>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-white text-sm font-medium">{`${follower.firstName} ${follower.lastName}`}</span>
                            {/* {follower.isFollowing && <span className="text-blue-500 text-xs font-medium">· Theo dõi</span>} */}
                          </div>
                          <span className="text-gray-400 text-sm truncate">{follower.email}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <IconButton
                          onClick={() => handleAccept(follower.uid)}
                          sx={{
                            color: '#22c55e',
                            '&:hover': {
                              backgroundColor: 'rgba(34, 197, 94, 0.1)',
                            },
                          }}
                          aria-label="accept"
                        >
                          <CheckIcon />
                        </IconButton>

                        <IconButton
                          onClick={() => handleReject(follower.uid)}
                          sx={{
                            color: '#ef4444',
                            '&:hover': {
                              backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            },
                          }}
                          aria-label="reject"
                        >
                          <CloseIcon />
                        </IconButton>
                      </div>
                    </div>
                  ))
          }
        </div>
      </DialogContent>
    </Dialog>
  )
}
