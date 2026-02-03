/* eslint-disable react/prop-types */
import FooterPackages from '../components/common/FooterPakages';
import Navbar from '../components/layout/Navbar';
function Layout({ children }) {
	return (
		<div style={{ position: 'relative' }}>
			<Navbar backgroundColor={'#000'} />
			{children}
			<FooterPackages />
		</div>
	);
}

export default Layout;
