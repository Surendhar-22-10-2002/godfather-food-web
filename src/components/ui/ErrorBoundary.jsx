import { Component } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('The Godfather Food UI error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="surface-forest flex min-h-[70svh] items-center justify-center px-5 py-20">
          <div className="max-w-lg text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
              <AlertTriangle size={24} aria-hidden="true" />
            </span>
            <p className="eyebrow eyebrow-light mt-6 justify-center">Something went wrong</p>
            <h1 className="mt-4 text-4xl sm:text-5xl">We dropped a plate.</h1>
            <p className="mt-4 text-cream/75">
              An unexpected error interrupted this page. Your cart is saved on this device — please try again, or call us on{' '}
              <a href="tel:+441377272632" className="font-semibold text-gold-light underline">
                01377 272 632
              </a>
              .
            </p>
            <button type="button" className="btn btn-gold mt-7" onClick={() => window.location.reload()}>
              <RefreshCw size={16} aria-hidden="true" />
              Reload the page
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
