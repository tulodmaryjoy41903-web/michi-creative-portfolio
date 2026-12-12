
import { useState } from 'react';
import {
  BookHeart,
  Plus,
  CalendarDays,
  ImagePlus,
  Trash2,
  Pencil,
  X,
} from 'lucide-react';

function ArtJourney() {
  const [milestones, setMilestones] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState(null);
  const [preview, setPreview] = useState('');

  function resetForm() {
    setTitle('');
    setDate('');
    setDescription('');
    setMedia(null);
    setPreview('');
    setEditingId(null);
    setShowForm(false);
  }

  function handleMediaChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    setMedia(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setTitle(item.title);
    setDate(item.date);
    setDescription(item.description);
    setMedia(null);
    setPreview(item.preview || '');
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !date || !description.trim()) {
      alert('Please complete the title, date, and description.');
      return;
    }

    const milestone = {
      id: editingId || Date.now(),
      title: title.trim(),
      date,
      description: description.trim(),
      preview: media ? URL.createObjectURL(media) : preview,
    };

    if (editingId) {
      setMilestones((previous) =>
        previous.map((item) =>
          item.id === editingId ? milestone : item
        )
      );
    } else {
      setMilestones((previous) => [...previous, milestone]);
    }

    resetForm();
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this milestone?'
    );

    if (!confirmed) return;

    setMilestones((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  return (
    <section className="art-journey-section">
      <div className="creations-heading">
        <div className="creations-heading-text">
          <span className="creations-eyebrow">
            <BookHeart size={13} />
            MY CREATIVE STORY
          </span>
          <h1>My Art Journey</h1>
          <p>Every little step is part of your creative story.</p>
        </div>

        <button
          className="creation-publish"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={15} />
          Add Milestone
        </button>
      </div>

      {showForm && (
        <form className="journey-form" onSubmit={handleSubmit}>
          <div className="journey-form-header">
            <h2>{editingId ? 'Edit Milestone' : 'New Milestone'}</h2>
            <button type="button" onClick={resetForm}>
              <X size={18} />
            </button>
          </div>

          <label>Milestone Title</label>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. My First Digital Artwork"
          />

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />

          <label>Tell Your Story</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What happened? What did you learn or enjoy?"
            rows="4"
          />

          <label>Add a Photo (Optional)</label>
          <label className="journey-upload">
            <ImagePlus size={20} />
            <span>{media ? media.name : 'Choose an image'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleMediaChange}
              hidden
            />
          </label>

          {preview && (
            <img
              className="journey-preview"
              src={preview}
              alt="Milestone preview"
            />
          )}

          <div className="journey-form-actions">
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
            <button type="submit" className="creation-publish">
              {editingId ? 'Save Changes' : 'Add Milestone'}
            </button>
          </div>
        </form>
      )}

      {milestones.length === 0 ? (
        <div className="creations-empty">
          <BookHeart size={35} />
          <h3>Your journey starts here!</h3>
          <p>Add your first milestone and celebrate how far you've come.</p>
        </div>
      ) : (
        <div className="journey-list">
          {milestones.map((item) => (
            <article className="journey-card" key={item.id}>
              {item.preview && (
                <img src={item.preview} alt={item.title} />
              )}

              <div className="journey-card-content">
                <span className="journey-date">
                  <CalendarDays size={14} />
                  {new Date(item.date + 'T00:00:00').toLocaleDateString(
                    'en-US',
                    { month: 'long', year: 'numeric' }
                  )}
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="journey-card-actions">
                  <button onClick={() => handleEdit(item)}>
                    <Pencil size={14} />
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item.id)}>
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ArtJourney;
