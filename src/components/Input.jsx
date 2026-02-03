/* eslint-disable react/prop-types */
import styles from '../styles/input.module.css';

function Input({
	width,
	optional,
	title,
	type,
	placeholder,
	isrequired = true,
}) {
	const isMobile = window.innerWidth <= 768;
	return (
		<div
			className={styles.box}
			style={{
				width: isMobile ? '100%' : width,
			}}
		>
			<label>
				{title} <span>{optional}</span>
			</label>
			<input
				type={type}
				required={isrequired}
				placeholder={placeholder}
				onFocus={(e) => (e.target.style.border = '4px solid orangered')}
				onBlur={(e) => (e.target.style.border = '2px solid lightgrey')}
			/>
		</div>
	);
}

export default Input;
