import { useState } from "react";
import profileIcon from "../assets/profile.svg";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(() => {
    const savedProfile = localStorage.getItem("profile-data");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "",
          email: "",
          number: "",
        };
  });

  function handlesubmit(e) {
    e.preventDefault();

    if (
      !profileData.name.trim() ||
      !profileData.email.trim() ||
      !profileData.number.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    localStorage.setItem("profile-data", JSON.stringify(profileData));

    setIsEditing(false);
  }
  function handleChange(e) {
    const { name, value } = e.target;

    setProfileData({
      ...profileData,
      [name]: value,
    });
  }

  return (
    <div className="profile-section">
      <div className="profile-header txt">Profile</div>

      <div className="profile-view cbg flex">
        <div className="profile-avatar cnt">
          <img src={profileIcon} alt="Profile" className="profile-icon" />
        </div>

        <div className="profile-name txt">
          <h3>{profileData.name || "Your Name"}</h3>
          <p>Personal Account</p>
        </div>
      </div>

      <form className="profile-info flex cbg txt" onSubmit={handlesubmit}>
        {" "}
        <div className="prl-hdr txt">Personal Information</div>
        <div className="profile-data flex">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profileData.name}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Enter Your Full Name"
          />
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={profileData.email}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Enter Your Email Address"
          />
          <label>Phone Number</label>
          <input
            type="tel"
            name="number"
            value={profileData.number}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Enter Your Phone Number"
          />
        </div>
        <div className="pfl-btn flex">
          <button
            type="button"
            className="edt-btn cbg mtxt"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
          <button className="sv-btn txt" type="submit">
            save
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;
