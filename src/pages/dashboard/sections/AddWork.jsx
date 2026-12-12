
import { useState } from 'react';
import { ImagePlus, X, Sparkles, Save, Eye } from 'lucide-react';

function AddWork() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState('draft');

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert(
      status === 'draft'
        ? 'Your creation is ready to be saved as a draft!'
        : 'Your creation is ready to be published!'
    );
  }

  return (
    <div className="add-work-page">
      <div className="add-work-heading">
        <div>
          <span className="add-work-eyebrow">
            <Sparkles size={14} /> YOUR CREATIVE SPACE
          </span>
          <h1>Add a new creation</h1>
          <p>Every little creation deserves a place to shine.</p>
        </div>
      </div>

      <form className="add-work-form" onSubmit={handleSubmit}>
        <div className="add-work-main">
          <section className="add-work-card">
            <h2>Artwork details</h2>
            <p className="add-work-card-description">
              Tell us a little about your creation.
            </p>

            <label className="add-work-label">
              Artwork title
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
                placeholder="Write something about your artwork..."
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
                <option value="Digital Art">Digital Art</option>
                <option value="Gacha Creations">Gacha Creations</option>
                <option value="Animation">Animation</option>
              </select>
              <small>
                These are temporary sample categories. Later, this will
                use the categories she creates herself.
              </small>
            </label>
          </section>

          <section className="add-work-card">
            <h2>Artwork image</h2>
            <p className="add-work-card-description">
              Upload an image of your creation.
            </p>

            {preview ? (
              <div className="add-work-preview">
                <img src={preview} alt="Artwork preview" />
                <button
                  type="button"
                  className="add-work-remove"
                  onClick={removeImage}
                  aria-label="Remove image"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label className="add-work-upload">
                <ImagePlus size={35} />
                <strong>Choose an artwork image</strong>
                <span>JPG, PNG, or WebP</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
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
                <strong>Save as draft</strong>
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
            <strong>A little reminder</strong>
            <p>
              Your portfolio is a collection of your growth.
              Every experiment and creation matters.
            </p>
          </section>
        </aside>

        <div className="add-work-actions">
          <button type="button" className="add-work-cancel" onClick={() => {
            setTitle('');
            setDescription('');
            setCategory('');
            removeImage();
            setStatus('draft');
          }}>
            Clear form
          </button>

          <button type="submit" className="add-work-save">
            {status === 'draft' ? <Save size={17} /> : <Eye size={17} />}
            {status === 'draft' ? 'Save draft' : 'Publish creation'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddWork;
