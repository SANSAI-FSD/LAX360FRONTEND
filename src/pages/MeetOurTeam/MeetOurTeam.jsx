import "./MeetOurTeam.css";
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi";

export default function MeetOurTeam() {
  const team = [
    {
      name: "Arun Kumar",
      role: "Founder & Lead Engineer",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    },
    {
      name: "Priya Sharma",
      role: "Creative Designer",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    },
    {
      name: "Rahul Verma",
      role: "Software Developer",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    },
    {
      name: "Sneha Raj",
      role: "Marketing & Branding Lead",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    },
  ];

  return (
    <section className="team-section" id="team">
      <h2 className="team-title">Meet Our Team</h2>
      <p className="team-subtitle">
        The people who make innovation possible.
      </p>

      <div className="team-grid">
        {team.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-img">
              <img src={member.img} alt={member.name} />
            </div>

            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>

            <div className="team-socials">
              <FiFacebook />
              <FiTwitter />
              <FiInstagram />
              <FiLinkedin />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
