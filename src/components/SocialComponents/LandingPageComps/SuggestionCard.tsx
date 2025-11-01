'use client';

import { Avatar, Button, Typography } from '@mui/material';
import { Add } from '@mui/icons-material';

interface User {
  id: number;
  name: string;
  avatar: string;
}

interface SuggestionCardProps {
  user: User;
}

export default function SuggestionCard({ user }: SuggestionCardProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-slate-700/30 transition-colors">
      <div className="flex items-center gap-3 flex-1">
        <Avatar src={user.avatar} sx={{ width: 40, height: 40 }} />
        <Typography variant="body2" className="font-medium truncate">
          {user.name}
        </Typography>
      </div>
      <Button
        size="small"
        variant="outlined"
        sx={{
          textTransform: 'none',
          borderColor: 'rgba(255,255,255,0.3)',
          color: 'text.primary',
          minWidth: 'auto',
          px: 1.5,
          '&:hover': {
            borderColor: 'rgba(255,255,255,0.5)',
          },
        }}
      >
        + Add
      </Button>
    </div>
  );
}