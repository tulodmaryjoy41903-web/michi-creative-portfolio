
import { useState } from 'react';
import {
  Plus,
  Palette,
  Pencil,
  Trash2,
  X,
  Tags,
  Sparkles,
  ImagePlus,
} from 'lucide-react';

const initialCategories = [
  {
    id: 1,
    name: 'Digital Art',
    description: 'Drawings, illustrations, and digital experiments.',
    color: '#D9C7ED',
  },
  {
    id: 2,
    name: 'Gacha Creations',
    description: 'Characters, edits, and Gacha stories.',
    color: '#F4DCE8',
  },
  {
    id: 3,
    name: 'Animation',
    description: 'Animated works and motion experiments.',
    color: '#C9F1E3',
  },
];

const colors = ['#D9C7ED', '#F4DCE8', '#C9F1E3', '#FFE7C2', '#D6E8FA'];

function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(colors[0]);

  function resetForm() {
    setName('');
    setDescription('');
    setColor(colors[0]);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description);
    setColor(category.color);
    setShowForm(true);
  }

  function handleSave(event) {
    event.preventDefault();

    if (!name.trim()) return;

    if (editingId) {
      setCategories((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, name: name.trim(), description: description.trim(), color }
            : item
        )
      );
    } else {
      setCategories((previous) => [
        ...previous,
        {
          id: Date.now(),
          name: name.trim(),
          description: description.trim(),
          color,
        },
      ]);
    }

    resetForm();
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this category?'
    );

    if (confirmed) {
      setCategories((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  }

  return (
    <div className="categories-page">
      <div className="categories-heading">
        <div>
          <span className="categories-eyebrow">
            <Sparkles size={14} /> ORGANIZE YOUR CREATIONS
          </span>
          <h1>My Categories</h1>
          <p>
            Give your creations their own little spaces.
          </p>
        </div>

        <button
          className="categories-add-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={17} /> Add Category
        </button>
      </div>

      <div className="categories-summary">
        <div className="categories-summary-icon">
          <Tags size={22} />
        </div>
        <div>
          <strong>{categories.length} Categories</strong>
          <p>Organizing all your creative ideas.</p>
        </div>
      </div>

      {showForm && (
        <div className="categories-modal-backdrop">
          <form className="categories-form" onSubmit={handleSave}>
            <div className="categories-form-heading">
              <div>
                <span className="categories-eyebrow">
                  <Sparkles size={13} /> YOUR CREATIVE SPACE
                </span>
                <h2>{editingId ? 'Edit Category' : 'Create a Category'}</h2>
                <p>Give this category a name and personality.</p>
              </div>

              <button
                type="button"
                className="categories-close"
                onClick={resetForm}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <label className="categories-label">
              Category name
              <input
                type="text"
                placeholder="e.g. Character Designs"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                required
              />
            </label>

            <label className="categories-label">
              Short description
              <textarea
                placeholder="What kind of creations belong here?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                maxLength={150}
              />
            </label>

            <div className="categories-label">
              Choose a color
              <div className="categories-color-options">
                {colors.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`categories-color ${color === item ? 'active' : ''}`}
                    style={{ background: item }}
                    onClick={() => setColor(item)}
                    aria-label={`Choose ${item}`}
                  />
                ))}
              </div>
            </div>

            <div className="categories-form-actions">
              <button
                type="button"
                className="categories-cancel"
                onClick={resetForm}
              >
                Cancel
              </button>
              <button type="submit" className="categories-save">
                {editingId ? 'Save Changes' : 'Create Category'}
              </button>
            </div>
          </form>
        </div>
      )}

      {categories.length > 0 ? (
        <div className="categories-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.id}>
              <div
                className="category-card-cover"
                style={{ background: category.color }}
              >
                <Palette size={35} strokeWidth={1.4} />
                <span>✦</span>
              </div>

              <div className="category-card-content">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description || 'No description added yet.'}</p>
                </div>

                <div className="category-card-footer">
                  <span className="category-work-count">
                    0 creations
                  </span>

                  <div className="category-card-actions">
                    <button
                      onClick={() => handleEdit(category)}
                      aria-label={`Edit ${category.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      aria-label={`Delete ${category.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="categories-empty">
          <div><Tags size={32} /></div>
          <h3>No categories yet</h3>
          <p>Create your first category and start organizing your work.</p>
          <button onClick={() => setShowForm(true)}>
            <Plus size={16} /> Create Category
          </button>
        </div>
      )}
    </div>
  );
}

export default Categories;
