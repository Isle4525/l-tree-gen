import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <main role="alert" className="mx-auto max-w-3xl p-8 text-center">Произошла ошибка приложения. Обновите страницу и попробуйте снова.</main>;
    }
    return this.props.children;
  }
}
