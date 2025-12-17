"use client"

import { useEffect, useState } from "react"
import { Box, Button, Typography, Paper, Dialog, DialogContent, Avatar, DialogTitle, IconButton } from "@mui/material"
import { Add } from "@mui/icons-material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import type { UserResponse } from "../../../types/dto/user.dto"
import { feedService } from "../../../features/social-network/apis/feed.service"
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

import '../../../components/SocialComponents/ReuseComps/custom/buttons/BWGlowButton.css'

const SuggestionPeople = () => {

    // Suggestion user list
    const [users, setUsers] = useState<UserResponse[]>([])
    const [isMoreUsersShowed, setIsMoreUsersShowed] = useState<boolean>(false)

    /** userEffect renders */

    useEffect(() => {

        (async () => {

            try {
                const res = await feedService.getSuggestionUsers()
                console.log(res)

                if (res.data)
                    setUsers(res.data)
            } catch (error) {
                console.log("Error get user: ", error)
            }

        })()

    }, [])

    /** */

    //Handle add friend
    const addFriend = async (userId: string) => {
        try {

            await feedService.requestFriend(userId);
            setUsers(prev =>
                prev.map(u =>
                    u.uid === userId
                        ? { ...u, friendRequest: true }
                        : u
                )
            );


        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Box className="w-full max-w-md">
            <Typography
                className="text-white text-2xl font-bold"
                variant="h6"
                sx={{
                    marginBottom: "1rem"
                }}
            >Suggestion People</Typography>

            <Box className="flex flex-col gap-6">
                {users.length <= 0
                    ?
                    <div className="bg-gray-950 flex items-center justify-center p-4">
                        <div className="w-full max-w-sm space-y-4">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="bg-gray-900 rounded-2xl p-4 border border-gray-800"
                                >
                                    <div className="flex items-center justify-between">
                                        {/* Left side: Avatar and Name */}
                                        <div className="flex items-center gap-4">
                                            {/* Avatar Skeleton */}
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>

                                            {/* Name Skeleton */}
                                            <div className="w-24 h-5 rounded-lg bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>
                                        </div>

                                        {/* Right side: ADD Button Skeleton */}
                                        <div className="w-20 h-9 rounded-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    :
                    users.slice(0, 3).map((person) => (
                        <Link to="/account/profile" key={person.id} style={{ textDecoration: 'none' }}>
                            <Paper
                                className="bg-gray-900 border border-gray-700 p-4 flex items-center justify-between hover:border-gray-600 transition-colors"
                                sx={{
                                    borderRadius: '1rem',
                                    backgroundColor: 'var(--background-primary)'
                                }}
                            >
                                <Box className="flex items-center gap-4">
                                    <img
                                        src={person.avatar || chibi}
                                        alt={'avatar'}
                                        className="w-14 h-14 rounded-full object-cover"
                                    />

                                    <Box className="flex flex-col gap-2">
                                        <Typography className="text-white font-semibold">{`${person.firstName} ${person.lastName}`}</Typography>
                                        <Button
                                            disabled={person.friendRequest}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                addFriend(person.uid);
                                            }}
                                            variant="outlined"
                                            size="small"
                                            startIcon={<Add />}
                                            className="text-white border-white hover:bg-gray-800 max-w-fit mt-1"
                                            sx={{
                                                backgroundColor: 'transparent',
                                                borderColor: 'var(--text-primary)',
                                                color: 'var(--text-primary)',
                                                borderRadius: '2.25rem',
                                                '&.Mui-disabled': {
                                                    borderColor: 'var(--inside-card-bg)',
                                                    color: 'var(--inside-card-bg)',
                                                    cursor: 'not-allowed',
                                                    opacity: 1,
                                                },
                                            }}
                                        >
                                            {person.friendRequest ? 'Sent' : 'Add'}
                                        </Button>
                                    </Box>
                                </Box>
                            </Paper>
                        </Link>
                    ))}

                {/* <Button
                    fullWidth
                    variant="outlined"
                    className="text-white border-gray-700 hover:border-gray-600 hover:bg-gray-800 text-base py-2"
                    onClick={() => {
                        if (users.length > 0)
                            setIsMoreUsersShowed(true)
                    }}
                    sx={{
                        backgroundColor: 'transparent',
                        borderColor: 'var(--text-primary)',
                        color: 'var(--text-primary)',
                        borderRadius: '2.25rem',
                    }}
                >
                    More People
                </Button> */}

                <button type="button" className="btn"
                    onClick={() => {
                        if (users.length > 0)
                            setIsMoreUsersShowed(true)
                    }}
                >
                    <strong>MORE PEOPLE</strong>
                    <div id="container-stars">
                        <div id="stars"></div>
                    </div>

                    <div id="glow">
                        <div className="circle"></div>
                        <div className="circle"></div>
                    </div>
                </button>

            </Box>

            <Dialog open={isMoreUsersShowed} onClose={() => setIsMoreUsersShowed(false)} fullWidth maxWidth="sm"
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
                <DialogTitle className="flex justify-between items-center">
                    Suggestion Users
                    <IconButton size="small" className="text-slate-400 hover:text-white" onClick={() => setIsMoreUsersShowed(false)}>
                        <CloseRoundedIcon sx={{ color: 'var(--text-primary)' }} />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <div className="grid grid-cols-2 gap-4">
                        {users.map((user) => (
                            <div key={user.id}
                                className="flex items-center justify-between p-3 rounded-xl bg-(--inside-card-bg) 
                                    border-2 border-transparent hover:border-[#4477CE] 
                                    hover:shadow-[0_0_15px_rgba(58,124,165,0.5)]"
                            >
                                <Link to={`/account/profile`} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-3 flex-1"
                                >
                                    <Avatar src={user.avatar || chibi} alt={'avatar'} />
                                    <span className="font-medium">{user.firstName} {user.lastName}</span>
                                </Link>

                                <Button variant="contained" size="small" disabled={user.friendRequest}
                                    className="px-8 py-3 bg-[#3a7ca5] hover:bg-[#2d6186] text-white font-semibold rounded-full transition-colors uppercase text-sm"
                                    onClick={() => addFriend(user.uid)}
                                >
                                    {user.friendRequest ? 'Sent' : 'Add'}
                                </Button>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>

        </Box>
    )
}

export default SuggestionPeople
