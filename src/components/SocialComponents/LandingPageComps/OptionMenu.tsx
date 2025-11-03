"use client"

import { Box, Button } from "@mui/material"
import { Bookmark, Add, People, Notifications } from "@mui/icons-material"

export default function OptionMenu() {
  const menuItems = [
    { icon: Bookmark, label: "Saved feed" },
    { icon: Add, label: "Create feed" },
    { icon: People, label: "Friends" },
    { icon: Notifications, label: "Notifications" },
  ]

  return (
    <Box className="w-full max-w-sm mx-auto space-y-1">
      {menuItems.map((item, index) => {
        const Icon = item.icon
        return (
          <Button
            key={index}
            fullWidth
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
  )
}
