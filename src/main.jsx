// import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import './styles/global.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import DateContext from './context/DateContext.jsx';
import { TotalPriceProvider } from './context/TotalContext.jsx';
import { CarProvider } from './context/CarContext.jsx';

createRoot(document.getElementById('root')).render(
	// <StrictMode>
	<Provider store={store}>
		<CarProvider>
			<DateContext>
				<TotalPriceProvider>
					<App />
				</TotalPriceProvider>
			</DateContext>
		</CarProvider>
	</Provider>
	// </StrictMode>
);
