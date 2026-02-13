import React from 'react';

// This is the Higher-Order Component
export default function withLoading(Component) {
	return function WithLoadingComponent({ isLoading, ...props }) {
		if (isLoading) {
			return <div>Loading...</div>;
		}
		return <Component {...props} />;
	};
}