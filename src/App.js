import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CounterComponent from './Counter';
import Home from './Home';
import Navbar from './Navbar';
import CounterWithInterval from './CounterWithInterval';
import ShowDataComponent from './HOC/DataComponent';
import Todo from './Todo/Todo';
import TodoNew from './Todo/TodoNew';

const App = () => {
	return (
		<div style={{ padding: '20px' }}>
			<ErrorBoundary>
				<BrowserRouter>
					<div style={{ padding: '20px' }}>
						{/* Navigation bar */}
						<Navbar />

						{/* Define routes */}
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/counter" element={<CounterComponent />} />
							<Route path="/increment" element={<CounterWithInterval />} />
							<Route path="/hoc" element={<ShowDataComponent />} />
							<Route path="/todo" element={<Todo />} />
							<Route path="/todonew" element={<TodoNew />} />
							{/* Optional: 404 route */}
							<Route path="*" element={<h2>404 - Page Not Found</h2>} />
						</Routes>
					</div>
				</BrowserRouter>
			</ErrorBoundary>
		</div>
	);
};

export default App;
