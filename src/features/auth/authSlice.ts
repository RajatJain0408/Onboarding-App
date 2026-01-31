import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    isAuthenticated: JSON.parse(localStorage.getItem("auth") || "false"),
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess(state) {
            state.isAuthenticated = true;
            localStorage.setItem("auth", "true");
        },
        logout(state) {
            state.isAuthenticated = false;
            localStorage.clear();
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
