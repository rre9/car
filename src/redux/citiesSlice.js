import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	// selectedCities: [],
	selectedCities: JSON.parse(localStorage.getItem('selectedCity')) || [], // استرجاع المدينة من localStorage
};

export const citiesSlice = createSlice({
	name: 'cities', // تحديد اسم السلايس (Slice) عشان نقدر نستدعيه داخل Redux
	initialState, // تحديد الحالة الابتدائية اللي عرفناها فوق
	reducers: {
		// هنا نكتب الدوال اللي تعدل البيانات داخل الـ Redux Store
		setSelectedCities: (state, action) => {
			// دالة تحديث بيانات `selectedCities`
			state.selectedCities = action.payload; // تحديث المدن المختارة بالبيانات اللي تجينا من `action.payload`
			localStorage.setItem('selectedCity', JSON.stringify(action.payload)); // حفظ في localStorage
		},
	},
});

export const { setSelectedCities } = citiesSlice.actions;
export const selectCities = (state) => state.cities.selectedCities;
export default citiesSlice.reducer;
