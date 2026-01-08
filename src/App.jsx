import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { useNotes } from './hooks/useNotes';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';

const Home = () => {
  const {
    getFilteredNotes,
    getAllTags,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive,
  } = useNotes();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const notes = getFilteredNotes('active', searchQuery, selectedTags);
  const availableTags = getAllTags();

  const handleSave = (noteData) => {
    if (editingNote) {
      updateNote(editingNote.id, noteData);
      setEditingNote(null);
    } else {
      createNote(noteData);
    }
    setShowNoteForm(false);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowNoteForm(true);
  };

  const handleCancel = () => {
    setShowNoteForm(false);
    setEditingNote(null);
  };

  const handleTagToggle = (tag) => {
    if (tag === 'clear') {
      setSelectedTags([]);
    } else {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>
          <button
            onClick={() => {
              setEditingNote(null);
              setShowNoteForm(true);
            }}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
          >
            + Create Note
          </button>
        </div>

        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <TagFilter
          tags={availableTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
        />

        <NotesList
          notes={notes}
          onEdit={handleEdit}
          onDelete={deleteNote}
          onTogglePin={togglePin}
          onToggleArchive={toggleArchive}
          view="active"
        />

        {showNoteForm && (
          <NoteForm
            note={editingNote}
            onSave={handleSave}
            onCancel={handleCancel}
            existingTags={availableTags}
          />
        )}
      </div>
    </div>
  );
};

const Archived = () => {
  const {
    getFilteredNotes,
    getAllTags,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive,
  } = useNotes();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const notes = getFilteredNotes('archived', searchQuery, selectedTags);
  const availableTags = getAllTags();

  const handleSave = (noteData) => {
    if (editingNote) {
      updateNote(editingNote.id, noteData);
      setEditingNote(null);
    } else {
      createNote(noteData);
    }
    setShowNoteForm(false);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowNoteForm(true);
  };

  const handleCancel = () => {
    setShowNoteForm(false);
    setEditingNote(null);
  };

  const handleTagToggle = (tag) => {
    if (tag === 'clear') {
      setSelectedTags([]);
    } else {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Archived Notes</h1>
        </div>

        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <TagFilter
          tags={availableTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
        />

        <NotesList
          notes={notes}
          onEdit={handleEdit}
          onDelete={deleteNote}
          onTogglePin={togglePin}
          onToggleArchive={toggleArchive}
          view="archived"
        />

        {showNoteForm && (
          <NoteForm
            note={editingNote}
            onSave={handleSave}
            onCancel={handleCancel}
            existingTags={availableTags}
          />
        )}
      </div>
    </div>
  );
};

const Trash = () => {
  const { getFilteredNotes, restoreNote, permanentDeleteNote } = useNotes();

  const [searchQuery, setSearchQuery] = useState('');

  const notes = getFilteredNotes('trash', searchQuery, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Trash</h1>
        </div>

        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <NotesList
          notes={notes}
          onRestore={restoreNote}
          onPermanentDelete={permanentDeleteNote}
          view="trash"
        />
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex space-x-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                Active Notes
              </NavLink>
              <NavLink
                to="/archived"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                Archived
              </NavLink>
              <NavLink
                to="/trash"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                Trash
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archived" element={<Archived />} />
        <Route path="/trash" element={<Trash />} />
      </Routes>
    </div>
  );
}

export default App;
