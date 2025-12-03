"use client"

import { useEffect, useState } from "react"
import { Box, Button, Typography, Paper, Dialog, DialogContent, Avatar, DialogTitle, IconButton } from "@mui/material"
import { Add } from "@mui/icons-material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"
import type { UserResponse } from "../../../types/dto/user.dto"
import { feedService } from "../../../features/social-network/apis/feed.service"
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const SuggestionPeople = () => {

    // Suggestion user list
    const [users, setUsers] = useState<UserResponse[]>([])
    const [isMoreUsersShowed, setIsMoreUsersShowed] = useState<boolean>(false)

    /** userEffect renders */

    useEffect(() => {

        (async () => {

            try {
                const res = await feedService.getSuggestionUsers()
                // console.log(res)

                if (res.data)
                    setUsers(res.data)
            } catch (error) {
                console.log("Error get user: ", error)
            }

        })()

    }, [])

    /** */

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
                {users.slice(0, 3).map((person) => (
                    <Paper
                        key={person.id}
                        className="bg-gray-900 border border-gray-700 p-4 flex items-center justify-between hover:border-gray-600 transition-colors"
                        sx={{
                            borderRadius: '1rem',
                            backgroundColor: 'var(--background-primary)'
                        }}
                    >
                        <Box className="flex items-center gap-4">
                            <Link to="/account/profile">
                                <img
                                    src={person.avatar || chibi}
                                    alt={'avatar'}
                                    className="w-14 h-14 rounded-full object-cover"
                                />
                            </Link>

                            <Box className="flex flex-col gap-2">
                                <Link to="/account/profile"><Typography className="text-white font-semibold">{`${person.firstName} ${person.lastName}`}</Typography></Link>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    startIcon={<Add />}
                                    className="text-white border-white hover:bg-gray-800 max-w-fit mt-1"
                                    sx={{
                                        backgroundColor: 'transparent',
                                        borderColor: 'var(--text-primary)',
                                        color: 'var(--text-primary)',
                                        borderRadius: '2.25rem',
                                    }}
                                >
                                    Add
                                </Button>
                            </Box>

                        </Box>
                    </Paper>
                ))}

                <Button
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
                </Button>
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
                    User List
                    <IconButton size="small" className="text-slate-400 hover:text-white" onClick={() => setIsMoreUsersShowed(false)}>
                        <CloseRoundedIcon sx={{ color: 'var(--text-primary)' }}/>
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <div className="grid grid-cols-2 gap-4">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="flex items-center justify-between p-3 rounded-xl bg-(--border-color)"
                            >
                                <div className="flex items-center gap-3">
                                    <Avatar src={user.avatar || chibi} alt={'avatar'} />
                                    <span className="font-medium">{user.firstName}</span>
                                </div>

                                <Button variant="contained" size="small">
                                    Add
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
