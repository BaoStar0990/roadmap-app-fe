
import { Avatar, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'
import { UserPlus, Check } from 'lucide-react'
import type { UserResponse } from '../../../types/dto/user.dto'
import { feedService } from '../../../features/social-network/apis/feed.service'
import { useApi } from '../../../context/providers/useApi'
import { useState } from 'react'
import type { FeedResponse } from '../../../types/dto/feed.dto'

interface UserHoverCardProps {
  user: UserResponse | undefined | null
  feed?: FeedResponse
  onMouseEnter: () => void
  onMouseLeave: () => void
  handleFriendRequest: (feedId: string, status: boolean) => void
  updateFriendStatus: (feedId: string, status: boolean) => void
}

export function UserProfileHoverCard({ user, feed, onMouseEnter, onMouseLeave, handleFriendRequest, updateFriendStatus }: UserHoverCardProps) {

  //Get current user
  const current = useApi();
  const userInfo = current?.userInfo;

  //Check whether user is friend
  const [isFriend, SetIsFriend] = useState<boolean | undefined>(user?.isFriend) 

  //Unfriend dialog open status
  const [isFriendDialogOpen, setIsFriendDialogOpen] = useState<boolean>(false)

  const handleAddFriend = async (e: { stopPropagation: () => void }) => {
    e.stopPropagation()

    try {
      if (user?.id) {
        await feedService.requestFriend(user?.uid)

        if (!user?.friendRequest && feed?.id) {
          console.log(`Adding ${user?.firstName} ${user?.lastName} as friend`)
          handleFriendRequest(user.uid, true)
        }
      }
    } catch (error) {
      console.log("Error request fiend: ", error)
    }
    // Add your friend request logic here
  }

  //Unfriend logic
  const handleUnfriendConfirm = async () => {
    try {
      if (user?.uid) {
        await feedService.unfriendUser(user?.uid)
        console.log("Unfriended")
        setIsFriendDialogOpen(false)
        SetIsFriend(prev => !prev)
        updateFriendStatus(user.uid, false)
      }
    } catch (error) {
      console.log("Error unfriend user: ", error)
    }
  }

  return (
    <div
      className="absolute left-[3rem] top-full z-50 ml-2"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Card className="w-64 shadow-lg border border-border animate-in fade-in-0 zoom-in-95 duration-200">
        <CardContent className="p-4 bg-linear-to-b from-(--linear-one) via(--linear-two) to-(--linear-third)">
          <div className="flex flex-col gap-4">
            {/* User Info Section */}
            <div className="flex items-center gap-3">
              <Avatar
                src={user?.avatar ?? ''}
                alt={user?.firstName}
                sx={{ width: 48, height: 48 }}
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate text-white">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-sm text-muted-foreground truncate text-white">
                  {user?.email}
                </p>
              </div>
            </div>

            {/* Add Friend Button */}
            {
              isFriend ?

                <Button
                  onClick={() => setIsFriendDialogOpen(true)}
                  size="small"
                  variant="contained"
                  className="w-full"
                  sx={{
                    color: "white",
                    "&.Mui-disabled": {
                      color: "white",
                      border: "1px solid white",
                      opacity: 0.6,
                    },
                  }}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Friend
                </Button>

                : user?.uid !== userInfo?.uid &&
                <Button
                  onClick={handleAddFriend}
                  disabled={user?.friendRequest}
                  size="small"
                  variant="contained"
                  className="w-full"
                  sx={{
                    color: "white",
                    "&.Mui-disabled": {
                      color: "white",
                      border: "1px solid white",
                      opacity: 0.6,
                    },
                  }}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  {user?.friendRequest ? "Friend Request Sent" : "Add Friend"}
                </Button>
            }


          </div>
        </CardContent>
      </Card>

      {/* Unfriend confirmation dialog */}
      <Dialog
        open={isFriendDialogOpen}
        onClose={() => setIsFriendDialogOpen(false)}
        PaperProps={{
          sx: {
            backgroundColor: 'var(--background-primary)',
            color: 'white',
            borderRadius: 3,
            boxShadow: 24,
            paddingBottom: '0.5rem'
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 600 }}>Unfriend User</DialogTitle>

        <DialogContent>
          <p style={{ margin: 0 }}>
            Are you sure you want to unfriend this user? You can always send them a friend request again later.
          </p>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setIsFriendDialogOpen(false)} sx={{ color: 'white' }}>
            Cancel
          </Button>
          <Button
            color="error"
            onClick={() => handleUnfriendConfirm()}
            variant="contained"
          >
            Unfriend
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}
