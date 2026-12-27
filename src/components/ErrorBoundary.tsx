import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E4E4E7] p-8 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#18181B]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
              We hit an unexpected issue rendering this view. Refresh the page to continue browsing courses.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-5 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
