import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { songcontext } from "../Wrapper.jsx";
import axios from "../APi/axiosConfig";
import "./Profile.css";
import { asyncLogOutUser } from "../store/userAction.jsx";

function Profile() {
  const {
    userData,
    playlists = [],
    setuserData,
  } = useContext(songcontext);

  const navigate = useNavigate();

  // Total songs
  const totalSongs = playlists.reduce(
    (total, playlist) =>
      total + (playlist.songs?.length || 0),
    0
  );

  // User initials
  const initials = userData?.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const UpdateProfile = () => {
    navigate("/update-profile");
  };

  // Member since
  const memberSince = userData?.createdAt
    ? new Date(userData.createdAt).toLocaleDateString(
        "en-IN",
        {
          month: "short",
          year: "numeric",
        }
      )
    : "Not available";


  // User not available
  if (!userData) {
    return (
      <div className="profile-message">
        <div className="profile-error-card">
          <i className="ri-user-unfollow-line"></i>
          <h2>Profile unavailable</h2>
          <p>Please login to view your profile.</p>

          <Link to="/login" className="profile-primary-btn">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <main className="profile-container">

        {/* Heading */}
        <div className="profile-heading">
          <div>
            <p className="profile-eyebrow">
              <i className="ri-user-smile-line"></i>
              YOUR ACCOUNT
            </p>

            <h1>My Profile</h1>

            <p className="profile-subtitle">
              Your music, your moods, your space.
            </p>
          </div>

          <div className="profile-actions">
            <button
              className="edit-btn"
              onClick={UpdateProfile}
            >
              <i className="ri-edit-line"></i>
              Edit Profile
            </button>

            <button
              className="logout-btn"
              onClick={asyncLogOutUser}
            >
              <i className="ri-logout-box-r-line"></i>
              Logout
            </button>
          </div>
        </div>

        {/* User Information */}
        <section className="profile-card">
          <div className="profile-user">
            <div className="avatar">
              {initials || (
                <i className="ri-user-3-fill"></i>
              )}
            </div>

            <div className="user-details">
              <span className="profile-welcome">
                WELCOME BACK
              </span>

              <h2>{userData.name || "Music Lover"}</h2>

              <p>
                {userData.email || "No email available"}
              </p>

              <span className="member-badge">
                <i className="ri-music-2-fill"></i>
                Music Lover
              </span>
            </div>
          </div>

          <div className="profile-meta">
            <div className="profile-meta-icon">
              <i className="ri-calendar-check-line"></i>
            </div>

            <p>Member since</p>
            <strong>{memberSince}</strong>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          {userData.IsAdmin && (
            <div className="stat-card">
              <div className="stat-icon stat-icon-amber">
                <i className="ri-music-2-fill"></i>
              </div>

              <div>
                <p>Total Songs</p>
                <h2>{totalSongs}</h2>
              </div>
            </div>
          )}

        
        </section>

      </main>
    </div>
  );
}

export default Profile;
