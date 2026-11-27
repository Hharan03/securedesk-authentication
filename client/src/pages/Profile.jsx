import react from "react";
import { CalendarDays, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";
  return (
    <div className="profile-page page-enter">
      <div className="page-heading">
        <div>
          <div className="form-eyebrow">ACCOUNT SETTINGS</div>
          <h1>Your profile</h1>
          <p>View the information connected to your account.</p>
        </div>
      </div>
      <section className="profile-card">
        <div className="profile-cover">
          <div className="cover-pattern" />
        </div>
        <div className="profile-main">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-identity">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>
          <span className="profile-verified">
            <ShieldCheck size={15} /> Verified session
          </span>
        </div>
        <div className="profile-details">
          <div className="profile-detail">
            <span className="detail-icon">
              <UserRound size={17} />
            </span>
            <div>
              <span>Full name</span>
              <strong>{user?.name || "—"}</strong>
            </div>
          </div>
          <div className="profile-detail">
            <span className="detail-icon">
              <Mail size={17} />
            </span>
            <div>
              <span>Email address</span>
              <strong>{user?.email || "—"}</strong>
            </div>
          </div>
          <div className="profile-detail">
            <span className="detail-icon">
              <CalendarDays size={17} />
            </span>
            <div>
              <span>Member since</span>
              <strong>{joined}</strong>
            </div>
          </div>
        </div>
        <div className="profile-security">
          <ShieldCheck size={18} />
          <div>
            <strong>Your account is protected</strong>
            <span>
              You're viewing your profile through an authenticated session.
            </span>
          </div>
          <span className="security-check">✓</span>
        </div>
      </section>
      <p className="profile-note">
        Profile editing is intentionally not included in this starter version.
        The focus is on understanding a complete authentication flow.
      </p>
    </div>
  );
}
