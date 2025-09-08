import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

const CrashReportUI: React.FC<{ error: Error; errorInfo: ErrorInfo | null }> = ({ error, errorInfo }) => {
  const reportDetails = `
--- CRASH REPORT ---
Timestamp: ${new Date().toISOString()}
Error: ${error.message}

--- STACK TRACE ---
${error.stack}

--- COMPONENT STACK ---
${errorInfo?.componentStack || 'Not available'}
  `.trim();

  const handleExport = () => {
    const blob = new Blob([reportDetails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'crash.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-gray-800 p-8 rounded-2xl shadow-lg border border-red-700/50">
        <div className="flex items-center space-x-4 mb-6">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <h1 className="text-3xl font-bold text-red-400">Oops! Something went wrong.</h1>
            <p className="text-gray-400 mt-1">The application has encountered a critical error and cannot continue.</p>
          </div>
        </div>
        
        <div>
          <label htmlFor="crash-details" className="text-sm font-semibold text-gray-300">Error Details</label>
          <textarea
            id="crash-details"
            readOnly
            value={reportDetails}
            className="w-full h-48 mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-400 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-yellow-400"
          >
            Export Crash Report
          </button>
          <button
            onClick={handleReload}
            className="w-full flex items-center justify-center bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-400"
          >
            Reload Application
          </button>
        </div>
      </div>
    </div>
  );
};

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  public render() {
    if (this.state.hasError && this.state.error) {
      return <CrashReportUI error={this.state.error} errorInfo={this.state.errorInfo} />;
    }

    return this.props.children;
  }
}