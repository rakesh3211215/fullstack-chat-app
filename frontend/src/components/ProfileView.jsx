import {
  AtSign,
  Camera,
  Check,
  Copy,
  Edit3,
  Link2,
  Mail,
  Phone,
  QrCode,
  Share2,
} from "lucide-react";
import Avatar from "./Avatar";

const ProfileView = ({ currentUser }) => (
  <section className="profile-view">
    <div className="profile-cover">
      <div className="profile-cover-pattern" />
      <button>
        <Camera size={17} /> Change cover
      </button>
    </div>
    <div className="profile-main">
      <div className="profile-identity">
        <div className="profile-avatar-large">
          <Avatar person={currentUser} size="profile" online />
          <button>
            <Camera size={17} />
          </button>
        </div>
        <div>
          <span className="secure-pill">
            <Check size={13} /> VERIFIED PROFILE
          </span>
          <h1>{currentUser.name}</h1>
          <p>{currentUser.about}</p>
        </div>
        <button className="primary-button">
          <Edit3 size={17} /> Edit profile
        </button>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h2>Profile information</h2>
          <div className="profile-info-row">
            <span><AtSign size={18} /></span>
            <div>
              <small>Username</small>
              <strong>{currentUser.handle}</strong>
            </div>
            <button><Copy size={16} /></button>
          </div>
          <div className="profile-info-row">
            <span><Phone size={18} /></span>
            <div>
              <small>Phone</small>
              <strong>{currentUser.phone}</strong>
            </div>
          </div>
          <div className="profile-info-row">
            <span><Mail size={18} /></span>
            <div>
              <small>Email</small>
              <strong>rakesh@example.com</strong>
            </div>
          </div>
          <div className="profile-info-row">
            <span><Link2 size={18} /></span>
            <div>
              <small>About</small>
              <strong>{currentUser.about}</strong>
            </div>
          </div>
        </div>
        <div className="profile-card qr-card">
          <div>
            <h2>Your imo QR</h2>
            <p>Friends can scan this code to add you instantly.</p>
          </div>
          <div className="fake-qr">
            <QrCode size={130} strokeWidth={1.35} />
            <span>im</span>
          </div>
          <button className="secondary-button">
            <Share2 size={17} /> Share profile
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default ProfileView;
