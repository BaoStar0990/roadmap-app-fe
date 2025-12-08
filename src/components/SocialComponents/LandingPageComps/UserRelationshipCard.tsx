
import { Dialog, DialogContent, IconButton, TextField, InputAdornment, Avatar } from "@mui/material"
import { Close as CloseIcon, Search as SearchIcon } from "@mui/icons-material"
import { useEffect, useState } from "react"
import chibi from '../../../assets/images/chibi.jpg'
import { useApi } from "../../../context/providers/useApi"
import { feedService } from "../../../features/social-network/apis/feed.service"
import type { UserResponse } from "../../../types/dto/user.dto"

interface FollowersModalProps {
  open: boolean
  type: string
  onClose: () => void
}

export default function UserRelationshipCard({ open, type, onClose }: FollowersModalProps) {
  const [followers, setFollowers] = useState<UserResponse[]>([])
  const [searchQuery, setSearchQuery] = useState("")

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

  useEffect(() => {
    (async () => {
      try {
        if (userInfo?.id && type) {
          const res = type == "Followers" ? await feedService.getUserFollowers(userInfo.uid) : await feedService.getUserFriends(userInfo.uid)
          if(res.data)
            setFollowers(res.data)
        }
        else{
          setFollowers([])
        }
      } catch (error) {
        console.log(error)
      }
    })()
  }, [type])

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
        <h2 className="text-white text-base font-semibold">{type}</h2>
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
          {filteredFollowers.map((follower) => (
            <div
              key={follower.id}
              className="flex items-center justify-between px-4 py-2 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <Avatar src={chibi} alt={follower.username} sx={{ width: 44, height: 44 }} />
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-medium">{`${follower.firstName} ${follower.lastName}`}</span>
                    {/* {follower.isFollowing && <span className="text-blue-500 text-xs font-medium">· Theo dõi</span>} */}
                  </div>
                  <span className="text-gray-400 text-sm truncate">{follower.email}</span>
                </div>
              </div>
              {/* <button
                onClick={() => handleRemove(follower.id)}
                className="text-white text-sm font-medium hover:text-gray-300 transition-colors px-3"
              >
                Xóa
              </button> */}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
