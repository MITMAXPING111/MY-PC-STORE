import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-lg mx-auto">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Rất tiếc! Đã có lỗi xảy ra.</h1>
            <p className="text-gray-700 mb-4">Ứng dụng đã gặp phải một sự cố không mong muốn. Vui lòng thử tải lại trang.</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Tải lại trang
            </button>
            {this.state.error && (
              <details className="mt-6 text-left bg-gray-50 p-4 rounded">
                <summary className="cursor-pointer font-medium text-gray-600">Chi tiết lỗi</summary>
                <pre className="mt-2 text-sm text-red-500 whitespace-pre-wrap break-all">
                  {this.state.error.toString()}
                  <br />
                  {this.state.error.stack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

