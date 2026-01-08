import NoteCard from './NoteCard';

const NotesList = ({
  notes,
  onEdit,
  onDelete,
  onTogglePin,
  onToggleArchive,
  onRestore,
  onPermanentDelete,
  view,
}) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No notes found</h3>
        <p className="mt-1 text-sm text-gray-500">
          {view === 'trash'
            ? 'No deleted notes.'
            : view === 'archived'
            ? 'No archived notes.'
            : 'Get started by creating a new note.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          onToggleArchive={onToggleArchive}
          onRestore={onRestore}
          onPermanentDelete={onPermanentDelete}
          view={view}
        />
      ))}
    </div>
  );
};

export default NotesList;
