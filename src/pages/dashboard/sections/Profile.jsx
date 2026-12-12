
import { useState } from 'react';
import {
  UserRound,
  ImagePlus,
  Instagram,
  Facebook,
  Globe,
  Save,
} from 'lucide-react';

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    introduction: '',
    about: '',
    interests: '',
    instagram: '',
    facebook: '',
    website: '',
  });

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');

  function handlePhotoChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert('Your profile changes have been saved!');

    console.log({
      ...profile,
      photo,
    });
  }

  return (
    <section className="profile-section">
      <div className="creations-heading">
        <div className="creations-heading-text">
          <span className="creations-eyebrow">
            <UserRound size={13} />
            YOUR PERSONAL SPACE
          </span>
          <h1>My Profile</h1>
          <p>Tell visitors a little about the creative person behind the work.</p>
        </div>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="profile-photo-section">
          <div className="profile-photo">
            {preview ? (
              <img src={preview} alt="Profile preview" />
            ) : (
              <UserRound size={38} />
            )}
          </div>

          <div className="profile-photo-info">
            <h3>Profile Photo</h3>
            <p>Choose a photo or artwork that represents you.</p>

            <label className="profile-upload">
              <ImagePlus size={15} />
              Choose Photo
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                hidden
              />
            </label>
          </div>
        </div>

        <div className="profile-divider" />

        <div className="profile-fields">
          <div className="profile-field">
            <label>Display Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="What should visitors call you?"
              required
            />
          </div>

          <div className="profile-field">
            <label>Short Introduction</label>
            <textarea
              name="introduction"
              value={profile.introduction}
              onChange={handleChange}
              placeholder="A short introduction about yourself..."
              rows="2"
            />
            <span className="profile-hint">
              This can appear near the top of your public portfolio.
            </span>
          </div>

          <div className="profile-field">
            <label>About Me</label>
            <textarea
              name="about"
              value={profile.about}
              onChange={handleChange}
              placeholder="Share your story, what inspires you, and why you love creating..."
              rows="5"
            />
          </div>

          <div className="profile-field">
            <label>Creative Interests</label>
            <input
              name="interests"
              value={profile.interests}
              onChange={handleChange}
              placeholder="e.g. Digital Art, Gacha, Animation"
            />
            <span className="profile-hint">
              Separate your interests with commas.
            </span>
          </div>
        </div>

        <div className="profile-divider" />

        <div className="profile-socials">
          <div className="profile-socials-heading">
            <h3>Social Links</h3>
            <p>Optional — share your creative accounts with visitors.</p>
          </div>

          <div className="profile-field">
            <label><Instagram size={15} /> Instagram URL</label>
            <input
              name="instagram"
              type="url"
              value={profile.instagram}
              onChange={handleChange}
              placeholder="https://instagram.com/yourusername"
            />
          </div>

          <div className="profile-field">
            <label><Facebook size={15} /> Facebook URL</label>
            <input
              name="facebook"
              type="url"
              value={profile.facebook}
              onChange={handleChange}
              placeholder="https://facebook.com/yourprofile"
            />
          </div>

          <div className="profile-field">
            <label><Globe size={15} /> Other Website</label>
            <input
              name="website"
              type="url"
              value={profile.website}
              onChange={handleChange}
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>

        <div className="profile-save">
          <button type="submit">
            <Save size={16} />
            Save Profile
          </button>
        </div>
      </form>
    </section>
  );
}

export default Profile;
