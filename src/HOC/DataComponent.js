import React, { useState, useEffect } from 'react';
import withLoading from './WithLoading';

function DataComponent({ data }) {
	return <div>Data: {data}</div>;
}

const DataWithLoading = withLoading(DataComponent);

const ShowDataComponent = () => {
	const [isLoading, setIsLoading] = useState(true);
	const [data, setData] = useState(null);

	useEffect(() => {
		// Simulating a data fetch
		setTimeout(() => {
			setData('Hello, this is the fetched data!');
			setIsLoading(false);
		}, 2000); // Simulate a 2-second delay
	}, []);

	return (
		<div>
			<h1>Higher-Order Component Example</h1>
			<DataWithLoading isLoading={isLoading} data={data} />
		</div>
	);
}

export default ShowDataComponent;