import React from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader";
import AnimatedBG from "./AnimatedBG";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            loading: false,
            errorInfo: null,
            currentPath: "",
        };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("Error caught by ErrorBoundary:", error, info);

        const currentPath = window.location.pathname;

        this.setState(
            { loading: true, hasError: true, errorInfo: info.componentStack, currentPath },
            () => {
                setTimeout(() => {
                    this.setState({ loading: false });
                }, 500);
            }
        );
    }

    gotodashboard = () => {
        this.setState({ hasError: false, errorInfo: null, currentPath: "" }, () => {
            window.location.href = "/dashboard";
        });
    };

    render() {
        if (this.state.loading) {
            return <Loader />;
        }

        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center h-screen text-center bg-gray-50">
                    <AnimatedBG />
                    <h1 className="text-3xl font-bold text-red-600 mb-4 z-10">
                        Oops! Something went wrong 🙄
                    </h1>
                    <p className="text-white font-semibold mb-2 z-10">
                        Error occurred at:{this.state.currentPath}
                        {/* <span className="font-bold">{this.state.currentPath}</span> */}
                    </p>

                    {this.state.errorInfo && (
                        <pre className="text-left bg-gray-800 text-white p-4 cursor-pointer rounded z-10 max-h-[100%] overflow-auto w-11/12 md:w-2/3">
                            {this.state.errorInfo}
                        </pre>
                    )}

                    <Link
                        onClick={this.gotodashboard}
                        className="mt-5 font-semibold px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition z-10"
                    >
                        Go to Dashboard
                    </Link>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
