import React, { Component } from 'react';

// Class-based ErrorBoundary component
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Caught error:", error, errorInfo);
        // Add custom logging logic here if needed
    }

    resetError = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                    <h1>Oops! Something went wrong.</h1>
                    <p>{this.state.error?.message || 'Unknown error'}</p>
                    <button onClick={this.resetError}>Try Again</button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;