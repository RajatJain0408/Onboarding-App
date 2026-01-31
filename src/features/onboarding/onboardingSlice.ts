import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const savedState = JSON.parse(localStorage.getItem("onboarding") || "{}");

const initialState = {
    step: savedState.step || 1,
    profile: savedState.profile || {},
    songs: savedState.songs || [],
    payment: savedState.payment || {},
    completed: savedState.completed || false,
};

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState,
    reducers: {
        saveStep(state, action: PayloadAction<number>) {
            state.step = action.payload;
            localStorage.setItem("onboarding", JSON.stringify(state));
        },
        saveProfile(state, action) {
            state.profile = action.payload;
            state.step = 2;
            localStorage.setItem("onboarding", JSON.stringify(state));
        },
        saveSongs(state, action) {
            state.songs = action.payload;
            state.step = 3;
            localStorage.setItem("onboarding", JSON.stringify(state));
        },
        savePayment(state, action) {
            state.payment = action.payload;
            state.step = 4;
            localStorage.setItem("onboarding", JSON.stringify(state));
        },
        completeOnboarding(state) {
            state.completed = true;
            localStorage.setItem("onboarding", JSON.stringify(state));
        },
    },
});

export const {
    saveProfile,
    saveSongs,
    savePayment,
    completeOnboarding,
    saveStep,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
