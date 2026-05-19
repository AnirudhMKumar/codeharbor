import { AsciiBackground } from './AsciiBackground';

interface AuthViewProps {
  onLogin: () => void;
}

export const AuthView = ({ onLogin }: AuthViewProps) => (
  <div className="auth-view">
    <AsciiBackground />
    <div className="auth-content">
      <h1 className="auth-title">CodeHarbor</h1>
      <p className="auth-subtitle">
        Decentralized peer review matching engine. Est. 2026 — Protocol v4.2
      </p>
      <button className="btn btn--primary btn--lg" onClick={onLogin}>
        Log in with GitHub
      </button>
    </div>
  </div>
);
