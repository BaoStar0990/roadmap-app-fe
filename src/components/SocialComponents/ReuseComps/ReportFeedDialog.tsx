'use client'

import { useState, type ChangeEvent } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  IconButton,
  Box,
  Button,
  type SelectChangeEvent,
} from '@mui/material'
import { X } from 'lucide-react'
import { feedService } from '../../../features/social-network/apis/feed.service'
import type ReportDto from '../../../types/dto/report.dto'

interface ReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void,
  feedId: string | null | undefined
  commentId: string | null | undefined
  reportType: string | null | undefined
}

const categories = [
  "Select report type",
  "Spam",
  "Harassment",
  "Inappropriate Content",
  "Misinformation",
  "Violence",
  "Copyright Violation",
  "Other"
]

export default function FeedReportDialog({ open, onOpenChange, feedId, commentId, reportType }: ReportDialogProps) {

  const [reportData, setReportData] = useState<ReportDto | null>({
    type: categories[0],
    reason: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Handle report submission here
    console.log('Report submitted:', reportData)

    try {

      if (feedId || commentId) {
        if(feedId && reportType === 'FEED')
          await feedService.reportFeed(feedId, reportData)
        else if(commentId && reportType === 'COMMENT')
          await feedService.reportComment(commentId, reportData)
      }

    } catch (error) {
      console.log("Error report feed: ", error)
    }

    // Reset form and close dialog
    setReportData({
      type: categories[0],
      reason: ''
    })
    onOpenChange(false)
  }

  const handleClose = () => {
    setReportData({
      type: categories[0],
      reason: ''
    })
    onOpenChange(false)
  }

  const updateReportData = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent, key: string): void => {
    setReportData(prevData => ({
      type: prevData?.type ?? 'Select report type',
      reason: prevData?.reason ?? '',
      [key]: e.target.value
    }))
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: 'var(--background-primary)',
          borderRadius: 3,
          boxShadow: 24
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '1.5rem',
          fontWeight: 600,
          borderBottom: '1px solid #374151',
          pb: 2
        }}
      >
        Report
        <IconButton
          onClick={handleClose}
          sx={{
            color: '#9ca3af',
            position: 'absolute',
            right: 16,
            '&:hover': {
              bgcolor: '#374151',
              color: 'white',
            }
          }}
        >
          <X size={24} />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
          {/* Category Select */}
          <Select
            fullWidth
            value={reportData?.type}
            onChange={(e) => updateReportData(e, "type")}
            id="type"
            labelId='reason-type'
            sx={{
              "&.Mui-focused .MuiSvgIcon-root": {
                color: "white",
              },
              backgroundColor: "#374151",      // Select background
              color: "#e2e8f0",                // Select text color
              borderRadius: "10px",
              "& .MuiSelect-icon": {
                color: "#e2e8f0"               // Dropdown icon color
              },
            }}

            MenuProps={{
              PaperProps: {
                sx: {
                  backgroundColor: "#1e293b",
                  color: "#e2e8f0",
                  borderRadius: "12px",
                  mt: 1,
                  "& .MuiMenuItem-root": {
                    fontSize: "15px",
                    paddingY: 1,
                    borderRadius: "8px",
                    "&:hover": {
                      backgroundColor: "#334155",
                    },
                  },
                },
              },
            }}
          >
            {categories &&
              categories.map((category) => <MenuItem value={category}>{category}</MenuItem>)
            }
          </Select>

          {/* Description TextField */}
          <TextField
            label={
              <span>
                Description <span style={{ color: '#f87171' }}>*</span>
              </span>
            }
            value={reportData?.reason}
            onChange={(e) => updateReportData(e, 'reason')}
            multiline
            rows={6}
            placeholder="Enter your description here..."
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: '#374151',
                color: 'white',
                '& fieldset': {
                  borderColor: '#4b5563'
                },
                '&:hover fieldset': {
                  borderColor: '#6b7280'
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#6366f1'
                }
              },
              '& .MuiInputLabel-root': {
                color: '#d1d5db'
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: '#6366f1'
              },
              '& .MuiOutlinedInput-input::placeholder': {
                color: '#6b7280',
                opacity: 1
              }
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          borderTop: '1px solid #374151',
          px: 3,
          py: 2,
          gap: 1
        }}
      >
        <Button
          onClick={handleClose}
          sx={{
            color: '#d1d5db',
            textTransform: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            px: 3,
            '&:hover': {
              bgcolor: '#374151',
              color: 'white'
            }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={reportData?.type == 'Select report type' && !reportData?.reason.trim()}
          variant="contained"
          sx={{
            bgcolor: '#4f46e5',
            textTransform: 'none',
            fontSize: '0.95rem',
            fontWeight: 500,
            px: 3,
            '&:hover': {
              bgcolor: '#4338ca'
            },
            '&:disabled': {
              bgcolor: '#4b5563',
              color: '#9ca3af'
            }
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}
