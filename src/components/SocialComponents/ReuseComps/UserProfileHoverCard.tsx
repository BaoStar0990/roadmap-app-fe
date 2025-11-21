
import { Avatar, Button, Card, CardContent } from '@mui/material'
import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import type { UserResponse } from '../../../types/dto/user.dto'

interface UserHoverCardProps {
  user: UserResponse | undefined | null
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export function UserProfileHoverCard({ user, onMouseEnter, onMouseLeave }: UserHoverCardProps) {
  const [friendAdded, setFriendAdded] = useState(false)

  const handleAddFriend = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    console.log(`Adding ${user?.firstName} ${user?.lastName} as friend`)
    setFriendAdded(true)
    // Add your friend request logic here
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
            <Button
              onClick={handleAddFriend}
              disabled={friendAdded}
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
              {friendAdded ? "Friend Request Sent" : "Add Friend"}
            </Button>


          </div>
        </CardContent>
      </Card>
    </div>
  )
}
