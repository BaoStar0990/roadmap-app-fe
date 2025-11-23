import { createSlice, type PayloadAction } from "@reduxjs/toolkit"


interface FeedDetailOpenState {
    isOpen: boolean
}

const initialState: FeedDetailOpenState = {
    isOpen: false
}

const feedDetailSlice = createSlice({
    name: 'checkOpen',
    initialState,
    reducers: {
        setOpen: (state, action: PayloadAction<boolean>) => {state.isOpen = action.payload}
    }
})

export const { setOpen } = feedDetailSlice.actions
export default feedDetailSlice.reducer