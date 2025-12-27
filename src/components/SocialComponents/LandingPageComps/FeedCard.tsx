"use client"

import { ThumbsUp, MessageCircle, Share2, MoreVertical } from "lucide-react"

import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import { useState, useRef, useEffect } from "react"
import type { FeedResponse } from "../../../types/dto/feed.dto"
import { feedService } from "../../../features/social-network/apis/feed.service"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem } from "@mui/material"
import CreateFeedModal from "../CreateFeedComps/CreateFeedModal"
import { timeDistance } from "../../../utils/TimeUtils"
import RoadmapLinkImage from "../ReuseComps/RoadmapLinkImage"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import { getReactionFrom, reactions, type Reaction } from "../../../const/ReactionTypes"
import { useApi } from "../../../context/providers/useApi"
import type { CommentResponse } from "../../../types/dto/comment.dto"
import { UserProfileHoverCard } from "../ReuseComps/UserProfileHoverCard"
import FeedReportDialog from "../ReuseComps/ReportFeedDialog"
import { AnimatePresence, motion } from "framer-motion"

import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import ReplyIcon from '@mui/icons-material/Reply';
import PublicIcon from '@mui/icons-material/Public';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';


interface FeedCardProps {
  feed: FeedResponse;
  comments?: CommentResponse[];
  handleLike: (reaction: Reaction) => void;
  getFeeds?: () => void;
  onOpenDetail: (feed?: FeedResponse) => void;
  openDetail: boolean;
  setDetailOpen: (isOpen: boolean) => void;
  selectedFeed: FeedResponse | null | undefined;
  handleFriendRequest: (feedId: string, status: boolean) => void;
  getFeedDetail?: () => void;
  handleFollow?: (uid: string, status: boolean) => void
  updateFriendStatus: (uid: string, status: boolean) => void
}

export default function FeedCard({ feed, comments, handleLike, getFeeds, onOpenDetail, openDetail, setDetailOpen, selectedFeed, handleFriendRequest, getFeedDetail, handleFollow, updateFriendStatus }
  : FeedCardProps) {
  const commentRef = useRef(null)

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedReaction, setSelectedReaction] = useState<Reaction | null>()
  const [commentOpen, setCommentOpen] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [commentList, setCommentList] = useState<CommentResponse[]>([])
  const [createFeedOpen, setCreateFeedOpen] = useState(false)
  const [createFeedType, setCreateFeedType] = useState<string>("")
  const [reportType, setReportType] = useState<string>("")
  // const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const handleSubmitReply = async (commentId: string) => {
    if (!commentText.trim()) return;

    // Your logic to submit reply here
    console.log("Replying to comment:", commentId, "with:", commentText);

    await feedService.replyComment(commentId, commentText)

    // Reset after submitting
    setCommentText("");
    setReplyingTo(null);

    if (getFeedDetail) {
      getFeedDetail()
    }
  };

  // Open feed deletion dialog
  const [isFeedDeletionOpen, setIsFeedDeletionOpen] = useState<boolean>(false)

  // Open feed report dialog
  const [isReportDialogOpen, setReportDialogOpen] = useState(false)

  //Comment state
  const [commentAnchorEl, setCommentAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedComment, setSelectedComment] = useState<{ id: string, content: string, uid: string | undefined, isEdit?: boolean } | null>(null)

  //Check status
  const [isFeedNotification, setIsFeedNotification] = useState(false)

  const current = useApi();
  const userInfo = current?.userInfo;

  /** Actions for Feed Menu */
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, feed: FeedResponse) => {
    console.log(feed)
    setAnchorEl(event.currentTarget)
    onOpenDetail(feed)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    // setSelectedFeed(null)
  }

  const handleMenuAction = async (action: string, userId?: string) => {
    console.log(`[v0] ${action} feed ${selectedFeed?.id}`)

    switch (action) {
      case "Edit":
        setCreateFeedOpen(true)
        setCreateFeedType("Create")
        break;
      case "Delete":
        setIsFeedDeletionOpen(true)
        break;
      case "Notifications":
        if (selectedFeed?.id) {
          if (isFeedNotification) {
            await feedService.turnOffNotification(selectedFeed?.id)
          }
          else {
            await feedService.turnOnNotification(selectedFeed?.id)
          }
          setIsFeedNotification(!isFeedNotification)
        }
        break;
      case "Report":
        setReportType("FEED")
        setReportDialogOpen(true)
        break;
      case "Unfollow":
        followUser(userId)
        break;
    }

    handleMenuClose()
  }

  const handleDeletionConfirm = async () => {
    // Call API to delete feed
    if (selectedFeed?.id)
      await feedService.deleteFeed(selectedFeed?.id)
    // Refresh feed list
    if (getFeeds) getFeeds()
  }

  /** */


  /**Actions for comments */
  const handleCommentClick = () => {
    setCommentOpen(!commentOpen)
  }

  const handleSubmitComment = async (id: string) => {
    if (commentText.trim()) {
      try {

        if (selectedComment?.isEdit) {
          const res = await feedService.editComment(id.toString(), selectedComment.id, { content: commentText })
          console.log(res)
        }
        else {
          const res = await feedService.createComment(id.toString(), { content: commentText.trim() })
          if (res.data)
            setCommentList([res.data, ...commentList]);
          feed.totalComments = ++feed.totalComments
        }

        if (getFeedDetail && openDetail) {
          getFeedDetail()
        }
        else {
          setCommentList(prevList => prevList.map(comment => {
            if (comment.id === selectedComment?.id) {
              comment.content = commentText
            }
            return comment
          }))
        }

      } catch (error) {
        console.error("Error submitting comment:", error)
      }

      console.log("Comment submitted:", commentText)
      setCommentText("")
      setCommentOpen(false)

      if (getFeeds) getFeeds()
    }
  }

  const handleCommentMenuOpen = (event: React.MouseEvent<HTMLElement>, comment: { id: string, content: string, uid: string | undefined }) => {
    setCommentAnchorEl(event.currentTarget)
    setSelectedComment(comment)
  }

  const handleCommentMenuClose = () => {
    setCommentAnchorEl(null)
    setSelectedComment(null)
  }

  const handleCommentMenuAction = (action: string) => {
    console.log(`[v0] ${action} comment ${selectedComment}`)

    switch (action) {

      case "Edit": {
        if (selectedComment) {
          setCommentText(selectedComment.content)
          setSelectedComment({ ...selectedComment, isEdit: true })
          setCommentOpen(true)
        }
        break;
      }

      case "Delete": {
        (async () => {
          if (selectedComment) {
            await feedService.deleteComment(feed.id, selectedComment?.id)
            console.log("Comment deleted")
            feed.totalComments = --feed.totalComments
            setCommentList(prevList => prevList.filter(comment => comment.id !== selectedComment?.id))
            if (getFeedDetail && openDetail) getFeedDetail()
          }
        })()
        break;
      }

      case "Report": {
        setReportType("COMMENT")
        setReportDialogOpen(true)
        break;
      }

    }

    setCommentAnchorEl(null)
  }
  /** */

  const followUser = async (userId: string | undefined) => {

    try {
      if (userId) {
        const res = feed.creator?.isFollowed || (feed.sharedFeed && feed.sharedFeed.creator?.isFollowed) ? await feedService.unfollowUser(userId!, { requestType: "FOLLOW" }) : await feedService.followUser(userId!, { requestType: "FOLLOW" });
        console.log("Response Follow User:", res)

        if (handleFollow) {
          if (feed.creator?.isFollowed != null) {
            console.log("Feed called")
            handleFollow(userId, !feed.creator?.isFollowed)
          }
          else if (feed.sharedFeed?.creator?.isFollowed != null) {
            console.log("Share Feed called")
            handleFollow(userId, !feed.sharedFeed?.creator?.isFollowed)
          }
        }
      }

    } catch (error) {
      console.error("Error call API Follow User:", error)
    }

  }

  useEffect(() => {
    if (feed.reactType) {
      setSelectedReaction({
        emoji: reactions.find(r => r.label === feed.reactType)?.emoji,
        label: feed.reactType
      })
    }
    else {
      setSelectedReaction(null)
    }
    if (feed.isNotification) {
      setIsFeedNotification(feed.isNotification)
    }
  }, [feed.reactType]);

  useEffect(() => {

    setIsFeedNotification(feed.isNotification ?? false)

  }, [])

  useEffect(() => {
    if (comments && comments.length > 0) {
      // setCommentList([...commentList, ...comments])
      setCommentList([...comments])
    }
  }, [comments])

  /**Handle popup reaction list */

  const [showPopup, setShowPopup] = useState(false)
  const [showCommentPopup, setShowCommentPopup] = useState<string | null>(null)
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null)
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null)
  const commentHoverTimerRef = useRef<NodeJS.Timeout | null>(null)
  const commentLeaveTimerRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    // setMousePosition({ x: e.clientX, y: e.clientY });
    setShowPopup(true)
  }

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }

    leaveTimerRef.current = setTimeout(() => {
      setShowPopup(false)
    }, 800)
  }

  const handleCommentReaction = async (commentId: string, reaction: Reaction) => {

    try {

      if (reaction.label)
        await feedService.reactComment(commentId, { type: reaction.label })
      else {
        await feedService.unreactComment(commentId)
      }

      if (getFeedDetail) getFeedDetail()

    } catch (error) {
      console.log(error)
    }

  }

  const handleReactionClick = (reaction: Reaction) => {

    handleLike(reaction);
    if (!reaction.label && !reaction.emoji) {
      setSelectedReaction(null)
    }
    else {
      setSelectedReaction({
        emoji: reaction.emoji,
        label: reaction.label
      })

    }

    setShowPopup(false)
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current)
  }

  // Handlers for comment reaction popup
  const handleCommentMouseEnter = (commentId: string) => {
    setShowCommentPopup(commentId)
  }

  const handleCommentMouseLeave = () => {
    if (commentHoverTimerRef.current) {
      clearTimeout(commentHoverTimerRef.current)
      commentHoverTimerRef.current = null
    }

    commentLeaveTimerRef.current = setTimeout(() => {
      setShowCommentPopup(null)
    }, 800)
  }

  const handleCommentReactionClick = async (commentId: string, reaction: Reaction) => {
    await handleCommentReaction(commentId, reaction)
    setShowCommentPopup(null)
    if (commentHoverTimerRef.current) clearTimeout(commentHoverTimerRef.current)
    if (commentLeaveTimerRef.current) clearTimeout(commentLeaveTimerRef.current)
  }

  /** */

  /**Handle popup user profile */

  const [isHovered, setIsHovered] = useState(false)
  const buttonRef = useRef<HTMLAnchorElement | null>(null)
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleUserNameMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
      hideTimeoutRef.current = null
    }
    setIsHovered(true)
  }

  const handleUserNameMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 300)
  }

  const handleCardMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
      hideTimeoutRef.current = null
    }
  }

  const handleCardMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 300)
  }

  /** */

  // Get scope icon
  const getScopeIcon = (scope: string) => {
    const iconProps = { fontSize: "small" as const, sx: { fontSize: '16px', marginLeft: '0.5rem' } };

    switch (scope) {
      case 'PUBLIC':
        return <PublicIcon {...iconProps} />;
      case 'FRIEND':
        return <PeopleIcon {...iconProps} />;
      case 'PRIVATE':
        return <LockIcon {...iconProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900 rounded-2xl">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-slate-700">
        <div className="relative flex items-center gap-3">
          {/* Avatar */}
          <Link to={`/users/${feed.creator?.uid}`}
            ref={buttonRef}
            onMouseEnter={handleUserNameMouseEnter}
            onMouseLeave={handleUserNameMouseLeave}
          >
            <img src={feed.creator?.avatar || chibi} alt="Lionel Messi" className="w-12 h-12 rounded-full object-cover" />
          </Link>

          {isHovered && (
            <UserProfileHoverCard
              user={feed?.creator}
              feed={feed}
              handleFriendRequest={handleFriendRequest}
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={handleCardMouseLeave}
              updateFriendStatus={updateFriendStatus}
            />
          )}
          <div>
            <Link to={`/users/${feed.creator?.uid}`}>
              <h3 className="font-semibold text-white">{`${feed.creator?.firstName} ${feed.creator?.lastName}`}</h3>
            </Link>

            <button
              onClick={() => {
                onOpenDetail(feed)
                setDetailOpen(true)
                setCommentList([])
              }}
              className={`text-sm text-slate-400 ${!openDetail ? 'hover:underline' : ''} hover:cursor-pointer bg-none border-none p-0 text-left`}

            >
              {timeDistance(feed?.createdDate)}
              {getScopeIcon(feed?.scope)}


            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {userInfo?.uid != feed?.creator?.uid &&
            <button onClick={() => followUser(feed.creator?.uid)} className="text-blue-400 font-medium hover:text-blue-300 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed">
              {!feed.creator?.isFollowed ? "+ Follow" : "Unfollow"}
            </button>
          }
          {!openDetail &&
            <button className="p-2 hover:bg-slate-800 rounded-full transition cursor-pointer" onClick={(e) => handleMenuOpen(e, feed)}>
              <MoreVertical size={20} className="text-slate-400" />
            </button>
          }
        </div>
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#1e293b",
              borderRadius: "8px",
              border: "1px solid #334155",
            },
          },
        }}
      >
        <MenuItem
          onClick={() => handleMenuAction("Notifications")}
          sx={{
            color: "#e2e8f0",
            "&:hover": { backgroundColor: "#334155" },
          }}
        >
          Turn {isFeedNotification ? 'off' : 'on'} notifications
        </MenuItem>
        {userInfo?.uid == feed?.creator?.uid && <MenuItem
          onClick={() => handleMenuAction("Edit")}
          sx={{
            color: "#e2e8f0",
            "&:hover": { backgroundColor: "#334155" },
          }}
        >
          Edit
        </MenuItem>}
        {userInfo?.uid == feed?.creator?.uid && <MenuItem
          onClick={() => handleMenuAction("Delete")}
          sx={{
            color: "#e2e8f0",
            "&:hover": { backgroundColor: "#334155" },
          }}
        >
          Delete
        </MenuItem>}
        {(!(userInfo?.uid == feed?.creator?.uid) && feed.creator?.isFollowed) && <MenuItem
          onClick={() => handleMenuAction("Unfollow", feed?.creator?.uid)}
          sx={{
            color: "#ef4444",
            "&:hover": { backgroundColor: "#334155" },
          }}
        >
          Unfollow
        </MenuItem>}
        {userInfo?.uid != feed?.creator?.uid && <MenuItem
          onClick={() => handleMenuAction("Report")}
          sx={{
            color: "#ef4444",
            "&:hover": { backgroundColor: "#334155" },
          }}
        >
          Report
        </MenuItem>}
      </Menu>

      {/* Content */}
      <div className="px-6 py-4">
        <h2 className="text-2xl font-bold text-white mb-4">{feed.title}</h2>

        <div className="space-y-3 text-slate-300 leading-relaxed">
          <p>{feed.content}</p>
        </div>

        {!feed.sharedFeed ?

          <>
            {/* Image Section */}
            <RoadmapLinkImage url={feed.image && feed.image.length > 0 ? feed.image : ``} />

            {/* CTA Button */}
            {
              feed.roadmapId &&
              <Link
                to={`/roadmap/${feed.roadmapId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  className="w-full mt-4 bg-slate-700 cursor-pointer hover:bg-slate-600 text-white font-medium py-3 rounded-full transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={!feed.roadmapId}
                >
                  Link to roadmap
                </button>
              </Link>
            }
          </>

          :

          <div className="w-full mt-5 max-w-2xl mx-auto bg-slate-900 rounded-2xl">
            <div className="w-full max-w-2xl mx-auto bg-slate-900 rounded-2xl">
              {/* Header */}
              <div className="px-6 py-4 flex items-center justify-between border-b border-slate-700">
                <div className="relative flex items-center gap-3">
                  {/* Avatar */}
                  <Link to={`/users/${feed.sharedFeed.creator?.uid}`}
                    ref={buttonRef}
                  // onMouseEnter={handleUserNameMouseEnter}
                  // onMouseLeave={handleUserNameMouseLeave}
                  >
                    <img src={feed.sharedFeed.creator?.avatar || chibi} alt="Lionel Messi" className="w-12 h-12 rounded-full object-cover" />
                  </Link>

                  {/* {isHovered && (
                    <UserProfileHoverCard
                      user={feed.sharedFeed?.creator}
                      feed={feed.sharedFeed}
                      handleFriendRequest={handleFriendRequest}
                      onMouseEnter={handleCardMouseEnter}
                      onMouseLeave={handleCardMouseLeave}
                      updateFriendStatus={updateFriendStatus}
                    />
                  )} */}
                  <div>
                    <Link to={`/users/${feed.sharedFeed.creator?.uid}`}>
                      <h3 className="font-semibold text-white">{`${feed.sharedFeed.creator?.firstName} ${feed.sharedFeed.creator?.lastName}`}</h3>
                    </Link>

                    <button
                      onClick={() => {
                        onOpenDetail(feed)
                        setDetailOpen(true)
                        setCommentList([])
                      }}
                      className={`text-sm text-slate-400 ${!openDetail ? 'hover:underline' : ''} hover:cursor-pointer bg-none border-none p-0 text-left flex items-center gap-1`}
                    >
                      {timeDistance(feed?.createdDate)}
                      {getScopeIcon(feed?.scope)}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {feed.sharedFeed && userInfo?.uid != feed?.sharedFeed.creator?.uid &&
                    <button onClick={() => followUser(feed.sharedFeed?.creator?.uid)} className="text-blue-400 font-medium hover:text-blue-300 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed">
                      {!feed.sharedFeed?.creator?.isFollowed ? "+ Follow" : "Unfollow"}
                    </button>
                  }
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-4">
                <h2 className="text-2xl font-bold text-white mb-4">{feed.sharedFeed.title}</h2>

                <div className="space-y-3 text-slate-300 leading-relaxed">
                  <p>{feed.sharedFeed.content}</p>
                </div>


                {/* Image Section */}
                <RoadmapLinkImage url={feed.sharedFeed.image && feed.sharedFeed.image.length > 0 ? feed.sharedFeed.image : ``} />

                {/* CTA Button */}
                <Link
                  to={`/roadmap/${feed.sharedFeed.roadmapId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    className="w-full mt-4 bg-slate-700 cursor-pointer hover:bg-slate-600 text-white font-medium py-3 rounded-full transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    disabled={!feed.sharedFeed.roadmapId}
                  >
                    Link to roadmap
                  </button>
                </Link>
              </div>

            </div>
          </div>
        }
      </div>

      {/* Engagement Stats */}
      <div className="px-6 py-2 border-t border-slate-700 flex items-center justify-between text-slate-400">
        <div className="flex items-center gap-2">

          {
            feed.reactPriority && feed.reactPriority.length > 0 &&
            <>
              <div className="flex -space-x-1">
                {feed.reactPriority.slice(0, 3).map(p => <span key={`${feed.id}-${p.type}`} className="text-sm">{getReactionFrom(p.type)?.emoji ?? ''}</span>)}

              </div>
              <span className="text-sm">{feed.totalReactions}</span>
            </>
          }

        </div>
        {!openDetail &&
          <button
            onClick={() => {
              onOpenDetail(feed)
              setDetailOpen(true)
              setCommentList([])
            }}
            className={`text-sm text-slate-400 ${!openDetail ? 'hover:underline' : ''} hover:cursor-pointer bg-none border-none p-0 text-left`}

          >
            {feed.totalComments} comments
          </button>
        }
      </div>

      {/* Action Buttons */}
      <div className="px-6 py-1 border-t border-slate-700 flex items-center justify-around relative overflow-visible">
        <button
          onClick={() => {
            if (!selectedReaction) {
              handleReactionClick({ feedId: feed.id, emoji: "👍", label: "LIKE" })
            } else {
              handleReactionClick({ feedId: feed.id, emoji: null, label: null })
            }
          }}
          onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
          className={`flex items-center gap-2 cursor-pointer transition py-2 px-4 rounded flex-1 justify-center hover:bg-slate-800/50
        ${feed.reactType ? "text-yellow-400" : "text-slate-400 hover:text-yellow-400 hover:bg-slate-800/50"}`}
        >
          {!feed.reactType
            ? <>
              <ThumbsUp size={20} fill={feed.reactType ? "currentColor" : "none"} />
              <span className="text-sm font-medium">LIKE</span>
            </>
            : <>
              <span className="text-sm font-medium">{`${selectedReaction?.emoji ?? '👍'} ${selectedReaction?.label ?? 'LIKE'}`}</span>
            </>}
        </button>

        <button
          onClick={handleCommentClick}
          className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-blue-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center w-full"
        >
          <MessageCircle size={20} />
          <span className="text-sm font-medium">Comments</span>
        </button>

        <button className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-green-400 transition py-2 px-4 rounded hover:bg-slate-800/50 flex-1 justify-center"
          onClick={() => {
            setCreateFeedOpen(true)
            setCreateFeedType("Share")
            onOpenDetail(feed)
          }}
        >
          <Share2 size={20} />
          <span className="text-sm font-medium">Share</span>
        </button>

        <AnimatePresence>
          {showPopup && (
            <motion.div
              className="absolute flex flex-row -top-10 left-0"
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={() => {
                if (leaveTimerRef.current) { clearTimeout(leaveTimerRef.current); leaveTimerRef.current = null }
                setShowPopup(true)
              }}
              onMouseLeave={handleMouseLeave}
              style={{ pointerEvents: 'auto' }}
            >
              {reactions.map((reaction, index) => (
                <motion.button
                  key={reaction.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.15, delay: index * 0.03, ease: "easeOut" }}
                  onClick={() => handleReactionClick({ feedId: feed.id, emoji: reaction.emoji, label: reaction.label })}
                  className="w-10 h-10 flex items-center justify-center text-2xl rounded-md transition-all duration-200 hover:scale-125 hover:bg-accent active:scale-110 cursor-pointer"
                  title={reaction.label!}
                  whileTap={{ scale: 1.1 }}
                >
                  {reaction.emoji}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {commentOpen && (
        <div ref={commentRef} className="px-6 py-3 border-t border-slate-700 bg-slate-800/50">
          <div className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmitComment(feed.id)}
              placeholder="Write a comment..."
              className="flex-1 bg-slate-700 text-white placeholder-slate-400 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              autoFocus
            />
            <button
              onClick={() => handleSubmitComment(feed.id)}
              disabled={!commentText.trim()}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium px-3 py-2 rounded transition text-sm hover:cursor-pointer"
            >
              Post
            </button>
          </div>
        </div>
      )}

      <div className="border-t border-slate-700 py-4">
        {openDetail && <h3 className="text-white font-semibold px-6 text-sm mb-4">Comments ({feed.totalComments})</h3>}
        <div className="space-y-4">
          {commentList.length > 0 &&

            commentList.map((comment: CommentResponse) => (
              <div className={`${openDetail ? "border-t border-slate-700" : ""} px-6 py-4`} key={comment.id}>
                <div className="space-y-4">
                  {/* Parent Comment */}
                  <div className="flex gap-3">
                    <Link to={`/users/${comment.creator?.uid}`}>
                      <img className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0" src={comment.creator?.avatar ? comment.creator?.avatar.length > 0 ? comment.creator?.avatar : chibi : chibi} />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 justify-between">
                        <div className="flex items-center gap-2">
                          <p className="text-white font-medium text-sm">{`${comment?.creator?.firstName} ${comment?.creator?.lastName}`}</p>
                          <p className="text-slate-500 text-xs">{timeDistance(comment.createdDate)}</p>
                        </div>
                        <div>
                          <IconButton
                            size="small"
                            onClick={(e) => handleCommentMenuOpen(e, { id: comment.id, content: comment.content, uid: comment.creator?.uid })}
                            className="text-slate-400 hover:text-white"
                            sx={{ padding: "4px" }}
                          >
                            <MoreVertIcon sx={{ color: "var(--text-primary)" }} />
                          </IconButton>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm mt-1 break-words">{comment.content}</p>

                      {/* Reaction and Reply buttons */}
                      <div className="flex items-center gap-2 mt-2 relative">
                        {!comment.reactType
                          ? <>
                            <IconButton
                              size="small"
                              onClick={() => handleCommentReaction(comment.id, { feedId: feed.id, emoji: "👍", label: "LIKE" })}
                              onMouseEnter={() => handleCommentMouseEnter(comment.id)}
                              onMouseLeave={handleCommentMouseLeave}
                              className="text-slate-400 hover:text-white transition-all duration-300 [&:hover_svg]:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                              sx={{ padding: "4px" }}
                            >
                              <ThumbUpOffAltIcon sx={{ fontSize: 16, color: 'var(--text-primary)' }} />
                            </IconButton>
                          </>
                          : <>
                            <IconButton
                              size="small"
                              onClick={() => handleCommentReaction(comment.id, { feedId: feed.id, emoji: null, label: null })}
                              onMouseEnter={() => handleCommentMouseEnter(comment.id)}
                              onMouseLeave={handleCommentMouseLeave}
                              className="transition-all duration-300 hover:scale-110"
                              sx={{
                                padding: "6px",
                                '&:hover': {
                                  filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))',
                                }
                              }}
                            >
                              <span className="text-base leading">
                                {reactions.find(r => r.label === comment.reactType)?.emoji ?? '👍'}
                              </span>
                            </IconButton>
                          </>}
                        {comment.totalReactions > 0 && (
                          <span className="text-xs text-slate-400 -ml-2">
                            {comment.totalReactions}
                          </span>
                        )}

                        {/* Reactions Popup for Parent Comment */}
                        <AnimatePresence>
                          {showCommentPopup === comment.id && (
                            <motion.div
                              className="absolute flex flex-row -top-10 left-0 z-50"
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              onMouseEnter={() => {
                                if (commentLeaveTimerRef.current) { clearTimeout(commentLeaveTimerRef.current); commentLeaveTimerRef.current = null }
                                setShowCommentPopup(comment.id)
                              }}
                              onMouseLeave={handleCommentMouseLeave}
                              style={{ pointerEvents: 'auto' }}
                            >
                              {reactions.map((reaction, index) => (
                                <motion.button
                                  key={reaction.label}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.15, delay: index * 0.03, ease: "easeOut" }}
                                  onClick={() => handleCommentReactionClick(comment.id, { feedId: feed.id, emoji: reaction.emoji, label: reaction.label })}
                                  className="w-10 h-10 flex items-center justify-center text-2xl rounded-md transition-all duration-200 hover:scale-125 hover:bg-accent active:scale-110 cursor-pointer"
                                  title={reaction.label!}
                                  whileTap={{ scale: 1.1 }}
                                >
                                  {reaction.emoji}
                                </motion.button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>


                        <IconButton
                          size="small"
                          onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                          className="text-slate-400 hover:text-white"
                          sx={{ padding: "4px" }}
                        >
                          <ReplyIcon sx={{ fontSize: 16, color: 'var(--text-primary)' }} />
                        </IconButton>
                      </div>

                      {/* Reply Input */}
                      {replyingTo === comment.id && (
                        <div className="mt-3 pl-0">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={commentText}
                              onChange={(e) => setCommentText(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleSubmitReply(comment.id)}
                              placeholder={`Reply to ${comment?.creator?.firstName}...`}
                              className="flex-1 bg-slate-700 text-white placeholder-slate-400 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                              autoFocus
                            />
                            <button
                              onClick={() => handleSubmitReply(comment.id)}
                              disabled={!commentText.trim()}
                              className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium px-3 py-2 rounded transition text-sm hover:cursor-pointer"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Level 1 Replies */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="mt-4 space-y-4 pl-8 border-l-2 border-slate-700">
                          {comment.replies.map((reply: CommentResponse) => (
                            <div key={reply.id}>
                              <div className="flex gap-3">
                                <Link to={`/users/${reply.creator?.uid}`}>
                                  <img className="w-7 h-7 rounded-full bg-slate-700 flex-shrink-0" src={reply.creator?.avatar ? reply.creator?.avatar.length > 0 ? reply.creator?.avatar : chibi : chibi} />
                                </Link>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 justify-between">
                                    <div className="flex items-center gap-2">
                                      <p className="text-white font-medium text-sm">{`${reply?.creator?.firstName} ${reply?.creator?.lastName}`}</p>
                                      <p className="text-slate-500 text-xs">{timeDistance(reply.createdDate)}</p>
                                    </div>
                                    <IconButton
                                      size="small"
                                      onClick={(e) => handleCommentMenuOpen(e, { id: reply.id, content: reply.content, uid: reply.creator?.uid })}
                                      className="text-slate-400 hover:text-white"
                                      sx={{ padding: "4px" }}
                                    >
                                      <MoreVertIcon sx={{ color: "var(--text-primary)" }} />
                                    </IconButton>
                                  </div>
                                  <p className="text-slate-300 text-sm mt-1 break-words">{reply.content}</p>

                                  {/* Reply button for level 1 */}
                                  <div className="flex items-center gap-2 mt-2 relative">
                                    {!reply.reactType
                                      ? <>
                                        <IconButton
                                          size="small"
                                          onClick={() => handleCommentReaction(reply.id, { feedId: feed.id, emoji: "👍", label: "LIKE" })}
                                          onMouseEnter={() => handleCommentMouseEnter(reply.id)}
                                          onMouseLeave={handleCommentMouseLeave}
                                          className="text-slate-400 hover:text-white transition-all duration-300 [&:hover_svg]:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                                          sx={{ padding: "4px" }}
                                        >
                                          <ThumbUpOffAltIcon sx={{ fontSize: 16, color: 'var(--text-primary)' }} />
                                        </IconButton>
                                      </>
                                      : <>
                                        <IconButton
                                          size="small"
                                          onClick={() => handleCommentReaction(reply.id, { feedId: feed.id, emoji: null, label: null })}
                                          onMouseEnter={() => handleCommentMouseEnter(reply.id)}
                                          onMouseLeave={handleCommentMouseLeave}
                                          className="transition-all duration-300 hover:scale-110"
                                          sx={{
                                            padding: "6px",
                                            '&:hover': {
                                              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))',
                                            }
                                          }}
                                        >
                                          <span className="text-base leading">
                                            {reactions.find(r => r.label === reply.reactType)?.emoji ?? '👍'}
                                          </span>
                                        </IconButton>
                                      </>}
                                    {reply.totalReactions > 0 && (
                                      <span className="text-xs text-slate-400 -ml-2">
                                        {reply.totalReactions}
                                      </span>
                                    )}

                                    {/* Reactions Popup for Level 1 Reply */}
                                    <AnimatePresence>
                                      {showCommentPopup === reply.id && (
                                        <motion.div
                                          className="absolute flex flex-row -top-10 left-0 z-50"
                                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                          animate={{ opacity: 1, y: 0, scale: 1 }}
                                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                          transition={{ duration: 0.2, ease: "easeOut" }}
                                          onMouseEnter={() => {
                                            if (commentLeaveTimerRef.current) { clearTimeout(commentLeaveTimerRef.current); commentLeaveTimerRef.current = null }
                                            setShowCommentPopup(reply.id)
                                          }}
                                          onMouseLeave={handleCommentMouseLeave}
                                          style={{ pointerEvents: 'auto' }}
                                        >
                                          {reactions.map((reaction, index) => (
                                            <motion.button
                                              key={reaction.label}
                                              initial={{ opacity: 0, scale: 0.8 }}
                                              animate={{ opacity: 1, scale: 1 }}
                                              transition={{ duration: 0.15, delay: index * 0.03, ease: "easeOut" }}
                                              onClick={() => handleCommentReactionClick(reply.id, { feedId: feed.id, emoji: reaction.emoji, label: reaction.label })}
                                              className="w-10 h-10 flex items-center justify-center text-2xl rounded-md transition-all duration-200 hover:scale-125 hover:bg-accent active:scale-110 cursor-pointer"
                                              title={reaction.label!}
                                              whileTap={{ scale: 1.1 }}
                                            >
                                              {reaction.emoji}
                                            </motion.button>
                                          ))}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>

                                    <IconButton
                                      size="small"
                                      onClick={() => setReplyingTo(replyingTo === reply.id ? null : reply.id)}
                                      className="text-slate-400 hover:text-white"
                                      sx={{ padding: "4px" }}
                                    >
                                      <ReplyIcon sx={{ fontSize: 16, color: 'var(--text-primary)' }} />
                                    </IconButton>
                                  </div>

                                  {/* Reply Input for level 1 */}
                                  {replyingTo === reply.id && (
                                    <div className="mt-3 pl-0">
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={commentText}
                                          onChange={(e) => setCommentText(e.target.value)}
                                          onKeyDown={(e) => e.key === "Enter" && handleSubmitReply(reply.id)}
                                          placeholder={`Reply to ${reply?.creator?.firstName}...`}
                                          className="flex-1 bg-slate-700 text-white placeholder-slate-400 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                                          autoFocus
                                        />
                                        <button
                                          onClick={() => handleSubmitReply(reply.id)}
                                          disabled={!commentText.trim()}
                                          className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-medium px-3 py-2 rounded transition text-sm hover:cursor-pointer"
                                        >
                                          Reply
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                  {/* Level 2 Replies (Sub-replies) */}
                                  {reply.replies && reply.replies.length > 0 && (
                                    <div className="mt-4 space-y-4 pl-6 border-l-2 border-slate-600">
                                      {reply.replies.map((subReply: CommentResponse) => (
                                        <div key={subReply.id} className="flex gap-3">
                                          <Link to={`/users/${subReply.creator?.uid}`}>
                                            <img className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0" src={subReply.creator?.avatar ? subReply.creator?.avatar.length > 0 ? subReply.creator?.avatar : chibi : chibi} />
                                          </Link>
                                          <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 justify-between">
                                              <div className="flex items-center gap-2">
                                                <p className="text-white font-medium text-sm">{`${subReply?.creator?.firstName} ${subReply?.creator?.lastName}`}</p>
                                                <p className="text-slate-500 text-xs">{timeDistance(subReply.createdDate)}</p>
                                              </div>
                                              <IconButton
                                                size="small"
                                                onClick={(e) => handleCommentMenuOpen(e, { id: subReply.id, content: subReply.content, uid: subReply.creator?.uid })}
                                                className="text-slate-400 hover:text-white"
                                                sx={{ padding: "4px" }}
                                              >
                                                <MoreVertIcon sx={{ color: "var(--text-primary)" }} />
                                              </IconButton>
                                            </div>
                                            <p className="text-slate-300 text-sm mt-1 break-words">{subReply.content}</p>

                                            <div className="flex items-center gap-2 mt-2 relative">
                                              {!subReply.reactType
                                                ? <>
                                                  <IconButton
                                                    size="small"
                                                    onClick={() => handleCommentReaction(subReply.id, { feedId: feed.id, emoji: "👍", label: "LIKE" })}
                                                    onMouseEnter={() => handleCommentMouseEnter(subReply.id)}
                                                    onMouseLeave={handleCommentMouseLeave}
                                                    className="text-slate-400 hover:text-white transition-all duration-300 [&:hover_svg]:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                                                    sx={{ padding: "4px" }}
                                                  >
                                                    <ThumbUpOffAltIcon sx={{ fontSize: 16, color: 'var(--text-primary)' }} />
                                                  </IconButton>
                                                </>
                                                : <>
                                                  <IconButton
                                                    size="small"
                                                    onClick={() => handleCommentReaction(subReply.id, { feedId: feed.id, emoji: null, label: null })}
                                                    onMouseEnter={() => handleCommentMouseEnter(subReply.id)}
                                                    onMouseLeave={handleCommentMouseLeave}
                                                    className="transition-all duration-300 hover:scale-110"
                                                    sx={{
                                                      padding: "6px",
                                                      '&:hover': {
                                                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))',
                                                      }
                                                    }}
                                                  >
                                                    <span className="text-base leading">
                                                      {reactions.find(r => r.label === subReply.reactType)?.emoji ?? '👍'}
                                                    </span>
                                                  </IconButton>
                                                </>}
                                              {subReply.totalReactions > 0 && (
                                                <span className="text-xs text-slate-400 -ml-2">
                                                  {subReply.totalReactions}
                                                </span>
                                              )}

                                              {/* Reactions Popup for Level 2 Reply */}
                                              <AnimatePresence>
                                                {showCommentPopup === subReply.id && (
                                                  <motion.div
                                                    className="absolute flex flex-row -top-10 left-0 z-50"
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                                    onMouseEnter={() => {
                                                      if (commentLeaveTimerRef.current) { clearTimeout(commentLeaveTimerRef.current); commentLeaveTimerRef.current = null }
                                                      setShowCommentPopup(subReply.id)
                                                    }}
                                                    onMouseLeave={handleCommentMouseLeave}
                                                    style={{ pointerEvents: 'auto' }}
                                                  >
                                                    {reactions.map((reaction, index) => (
                                                      <motion.button
                                                        key={reaction.label}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ duration: 0.15, delay: index * 0.03, ease: "easeOut" }}
                                                        onClick={() => handleCommentReactionClick(subReply.id, { feedId: feed.id, emoji: reaction.emoji, label: reaction.label })}
                                                        className="w-10 h-10 flex items-center justify-center text-2xl rounded-md transition-all duration-200 hover:scale-125 hover:bg-accent active:scale-110 cursor-pointer"
                                                        title={reaction.label!}
                                                        whileTap={{ scale: 1.1 }}
                                                      >
                                                        {reaction.emoji}
                                                      </motion.button>
                                                    ))}
                                                  </motion.div>
                                                )}
                                              </AnimatePresence>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))

          }
        </div>

        {selectedComment?.uid &&

          <Menu
            anchorEl={commentAnchorEl}
            open={Boolean(commentAnchorEl)}
            onClose={handleCommentMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            slotProps={{
              paper: {
                sx: {
                  backgroundColor: "#1e293b",
                  borderRadius: "8px",
                  border: "1px solid #334155",
                },
              },
            }}
          >
            {userInfo?.uid === selectedComment?.uid &&

              <div>
                <MenuItem
                  onClick={() => handleCommentMenuAction("Edit")}
                  sx={{
                    color: "#e2e8f0",
                    "&:hover": { backgroundColor: "#334155" },
                  }}
                >
                  Edit
                </MenuItem>
                <MenuItem
                  onClick={() => handleCommentMenuAction("Delete")}
                  sx={{
                    color: "#e2e8f0",
                    "&:hover": { backgroundColor: "#334155" },
                  }}
                >
                  Delete
                </MenuItem>
              </div>
            }

            {userInfo?.uid !== selectedComment?.uid &&

              <MenuItem
                onClick={() => handleCommentMenuAction("Report")}
                sx={{
                  color: "#ef4444",
                  "&:hover": { backgroundColor: "#334155" },
                }}
              >
                Report
              </MenuItem>

            }
          </Menu>

        }

      </div>

      <CreateFeedModal type={createFeedType} open={createFeedOpen} onClose={() => setCreateFeedOpen(false)} feed={selectedFeed} getFeeds={() => getFeeds?.() ?? (() => { })} />
      <FeedReportDialog open={isReportDialogOpen} onOpenChange={setReportDialogOpen} feedId={selectedFeed?.id} commentId={selectedComment?.id} reportType={reportType} />

      {/* Delete feed confirm dialog */}
      <Dialog open={isFeedDeletionOpen} onClose={() => setIsFeedDeletionOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: "var(--background-primary)",
            color: "white",
            paddingBottom: "1rem",
            paddingRight: "0.5rem",
            borderRadius: "1rem"
          },
        }}
      >
        <DialogTitle className="font-semibold text-white">Confirm Delete</DialogTitle>

        <DialogContent>
          <p className="">
            Are you sure you want to delete this feed? This action cannot be undone.
          </p>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setIsFeedDeletionOpen(false)}>Cancel</Button>
          <Button color="error" onClick={() => handleDeletionConfirm()} variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

    </div>
  );
}
