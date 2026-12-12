
import { FolderHeart, Trash2, Image, Video } from 'lucide-react';

function MyCreations({ creations = [], setCreations }) {
  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this creation?'
    );

    if (!confirmed) return;

    const selected = creations.find((item) => item.id === id);

    if (selected?.preview) {
      URL.revokeObjectURL(selected.preview);
    }

    setCreations((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }
  
  function handlePublish(id) {
  setCreations((previous) =>
    previous.map((item) =>
      item.id === id ?
      {
        ...item,
        status: item.status === 'draft' ? 'published' : 'draft',
      } :
      item
    )
  );
}

  return (
    <section className="creations-section">
<div className="creations-heading">
  <div className="creations-heading-text">
    <span className="creations-eyebrow">
      <FolderHeart size={13} />
      YOUR CREATIVE SPACE
    </span>

    <h1>My Creations</h1>

    <p>
      All the things you've made, gathered in one place.
    </p>
  </div>

  <div className="creations-count">
    <span>{creations.length} creations</span>
  </div>
</div>

      {creations.length === 0 ? (
        <div className="creations-empty">
          <FolderHeart size={42} />
          <h2>Your collection is waiting!</h2>
          <p>
            The drawings, videos, and animations you add will appear here.
          </p>
        </div>
      ) : (
        <div className="creations-grid">
          {creations.map((item) => (
            <article className="creation-card" key={item.id}>
              <div className="creation-media">
                {item.isVideo ? (
                  <video
                    src={item.preview}
                    controls
                    playsInline
                  />
                ) : (
                  <img src={item.preview} alt={item.title} />
                )}

                <span className={`creation-status ${item.status}`}>
                  {item.status === 'draft' ? 'Draft' : 'Published'}
                </span>
              </div>

              <div className="creation-info">
                <span className="creation-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                {item.description && (
                  <p>{item.description}</p>
                )}

<div className="creation-card-footer">
  <span>
    {item.isVideo ? <Video size={15} /> : <Image size={15} />}
    {item.isVideo ? 'Video' : 'Image'}
  </span>

  <div className="creation-card-actions">
    <button
      type="button"
      className="creation-publish"
      onClick={() => handlePublish(item.id)}
    >
      {item.status === 'draft' ? 'Publish' : 'Move to Draft'}
    </button>

    <button
      type="button"
      className="creation-delete"
      onClick={() => handleDelete(item.id)}
      aria-label={`Delete ${item.title}`}
    >
      <Trash2 size={17} />
    </button>
  </div>
</div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyCreations;
