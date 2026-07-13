const Avatar = ({ person, size = "md", ring = false, online = false }) => (
  <div className={`avatar-wrap avatar-${size} ${ring ? "avatar-ring" : ""}`}>
    <div className={`avatar-circle avatar-${person?.color || "violet"}`}>
      {person?.initials || "IM"}
    </div>
    {online && <span className="presence-dot" />}
  </div>
);

export default Avatar;
