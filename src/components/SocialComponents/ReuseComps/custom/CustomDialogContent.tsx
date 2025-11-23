import { DialogContent, styled } from "@mui/material";

export const CustomDialogContent = styled(DialogContent)(() => ({
    '&::-webkit-scrollbar': { width: '6px' },
    '&::-webkit-scrollbar-thumb': { background: '#aaa', borderRadius: '0.25rem' },
    '&:hover::-webkit-scrollbar-thumb': { background: '#aaa' },
}));