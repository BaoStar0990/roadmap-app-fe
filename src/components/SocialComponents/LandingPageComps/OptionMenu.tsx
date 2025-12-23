"use client"

import { useState } from "react"
import { Box, Button } from "@mui/material"
import { Bookmark, Add, People, Notifications } from "@mui/icons-material"
import CreateFeedModal from "../CreateFeedComps/CreateFeedModal"
import UserRelationshipCard from "./UserRelationshipCard"
import type { UserResponse } from "../../../types/dto/user.dto"
import { useEdges } from "@xyflow/react"

interface OpenCard {
  type: string,
  isCardOpen: boolean
}

export default function OptionMenu({ getFeeds, userInfo }: { getFeeds: () => void, userInfo?: UserResponse }) {
  const [createFeedOpen, setCreateFeedOpen] = useState(false)

  const menuItems = [
    { icon: Bookmark, label: "Saved feed", isOpened: false },
    { icon: Add, label: "Create feed", isOpened: false, onClick: () => setCreateFeedOpen(true) },
    { icon: People, label: "Friends", isOpened: false, onClick: () => setCardOpen({ type: "Friends", isCardOpen: true }) },
    { icon: Notifications, label: "Notifications", isOpened: false },
  ]

  const [cardOpen, setCardOpen] = useState<OpenCard>({
    type: "",
    isCardOpen: false
  })

  //State of user info
  // const [userInfoState, setUserInfo] = useState<UserResponse | undefined>(userInfo)

  // useEffect(() => {
  //   setUserInfo(userInfo)
  // }, [userInfo])

  return (
    <>
      <Box className="w-full max-w-sm mx-auto space-y-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          return (
            <Button
              key={index}
              fullWidth
              onClick={item.onClick}
              className="flex items-center justify-start gap-3 px-6 py-4 text-left"
              sx={{
                backgroundColor: "#1a1f2e",
                color: "#ffffff",
                textTransform: "none",
                fontSize: "14px",
                fontWeight: 500,
                transition: "all 0.3s ease",
                borderRadius: "1rem",
                marginBottom: "1rem",
                "&:hover": {
                  backgroundColor: "#252d3d",
                },
                "& .MuiSvgIcon-root": {
                  fontSize: "20px",
                  color: "#ffffff",
                },
                justifyContent: "flex-start",
                textAlign: "left",
                paddingLeft: "1.5rem",
              }}
            >
              <Icon />
              {item.label}
            </Button>
          )
        })}
      </Box>

      <CreateFeedModal open={createFeedOpen} onClose={() => setCreateFeedOpen(false)} getFeeds={() => getFeeds()} type="Create" />
      <UserRelationshipCard open={cardOpen.isCardOpen} type={cardOpen.type} onClose={() => setCardOpen({
        type: "",
        isCardOpen: false
      })}
        setUserInfo={() => {}}
        userInfoById={userInfo}
      />
    </>
  )
}
