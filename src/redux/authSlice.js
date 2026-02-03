import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	user: JSON.parse(localStorage.getItem('user')) || null, // استرجاع بيانات المستخدم أو تعيينها بـ null
};

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		loginSuccess: (state, action) => {
			state.user = action.payload;
			localStorage.setItem('user', JSON.stringify(action.payload)); // حفظ البيانات في localStorage
		},
		logout: (state) => {
			state.user = null;
			localStorage.removeItem('user'); // حذف البيانات عند تسجيل الخروج
		},
	},
});

export const { loginSuccess, logout } = authSlice.actions;
export const selectUser = (state) => state.auth.user;
export default authSlice.reducer;
