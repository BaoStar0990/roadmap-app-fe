'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button as MuiButton,
} from '@mui/material'
import { X } from 'lucide-react'
import { feedService } from '../../../features/social-network/apis/feed.service'

interface ReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void,
  feedId: string | null | undefined
}

const reportTypes = [
  'Spam',
  'Harassment',
  'Inappropriate Content',
  'Misinformation',
  'Violence',
  'Copyright Violation',
  'Other',
]

export default function FeedReportDialog({ open, onOpenChange, feedId }: ReportDialogProps) {
  const [reportType, setReportType] = useState('')
  const [reason, setReason] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Handle report submission here
    console.log('Report submitted:', { reportType, reason })

    try {

      if (feedId){
        await feedService.reportFeed(feedId, { type: reportType, reason: reason })
      }

    } catch (error) {
      console.log("Error report feed: ", error)
    }

    // Reset form and close dialog
    setReportType('')
    setReason('')
    onOpenChange(false)
  }

  const handleClose = () => {
    setReportType('')
    setReason('')
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        className: 'bg-card text-card-foreground rounded-lg shadow-lg',
      }}
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <DialogTitle className="p-0 text-2xl font-semibold text-foreground">
          Report Feedback
        </DialogTitle>
        <button
          onClick={handleClose}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <DialogContent className="bg-card px-6 py-6">
          <div className="space-y-6">
            <FormControl fullWidth>
              <InputLabel
                id="report-type-label"
                className="text-foreground"
                sx={{
                  '&.Mui-focused': {
                    color: 'var(--color-primary)',
                  },
                }}
              >
                Type of Report
              </InputLabel>
              <Select
                labelId="report-type-label"
                value={reportType}
                label="Type of Report"
                onChange={(e) => setReportType(e.target.value)}
                required
                className="bg-background text-foreground"
                sx={{
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-border)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-ring)',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'var(--color-primary)',
                  },
                  '& .MuiSelect-select': {
                    color: 'var(--color-foreground)',
                  },
                  '& .MuiSvgIcon-root': {
                    color: 'var(--color-foreground)',
                  },
                }}
                MenuProps={{
                  PaperProps: {
                    className: 'bg-popover text-popover-foreground mt-2',
                  },
                }}
              >
                {reportTypes.map((type) => (
                  <MenuItem
                    key={type}
                    value={type}
                    className="text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Reason"
              placeholder="Please provide details about your report..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="bg-background"
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'var(--color-foreground)',
                  '& fieldset': {
                    borderColor: 'var(--color-border)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'var(--color-ring)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'var(--color-primary)',
                  },
                },
                '& .MuiInputLabel-root': {
                  color: 'var(--color-foreground)',
                  '&.Mui-focused': {
                    color: 'var(--color-primary)',
                  },
                },
              }}
            />
          </div>
        </DialogContent>

        <DialogActions className="border-t border-border bg-card px-6 py-4">
          <MuiButton
            onClick={handleClose}
            className="normal-case text-foreground hover:bg-accent"
            sx={{
              color: 'var(--color-foreground)',
              '&:hover': {
                backgroundColor: 'var(--color-accent)',
              },
            }}
          >
            Cancel
          </MuiButton>
          <MuiButton
            type="submit"
            variant="contained"
            className="normal-case"
            sx={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-primary-foreground)',
              '&:hover': {
                backgroundColor: 'var(--color-primary)',
                opacity: 0.9,
              },
            }}
          >
            Report
          </MuiButton>
        </DialogActions>
      </form>
    </Dialog>
  )
}
