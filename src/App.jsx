import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cars from './pages/Cars';
import Packages from './pages/Packages';
import BookingOptions from './pages/BookingOptions';
import ReviewBookings from './pages/ReviewBookings';
import CarDetils from './pages/CarDetils';
import BookingConfirmation from './pages/BookingConfirmation';


function App() {
	return (
		<Router>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/cars' element={<Cars />} />
				<Route path='/packages' element={<Packages />} />
				<Route path='/bookings' element={<BookingOptions />} />
				<Route path='/reviews' element={<ReviewBookings />} />
				<Route path='/cardetails' element={<CarDetils />} />
				<Route path="/" element={<ReviewBookings />} />
        <Route path="/confirmation" element={<BookingConfirmation />} />
			</Routes>
		</Router>
	);
}

export default App;
