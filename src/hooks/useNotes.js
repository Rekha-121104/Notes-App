import { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load notes from localStorage on mount
  useEffect(() => {
    const loadedNotes = storageService.getNotes();
    setNotes(loadedNotes);
    setLoading(false);
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    if (!loading) {
      storageService.saveNotes(notes);
    }
  }, [notes, loading]);

  // Create a new note
  const createNote = (noteData) => {
    const newNote = {
      id: Date.now().toString(),
      title: noteData.title || 'Untitled',
      description: noteData.description || '',
      tags: noteData.tags || [],
      isPinned: false,
      isArchived: false,
      isDeleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
    return newNote;
  };

  // Update an existing note
  const updateNote = (id, updates) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, ...updates, updatedAt: new Date().toISOString() }
          : note
      )
    );
  };

  // Delete a note (move to trash)
  const deleteNote = (id) => {
    updateNote(id, { isDeleted: true, isArchived: false, isPinned: false });
  };

  // Restore a note from trash
  const restoreNote = (id) => {
    updateNote(id, { isDeleted: false });
  };

  // Permanently delete a note
  const permanentDeleteNote = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  // Toggle pin status
  const togglePin = (id) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, isPinned: !note.isPinned, updatedAt: new Date().toISOString() }
          : note
      )
    );
  };

  // Toggle archive status
  const toggleArchive = (id) => {
    setNotes(prev =>
      prev.map(note => {
        if (note.id === id) {
          const newArchivedState = !note.isArchived;
          // If archiving, remove pin. If unarchiving, keep existing pin state
          return {
            ...note,
            isArchived: newArchivedState,
            isPinned: newArchivedState ? false : note.isPinned,
            updatedAt: new Date().toISOString()
          };
        }
        return note;
      })
    );
  };

  // Get filtered notes based on view type
  const getFilteredNotes = (view = 'active', searchQuery = '', selectedTags = []) => {
    let filtered = notes.filter(note => {
      if (view === 'active') {
        return !note.isDeleted && !note.isArchived;
      } else if (view === 'archived') {
        return !note.isDeleted && note.isArchived;
      } else if (view === 'trash') {
        return note.isDeleted;
      }
      return false;
    });

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        note =>
          note.title.toLowerCase().includes(query) ||
          note.description.toLowerCase().includes(query)
      );
    }

    // Apply tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(note =>
        selectedTags.every(tag => note.tags && note.tags.includes(tag))
      );
    }

    // Sort: pinned first, then by updatedAt
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  };

  // Get all available tags
  const getAllTags = () => {
    return storageService.getAllTags(notes);
  };

  return {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentDeleteNote,
    togglePin,
    toggleArchive,
    getFilteredNotes,
    getAllTags,
  };
};
