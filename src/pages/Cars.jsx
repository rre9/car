import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { selectCities } from '../redux/citiesSlice';
import styles from '../styles/Cars.module.css';
import { carsData } from './constatnt/constant';
import FooterCar from '../components/common/ShowCar';
import Select from 'react-select';
import CarGroup from '../components/CarGroup';
import FooterPackages from '../components/common/FooterPakages';

const customStyles = {
	control: (provided, state) => ({
		...provided,
		padding: '1px',
		fontSize: '14px',
		border: 'none',
		borderRadius: '50px',
		backgroundColor: '#f8f9f8',
		cursor: 'pointer',
		color: 'black',
		boxShadow: state.isFocused ? 'none' : provided.boxShadow,
		'&:hover': {
			backgroundColor: 'lightgrey',
		},
	}),

	placeholder: (provided) => ({
		...provided,
		color: 'black',
	}),
};

const Cars = () => {
	const selectedCities = useSelector(selectCities);
	const [cars, setCars] = useState([]);
	const [carsShowing, setCarsShowing] = useState([]);
	const [selectCity, SetSelectCity] = useState('');

	const [sort, setSort] = useState({
		by: '',
		vehicleType: '',
		gearshift: '',
		passengers: '',
	});
	const [options, setOptions] = useState({
		vehicleType: [],
		gearshift: [],
		passengers: [],
	});
	useEffect(() => {
		if (selectedCities.length > 0) {
			SetSelectCity(selectedCities[selectedCities.length - 1]);
		}
	}, [selectedCities]);

	useEffect(() => {
		const filteredCars = carsData?.filter((car) =>
			selectedCities.includes(car.city)
		);

		setCars(filteredCars);
		setCarsShowing(filteredCars);
	}, [selectedCities]);

	useEffect(() => {
		function sortsOptionsFilter(opID) {
			let optionsFiltered = [];
			if (opID === 'name') {
				optionsFiltered = cars?.map((c) => {
					return {
						value: c[opID].split(' ')[0],
						label: c[opID].split(' ')[0],
					};
				});
			} else {
				optionsFiltered = cars?.map((c) => {
					return { value: c[opID], label: c[opID] };
				});
			}

			let have = [];
			const filteredOptions = optionsFiltered?.filter((o) => {
				if (!have.includes(o.value)) {
					have.push(o.value);
					return true;
				}
				return false;
			});
			return filteredOptions.length > 0 ? filteredOptions : [];
		}

		setOptions({
			vehicleType: sortsOptionsFilter('name'),
			gearshift: sortsOptionsFilter('type'),
			passengers: sortsOptionsFilter('countuser'),
		});
	}, [cars]);

	useEffect(() => {
		if (cars.length > 0) {
			localStorage.setItem('carsData', JSON.stringify(cars));
		}
	}, [cars]);

	useEffect(() => {
		const storedCars = localStorage.getItem('carsData');
		if (storedCars) {
			setCars(JSON.parse(storedCars));
			setCarsShowing(JSON.parse(storedCars));
		} else {
			const filteredCars = carsData?.filter((car) =>
				selectedCities.includes(car.city)
			);
			setCars(filteredCars);
			setCarsShowing(filteredCars);
		}
	}, [selectedCities]);

	const detailsRef = useRef(null);

	// const scrollToDetails = () => {
	// 	detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
	// };

	function handleSort() {
		if (
			sort.by === '' &&
			sort.vehicleType === '' &&
			sort.gearshift === '' &&
			sort.passengers === ''
		) {
			setCars(cars);
			return;
		}

		const vehicleTypeSortedCars =
			sort.vehicleType === ''
				? cars
				: [...cars].filter((c) => c.name.split(' ')[0] === sort.vehicleType);

		const gearshiftSortedCars =
			sort.gearshift === ''
				? vehicleTypeSortedCars
				: [...vehicleTypeSortedCars].filter((c) => c.type === sort.gearshift);

		const passengersSortedCars =
			sort.passengers === ''
				? gearshiftSortedCars
				: [...gearshiftSortedCars].filter(
						(c) => c.countuser === sort.passengers
				  );

		const priceSortedCars =
			sort.by === ''
				? passengersSortedCars
				: [...passengersSortedCars].sort((a, b) =>
						sort.by === 'LTH' ? b.price - a.price : a.price - b.price
				  );

		setCarsShowing(priceSortedCars);
	}
	useEffect(() => {
		// ما نشتغل إلا إذا فيه سيارات جاهزة
		if (cars.length === 0) return;

		handleSort(); // ← نستخدم نفس الدالة المعرفة تحت
	}, [sort, cars]);
	  
	  return (
		<>
		  <FooterCar selectCity={selectCity} />
	  
		  {/* sorts */}
		  <div className={styles.header}>
			<div className={styles.grayline}></div>
			<div className={styles.filtersRow}>
			  <Select
				styles={customStyles}
				menuPortalTarget={document.body}
				options={[
				  { value: 'LTH', label: 'Price Low to High' },
				  { value: 'HTL', label: 'Price High to Low' },
				]}
				value={sort.by}
				onChange={(e) => {
				  setSort({ ...sort, by: e.value });
				  handleSort();
				}}
				placeholder='Sort by'
			  />
			  <Select
				styles={customStyles}
				menuPortalTarget={document.body}
				options={options.vehicleType}
				value={sort.vehicleType}
				onChange={(e) => {
				  setSort({ ...sort, vehicleType: e.value });
				}}
				placeholder='Vehicle Type'
			  />
			  <Select
				styles={customStyles}
				menuPortalTarget={document.body}
				options={options.gearshift}
				value={sort.gearshift}
				onChange={(e) => {
				  setSort({ ...sort, gearshift: e.value });
				  handleSort();
				}}
				placeholder='Gearshift'
			  />
			  <Select
				styles={customStyles}
				menuPortalTarget={document.body}
				options={options.passengers}
				value={sort.passengers}
				onChange={(e) => {
				  setSort({ ...sort, passengers: e.value });
				  handleSort();
				}}
				placeholder='Passengers'
			  />
			  <button
				onClick={() => {
				  setSort({
					by: '',
					vehicleType: '',
					gearshift: '',
					passengers: '',
				  });
				  setCarsShowing(cars);
				}}
				className={styles.sortButton}
			  >
				remove filters
			  </button>
			</div>
		  </div>
	  
		  <CarGroup detailsRef={detailsRef} carsShowing={carsShowing} />
		  <FooterPackages />
		</>
	  );
};

export default Cars;
