import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <div className="panel">
            <div className="overline">Something went wrong</div>
            <h1>We hit an unexpected bump.</h1>
            <p>
              Your habits and goals are safely stored in your browser. Reload to continue.
            </p>
            <button type="button" className="primary-btn" onClick={this.handleReload}>
              Reload Future You
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
