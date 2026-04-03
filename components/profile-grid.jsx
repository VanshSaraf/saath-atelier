export default function ProfileGrid({profiles}) {
  return (
    <div className="card-grid match-grid">
      {profiles.map((profile, index) => (
        <article key={profile.name} className="glass-card profile-card">
          <div className="profile-image-shell">
            <img src={profile.image} alt={profile.name} />
            <div className="profile-image-overlay">
              <span className="profile-badge">Featured profile</span>
              <span className="profile-order">0{index + 1}</span>
            </div>
          </div>
          <div className="profile-meta">
            <div className="profile-topline">
              <div>
                <h3>{profile.name}</h3>
                <p className="profile-role">{profile.profession}</p>
              </div>
              <span>
                {profile.age} • {profile.city}
              </span>
            </div>
            <p>{profile.highlight}</p>
            <div className="chip-row">
              {profile.values.map(value => (
                <span key={value} className="chip">
                  {value}
                </span>
              ))}
            </div>
            <div className="profile-footer">
              <span>Private curation</span>
              <span>Family-compatible</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
