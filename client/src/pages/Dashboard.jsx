import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      })
    : "Recently";
  const firstName = user?.name?.trim().split(" ")[0] || "there";

  return (
    <div className="dashboard-page page-enter">
      <div className="page-heading">
        <div>
          <div className="form-eyebrow">YOUR WORKSPACE</div>
          <h1>
            Good to see you, {firstName} <span className="wave">✦</span>
          </h1>
          <p>Here's a quick overview of your SecureDesk account.</p>
        </div>

        <div className="date-chip">
          <CalendarDays size={16} />{" "}
          {new Date().toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>

      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-label">
            <span className="live-dot" />
            ACCOUNT OVERVIEW
          </span>

          <h2>Your workspace is ready.</h2>
          <p>
            You're signed in and everything is looking good. Manage your profile
            whenever you need to.
          </p>
          <Link to="/profile" className="banner-link">
            View your profile <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="banner-art">
          <div className="art-ring ring-a" />
          <div className="art-ring ring-b" />
          <div className="art-shield">
            <ShieldCheck size={43} strokeWidth={1.5} />
          </div>
          <span className="art-spark spark-one">✦</span>
          <span className="art-spark spark-two">✧</span>
        </div>
      </section>

      <div className="section-title">
        <div>
          <h3>Account summary</h3>
          <p>Your account details at a glance.</p>
        </div>
        <span className="section-badge">3 DETAILS</span>
      </div>

      <div className="summary-grid">
        <article className="summary-card">
          <div className="summary-icon purple">
            <UserRound size={19} />
          </div>

          <span className="summary-label">Account name</span>
          <strong className="summary-value">{user?.name || "—"}</strong>
          <span className="summary-note">Your display name</span>
        </article>
        <article className="summary-card">
          <div className="summary-icon blue">
            <ShieldCheck size={19} />
          </div>
          <span className="summary-label">Security status</span>
          <strong className="summary-value status-value">
            <span className="status-dot" />
            Protected
          </strong>
          <span className="summary-note">JWT authenticated session</span>
        </article>
        <article className="summary-card">
          <div className="summary-icon green">
            <Clock3 size={19} />
          </div>
          <span className="summary-label">Member since</span>

          <strong className="summary-value">{joined}</strong>
          <span className="summary-note">Your account creation date</span>
        </article>
      </div>

      <div className="bottom-grid">
        <section className="activity-card">
          <div className="card-heading">
            <div>
              <h3>Account activity</h3>
              <p>Your workspace status</p>
            </div>
            <span className="activity-pill">ACTIVE</span>
          </div>

          <div className="activity-row">
            <span className="activity-check">
              <CheckCircle2 size={17} />
            </span>
            <div>
              <strong>Account authenticated</strong>
              <span>Your login session is active.</span>
            </div>
            <span className="activity-time">Just now</span>
          </div>
          <div className="activity-row">
            <span className="activity-check">
              <CheckCircle2 size={17} />
            </span>
            <div>
              <strong>Profile available</strong>
              <span>Your personal information is ready.</span>
            </div>
            <span className="activity-time">Available</span>
          </div>
        </section>
        <section className="quick-card">
          <div className="quick-icon">
            <UserRound size={20} />
          </div>
          <h3>Keep your profile up to date</h3>
          <p>
            Review your account details and make sure your information is
            correct.
          </p>
          <Link to="/profile" className="quick-link">
            Manage profile <ArrowUpRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
