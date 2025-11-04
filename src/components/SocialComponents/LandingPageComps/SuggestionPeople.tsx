"use client"

import { useState } from "react"
import { Box, Button, Typography, Paper } from "@mui/material"
import { Add } from "@mui/icons-material"
import chibi from "../../../assets/images/chibi.jpg"
import { Link } from "react-router-dom"

interface Person {
    id: number
    name: string
    image: string
}

const SuggestionPeople = () => {
    const [people] = useState<Person[]>([
        {
            id: 1,
            name: "Cristiano Ronaldo",
            image: chibi,
        },
        {
            id: 2,
            name: "Cristiano Ronaldo",
            image: chibi,
        },
        {
            id: 3,
            name: "Cristiano Ronaldo",
            image: chibi,
        },
    ])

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
                {people.map((person) => (
                    <Paper
                        key={person.id}
                        className="bg-gray-900 border border-gray-700 p-4 flex items-center justify-between hover:border-gray-600 transition-colors"
                        sx={{
                            borderRadius: '1rem',
                            backgroundColor: 'var(--background-primary)'
                        }}
                    >
                        <Box className="flex items-center gap-4">
                            <Link to="/">
                                <img
                                src={person.image || "/placeholder.svg"}
                                alt={person.name}
                                className="w-14 h-14 rounded-full object-cover"
                            />
                            </Link>

                            <Box className="flex flex-col gap-2">
                                <Link to="/"><Typography className="text-white font-semibold">{person.name}</Typography></Link>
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
        </Box>
    )
}

export default SuggestionPeople
