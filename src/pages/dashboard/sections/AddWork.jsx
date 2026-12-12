
import { useState, useEffect } from 'react';
import {
  ImagePlus,
  Video,
  X,
  Sparkles,
  Save,
  Eye,
  Upload,
} from 'lucide-react';

function AddWork({
  categories = [],
  creations = [],
  setCreations = () => {},
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [media, setMedia] = useState(null);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState('draft');

  const isVideo = media?.type.startsWith('video/');

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleMediaChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'video/mp4',
      'video/webm',
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Please choose a JPG, PNG, WebP, MP4, or WebM file.');
      event.target.value = '';
      return;
    }

    setMedia(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeMedia() {
    setMedia(null);
    setPreview('');
  }

  function handleSubmit(event) {
  event.preventDefault();
  
  if (!title.trim() || !category || !media) {
    alert('Please complete the title, category, and upload your work.');
    return;
  }
  
  const newCreation = {
    id: Date.now(),
    title: title.trim(),
    description: description.trim(),
    category,
    media,
    preview: URL.createObjectURL(media),
    isVideo,
    status,
    createdAt: new Date().toISOString(),
  };
  
  setCreations((previous) => [...previous, newCreation]);
  
  alert(
    status === 'draft' ?
    'Your work has been saved for later!' :
    'Your work has been published!'
  );
  
  setTitle('');
  setDescription('');
  setCategory('');
  setMedia(null);
  setPreview('');
  setStatus('draft');
}

  return (
    <div className="add-work-page">
      <div className="add-work-heading">
        <span className="add-work-eyebrow">
          <Sparkles size={14} /> YOUR CREATIVE SPACE
        </span>
        <h1>Add a new creation</h1>
        <p>Every little creation deserves a place to shine.</p>
      </div>

      <form className="add-work-form" onSubmit={handleSubmit}>
        <div className="add-work-main">
          <section className="add-work-card">
            <h2>About My Work</h2>
            <p className="add-work-card-description">
              Tell us a little about your creation.
            </p>

            <label className="add-work-label">
              Title
              <input
                type="text"
                placeholder="Give your creation a name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label className="add-work-label">
              Description
              <textarea
                placeholder="Write something about your project..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
              />
            </label>

            <label className="add-work-label">
              Category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
<option value="">Choose a category</option>

{categories.map((item) => (
  <option key={item.id} value={item.name}>
    {item.name}
  </option>
))}
              </select>
<small>
  Choose where this creation belongs.
  You can add more categories in My Categories.
</small>
            </label>
          </section>

          <section className="add-work-card">
            <h2>Upload Your Work</h2>
            <p className="add-work-card-description">
              Add a drawing, animation, video, or anything you've made.
            </p>

            {preview ? (
              <div className="add-work-preview">
                {isVideo ? (
                  <video
                    src={preview}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img src={preview} alt="Project preview" />
                )}

                <button
                  type="button"
                  className="add-work-remove"
                  onClick={removeMedia}
                  aria-label="Remove media"
                >
                  <X size={18} />
                </button>

                <span className="add-work-media-badge">
                  {isVideo ? (
                    <><Video size={13} /> Video</>
                  ) : (
                    <><ImagePlus size={13} /> Image</>
                  )}
                </span>
              </div>
            ) : (
              <label className="add-work-upload">
                <div className="add-work-upload-icons">
                  <ImagePlus size={29} />
                  <Video size={29} />
                </div>
                <strong>Choose an image or video</strong>
                <span>Images: JPG, PNG, WebP</span>
                <span>Videos: MP4, WebM</span>
                <span className="add-work-upload-hint">
                  Select one image or video
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  onChange={handleMediaChange}
                  hidden
                />
              </label>
            )}
          </section>
        </div>

        <aside className="add-work-side">
          <section className="add-work-card">
            <h2>Visibility</h2>
            <p className="add-work-card-description">
              Choose how this creation will be prepared.
            </p>

            <label className={`add-work-status-option ${status === 'draft' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="status"
                value="draft"
                checked={status === 'draft'}
                onChange={() => setStatus('draft')}
              />
              <span>
                <strong>Save for Later</strong>
                <small>Keep it private for now.</small>
              </span>
            </label>

            <label className={`add-work-status-option ${status === 'published' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="status"
                value="published"
                checked={status === 'published'}
                onChange={() => setStatus('published')}
              />
              <span>
                <strong>Publish</strong>
                <small>Prepare it for your public gallery.</small>
              </span>
            </label>
          </section>

          <section className="add-work-tip">
            <Sparkles size={20} />
            <strong>Every creation matters</strong>
            <p>
              Whether it's an illustration, animation, or video,
              every project is part of your creative journey.
            </p>
          </section>
        </aside>

        <div className="add-work-actions">
          <button
            type="button"
            className="add-work-cancel"
            onClick={() => {
              setTitle('');
              setDescription('');
              setCategory('');
              removeMedia();
              setStatus('draft');
            }}
          >
            Clear form
          </button>

          <button type="submit" className="add-work-save">
            {status === 'draft' ? <Save size={17} /> : <Eye size={17} />}
            {status === 'draft' ? 'Save for Later' : 'Publish My Work'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddWork;
