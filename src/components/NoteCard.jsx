import { useState } from 'react';
import { PencilIcon, TrashIcon, ArchiveIcon, PinIcon, TagIcon } from './Icons';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin, onToggleArchive, onRestore, onPermanentDelete, view }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const maxDescriptionLength = 150;

  const truncatedDescription =
    note.description.length > maxDescriptionLength
      ? note.description.substring(0, maxDescriptionLength) + '...'
      : note.description;

  return (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-4 border-l-4 ${
        note.isPinned ? 'border-blue-500' : 'border-gray-300'
      } ${note.isDeleted ? 'opacity-75' : ''}`}
    >
      {note.isPinned && (
        <div className="flex items-center text-blue-500 text-sm mb-2">
          <PinIcon className="w-4 h-4 mr-1" />
          <span>Pinned</span>
        </div>
      )}

      <div className="mb-2">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{note.title}</h3>
        <p className="text-gray-600 text-sm">
          {showFullDescription || note.description.length <= maxDescriptionLength
            ? note.description
            : truncatedDescription}
          {note.description.length > maxDescriptionLength && (
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-blue-500 hover:text-blue-700 ml-1 font-medium"
            >
              {showFullDescription ? 'Show less' : 'Show more'}
            </button>
          )}
        </p>
      </div>

      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              <TagIcon className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 mt-3 pt-3 border-t">
        <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
        <div className="flex gap-2">
          {view === 'trash' ? (
            <>
              <button
                onClick={() => onRestore(note.id)}
                className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                title="Restore"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              <button
                onClick={() => onPermanentDelete(note.id)}
                className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                title="Delete permanently"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onTogglePin(note.id)}
                className={`p-1 rounded transition-colors ${
                  note.isPinned
                    ? 'text-blue-600 hover:bg-blue-50'
                    : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                }`}
                title={note.isPinned ? 'Unpin' : 'Pin'}
              >
                <PinIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEdit(note)}
                className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Edit"
              >
                <PencilIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleArchive(note.id)}
                className="p-1 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 rounded transition-colors"
                title={note.isArchived ? 'Unarchive' : 'Archive'}
              >
                <ArchiveIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(note.id)}
                className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Delete"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
