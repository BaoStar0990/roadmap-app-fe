"use client";

import { useEffect, useState, type ChangeEvent } from "react"
import {
  Dialog,
  TextField,
  Button,
  MenuItem,
  Select,
  Box,
  Avatar,
  IconButton,
  Stack,
  type SelectChangeEvent,
  InputLabel,
  FormControl,
  Snackbar,
  Alert,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PublicIcon from "@mui/icons-material/Public";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import { feedService } from "../../../features/social-network/apis/feed.service";
import type { FeedResponse } from "../../../types/dto/feed.dto";
import { useApi } from "../../../context/providers/useApi";
import type { RoadmapResponse } from "../../../types/dto/roadmap.dto";
import { CustomDialogContent } from "../ReuseComps/custom/CustomDialogContent";
import { useAppSelector } from "../../../store/hooks";
import type { SvgIconComponent } from "@mui/icons-material";
import type { AxiosError } from "axios";

interface CreateFeedModalProps {
  open: boolean
  onClose: () => void
  getFeeds: () => void
  feed?: FeedResponse | null
  userName?: string
  userAvatar?: string
  type: string
}

interface FeedScope {
  scope: string,
  icon: SvgIconComponent
}

const feedScope: FeedScope[] = [
  { scope: "PUBLIC", icon: PublicIcon },
  { scope: "PRIVATE", icon: LockOutlineIcon },
]

export default function CreateFeedModal({
  open,
  onClose,
  feed,
  getFeeds,
  type
}: CreateFeedModalProps) {
  const context = useApi();
  const userInfo = context?.userInfo;

  const userRoadmaps = useAppSelector((state) => state.userRoadmap);

  const [scope, setScope] = useState<FeedScope | undefined>(feedScope[0]);

  const [newFeed, setNewFeed] = useState(
    feed || {
      title: "",
      content: "",
      scope: "PUBLIC",
      type: "POST",
      roadmapId: "",
      image: "",
    }
  );

  const [userRoadmap, setUserRoadmap] = useState<RoadmapResponse[] | undefined>(
    []
  );

  /**Alert */
  const [alerts, setAlerts] = useState<Array<{
    id: number;
    message: string;
    severity: 'success' | 'error';
    open: boolean;
  }>>([]);

  const addAlert = (message: string, severity: 'success' | 'error', index: number) => {
    const newAlert = {
      id: index,
      message,
      severity,
      open: true,
    };
    setAlerts((prev) => [...prev, newAlert]);
  };

  const handleAlertClose = (id: number) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, open: false } : alert
      )
    );

    // Remove from array after animation completes
    setTimeout(() => {
      setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, 300);
  };
  /** */

  const setNewFeedProps = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent,
    custom?: string
  ) => {
    const target = e.target as
      | HTMLInputElement
      | HTMLTextAreaElement
      | { name?: string; id?: string; value: string };

    const key = custom ?? target.id ?? target.name;
    setNewFeed((prev) => {
      const next = { ...prev, [key!]: target.value };

      if (key == "roadmapId") {
        const image = userRoadmap?.find(r => r && r.id == target.value)?.imageUrl ?? "";
        return { ...next, image };
      }

      return next;
    });

    if (key == "scope") {
      setScope(feedScope.find(fs => fs.scope == target.value))
    }
  };

  const handleSave = async () => {
    try {
      let res;
      if (type == 'Create') {
        if (feed) {
          res = await feedService.updateFeed(feed.id, {
            title: newFeed.title,
            content: newFeed.content,
            scope: newFeed.scope,
            roadmapId: newFeed.roadmapId,
            image: newFeed.image,
          });
        }
        else {
          res = await feedService.createFeed(newFeed);
        }
        console.log("Feed created successfully:", res);
      }
      else if (type == 'Share') {
        if (feed) {
          res = await feedService.shareFeed(feed.id, {
            title: newFeed.title,
            content: newFeed.content,
            scope: newFeed.scope,
          });
        }
      }

      setNewFeed({
        title: "",
        content: "",
        scope: "PUBLIC",
        type: "POST",
        roadmapId: "",
        image: "",
      });

      getFeeds();
      // // Handle save logic here
      onClose();
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string[] }>;
      console.error("Error creating feed:", axiosError?.response?.data?.message);
      axiosError?.response?.data?.message?.forEach((m: string, index: number) => {
        addAlert(m || 'An error occurred while saving the feed', 'error', index);
      })
    }

  };

  useEffect(() => {

    setUserRoadmap(userRoadmaps)

  }, [userRoadmaps])

  useEffect(() => {
    if (feed && type == 'Create') {
      setNewFeed(feed);
    }
    else {
      setNewFeed({
        title: "",
        content: "",
        scope: "PUBLIC",
        type: "POST",
        roadmapId: "",
        image: "",
      })
    }
  }, [feed, type]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {/* Header with user info and close button */}
      <Box className="bg-slate-950 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
        <Box className="flex items-center gap-3">
          <Avatar
            src={userInfo?.avatar ?? undefined}
            alt={userInfo?.firstName ?? undefined}
            className="w-10 h-10"
          />
          <h2 className="text-white font-semibold text-lg">{`${userInfo?.firstName} ${userInfo?.lastName}`}</h2>
        </Box>
        <h1 className="text-white font-bold text-xl absolute left-1/2 transform -translate-x-1/2">{type} Feed</h1>
        <IconButton onClick={onClose} size="small" className="text-slate-400 hover:text-white">
          <CloseRoundedIcon sx={{ color: 'var(--text-primary)' }} />
        </IconButton>
      </Box>

      {/* Form content */}
      <CustomDialogContent className="bg-slate-900 px-6 py-6">
        <Stack spacing={4}>
          {/* Title and Visibility in a row */}
          <Box className="flex gap-4 items-start">
            <TextField
              fullWidth
              placeholder="Title"
              value={newFeed.title}
              onChange={(e) => setNewFeedProps(e)}
              required
              variant="outlined"
              id="title"
              error={newFeed.title.trim() === ""}
              helperText={
                newFeed.title.trim() === "" ? "Title is required" : ""
              }
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#64748b",
                  borderRadius: "12px",
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#3b82f6",
                  },
                },
                "& .MuiOutlinedInput-input": {
                  color: "#e2e8f0",
                  padding: "12px 14px",
                  "&::placeholder": {
                    color: "#94a3b8",
                    opacity: 1,
                  },
                },
                "& .MuiInputBase-input:required:invalid + fieldset": {
                  borderColor: "transparent",
                },
              }}
            />

            {/* Visibility dropdown */}
            <Box
              className="rounded-xl px-4 py-3 bg-slate-600 border-0 flex items-center gap-2 cursor-pointer"
              sx={{
                minWidth: "140px",
              }}
            >

              {scope && <scope.icon className="text-slate-300" fontSize="small" />}
              <Select
                value={newFeed.scope}
                id="scope"
                onChange={(e) => setNewFeedProps(e, "scope")}
                className="text-white"
                variant="standard"
                disableUnderline
                sx={{
                  "& .MuiSelect-select": {
                    padding: 0,
                    color: "#e2e8f0",
                    fontSize: "16px",
                    fontWeight: 500,
                  },
                  "& .MuiSvgIcon-root": {
                    color: "#e2e8f0",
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
                {feedScope.map(fs =>
                  <MenuItem value={fs.scope}>{fs.scope}</MenuItem>
                )}
              </Select>
            </Box>
          </Box>

          {/* Description */}
          <TextField
            fullWidth
            placeholder="Description"
            value={newFeed.content}
            onChange={(e) => setNewFeedProps(e)}
            required
            multiline
            rows={6}
            variant="outlined"
            id="content"
            error={newFeed.content.trim() === ""}
            helperText={
              newFeed.content.trim() === "" ? "Description is required" : ""
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#64748b",
                borderRadius: "12px",
                "& fieldset": {
                  borderColor: "transparent",
                },
                "&:hover fieldset": {
                  borderColor: "transparent",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#3b82f6",
                },
              },
              "& .MuiOutlinedInput-input": {
                color: "#e2e8f0",
                padding: "14px",
                "&::placeholder": {
                  color: "#94a3b8",
                  opacity: 1,
                },
              },
            }}
          />

          {/* Roadmap dropdown */}
          {type == 'Create' &&
            <FormControl
              className="rounded-xl px-4 py-3 bg-slate-600 border-0 flex items-center gap-2"
              sx={{
                minWidth: "140px",
              }}
            >
              {!newFeed.roadmapId && (
                <InputLabel id="roadmap-label" sx={{ color: "#94a3b8" }}>
                  Select a roadmap
                </InputLabel>
              )}
              <Select
                fullWidth
                value={newFeed.roadmapId}
                onChange={(e) => setNewFeedProps(e, "roadmapId")}
                id="roadmap"
                labelId="roadmap-label"
                sx={{
                  "&.Mui-focused .MuiSvgIcon-root": {
                    color: "white",
                  }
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
                <MenuItem value="">Select a roadmap</MenuItem>
                {userRoadmap &&
                  userRoadmap.map((r) => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)
                }
              </Select>
            </FormControl>
          }

          {/* Save button */}
          <Box className="flex justify-end pt-4">
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={
                newFeed.title.trim() === "" || newFeed.content.trim() === ""
              }
              sx={{
                backgroundColor: "#0ea5e9",
                color: "#0f172a",
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 600,
                padding: "10px 32px",
                borderRadius: "24px",
                "&:hover": {
                  backgroundColor: "#0284c7",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#626262ff",
                  color: "#cbd5e1",
                },
              }}
            >
              Create
            </Button>
          </Box>
        </Stack>
      </CustomDialogContent>
      <>
        {alerts.map((alert, index) => (
          <Snackbar
            key={alert.id}
            open={alert.open}
            autoHideDuration={5000}
            onClose={() => handleAlertClose(alert.id)}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            sx={{
              marginRight: '16px',
              marginTop: `${16 + index * 70}px`,
            }}
          >
            <Alert
              onClose={() => handleAlertClose(alert.id)}
              severity={alert.severity}
              variant="filled"
              className="shadow-lg"
              sx={{
                borderRadius: '12px',
                fontWeight: 500,
                minWidth: '300px',
              }}
            >
              {alert.message}
            </Alert>
          </Snackbar>
        ))}
      </>
    </Dialog>
  );
}
