import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-6 text-red-500">
            <AlertTriangle size={40} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            Something went wrong.
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
            We apologize for the inconvenience. Please try reloading the page to restore functionality.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="relative overflow-hidden font-bold py-3 px-6 rounded-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 group tracking-wide hover:-translate-y-1 hover:scale-[1.03] bg-gradient-to-br from-royal-900 via-royal-800 to-royal-900 text-white shadow-lg shadow-royal-900/20 hover:shadow-xl hover:shadow-royal-900/30 border border-royal-700/50"
          >
            <RefreshCcw size={18} />
            <span>Reload Application</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;