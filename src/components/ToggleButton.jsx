/* eslint-disable react/prop-types */

function ToggleButton({ selectedToggles, handleToggleChange }) {
	return (
		<div className='container'>
			<input
				type='checkbox'
				// id='check'
				checked={selectedToggles}
				onChange={handleToggleChange} // ✅ تفعيل التغيير من الخارج
				style={{ display: 'none' }}
			/>

			<label
				htmlFor='check'
				className='btn'
				style={{
					display: 'inline-block',
					width: '50px',
					height: '25px',
					background: selectedToggles ? 'green' : 'gray',
					borderRadius: '25px',
					cursor: 'pointer',
					position: 'relative',
					transition: '0.3s',
				}}
			>
				<span
					style={{
						display: 'block',
						width: '20px',
						height: '20px',
						background: '#fff',
						borderRadius: '50%',
						position: 'absolute',
						top: '50%',
						left: selectedToggles ? '27px' : '3px',
						transform: 'translateY(-50%)',
						transition: '0.3s',
					}}
				></span>
			</label>
		</div>
	);
}

export default ToggleButton;
