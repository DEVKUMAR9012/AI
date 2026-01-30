import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { persistence } from '../utils/storage';
import { AuthContext } from './AuthContext';

const NotesContext = createContext();

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentNote, setCurrentNote] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    loadNotes();
  }, [user]);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const userId = user?.id || 'anonymous';
      const cachedNotes = persistence.getNotes(userId);
      setNotes(cachedNotes);

      if (user) {
        const response = await api.get('/notes');
        if (response.data && response.data.length > 0) {
          setNotes(response.data);
          persistence.setNotes(response.data, user.id);
        }
      }
    } catch (err) {
      console.error('Failed to load notes from API:', err);
      const userId = user?.id || 'anonymous';
      const cachedNotes = persistence.getNotes(userId);
      setNotes(cachedNotes);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (noteData) => {
    try {
      const noteWithUploader = {
        ...noteData,
        uploadedBy: user ? user.id : null,
        uploadedByName: user ? (user.name || user.email || 'Anonymous') : 'Anonymous',
        uploadDate: new Date().toISOString(),
        downloads: 0,
        fileUrl: noteData.fileUrl || null,
        fileName: noteData.fileName || null,
        fileSize: noteData.fileSize || null
      };

      let newNote;

      if (user) {
        const response = await api.post('/notes', noteWithUploader);
        newNote = response.data;
      } else {
        newNote = {
          ...noteWithUploader,
          id: noteData.id || Date.now().toString() + Math.random().toString(36).substr(2, 9),
        };
      }

      setNotes(prev => {
        const updatedNotes = [newNote, ...prev];
        const userId = user?.id || 'anonymous';
        persistence.setNotes(updatedNotes, userId);
        return updatedNotes;
      });

      return { success: true, note: newNote };
    } catch (err) {
      setError(err.message);
      const localNote = {
        ...noteData,
        id: Date.now().toString(),
        uploadedBy: user ? user.id : null,
        uploadedByName: user ? (user.name || user.email || 'Anonymous') : 'Anonymous',
        uploadDate: new Date().toISOString(),
        downloads: 0,
        fileUrl: noteData.fileUrl || null,
        fileName: noteData.fileName || null,
        fileSize: noteData.fileSize || null,
      };

      setNotes(prev => {
        const updatedNotes = [localNote, ...prev];
        const userId = user?.id || 'anonymous';
        persistence.setNotes(updatedNotes, userId);
        return updatedNotes;
      });

      return { success: false, error: err.message, note: localNote };
    }
  };

  const updateNote = async (noteId, updatedData) => {
    try {
      // Only allow update if user is the uploader or admin
      const noteToUpdate = notes.find(note => note.id === noteId);
      
      if (!user) {
        const message = 'You must be logged in to update notes';
        setError(message);
        return { success: false, error: message };
      }

      // Allow update if user is admin OR the original uploader
      const isAdmin = user.isAdmin;
      const isUploader = noteToUpdate.uploadedBy === user.id;
      
      if (!isAdmin && !isUploader) {
        const message = 'Only the uploader or admin can update this note';
        setError(message);
        return { success: false, error: message };
      }

      const response = await api.put(`/notes/${noteId}`, updatedData);
      const updatedNote = response.data;
      
      setNotes(prev => {
        const updatedNotes = prev.map(note => 
          note.id === noteId ? updatedNote : note
        );
        const userId = user?.id || 'anonymous';
        persistence.setNotes(updatedNotes, userId);
        return updatedNotes;
      });
      
      return { success: true, note: updatedNote };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const deleteNote = async (noteId) => {
    try {
      if (!user || !user.isAdmin) {
        const message = 'Only admin can delete notes';
        setError(message);
        return { success: false, error: message };
      }

      await api.delete(`/notes/${noteId}`);
      
      setNotes(prev => {
        const updatedNotes = prev.filter(note => note.id !== noteId);
        const userId = user?.id || 'anonymous';
        persistence.setNotes(updatedNotes, userId);
        return updatedNotes;
      });
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Function to handle note download/increment download count
  const downloadNote = async (noteId) => {
    try {
      // First, increment the download count on server
      const noteToDownload = notes.find(note => note.id === noteId);
      if (!noteToDownload) {
        throw new Error('Note not found');
      }

      // Update download count
      const updatedNote = {
        ...noteToDownload,
        downloads: (noteToDownload.downloads || 0) + 1
      };

      await api.put(`/notes/${noteId}`, updatedNote);
      
      // Update local state
      setNotes(prev => {
        const updatedNotes = prev.map(note => 
          note.id === noteId ? updatedNote : note
        );
        const userId = user?.id || 'anonymous';
        persistence.setNotes(updatedNotes, userId);
        return updatedNotes;
      });

      // Return file information for download
      return { 
        success: true, 
        note: updatedNote,
        // If there's a file URL, you can trigger download here
        downloadUrl: updatedNote.fileUrl,
        fileName: updatedNote.fileName || `note-${noteId}.pdf`
      };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const searchNotes = (query) => {
    if (!query.trim()) return notes;
    
    const searchTerm = query.toLowerCase();
    return notes.filter(note => 
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm) ||
      (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchTerm))) ||
      (note.uploadedByName && note.uploadedByName.toLowerCase().includes(searchTerm)) ||
      (note.subject && note.subject.toLowerCase().includes(searchTerm))
    );
  };

  const filterNotesBySubject = (subject) => {
    if (!subject) return notes;
    return notes.filter(note => note.subject === subject);
  };

  const filterNotesByTags = (tags) => {
    if (!tags || tags.length === 0) return notes;
    return notes.filter(note => 
      note.tags && tags.some(tag => note.tags.includes(tag))
    );
  };

  // Filter notes by uploader
  const filterNotesByUploader = (uploaderId) => {
    if (!uploaderId) return notes;
    return notes.filter(note => note.uploadedBy === uploaderId);
  };

  const getNotesBySubject = () => {
    const subjects = {};
    notes.forEach(note => {
      const subject = note.subject || 'Uncategorized';
      if (!subjects[subject]) {
        subjects[subject] = [];
      }
      subjects[subject].push(note);
    });
    return subjects;
  };

  // Get popular notes (most downloaded)
  const getPopularNotes = (limit = 10) => {
    return [...notes]
      .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
      .slice(0, limit);
  };

  // Get recent notes
  const getRecentNotes = (limit = 10) => {
    return [...notes]
      .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
      .slice(0, limit);
  };

  const clearError = () => setError(null);

  const value = {
    notes,
    loading,
    error,
    currentNote,
    createNote,
    updateNote,
    deleteNote,
    downloadNote,
    searchNotes,
    filterNotesBySubject,
    filterNotesByTags,
    filterNotesByUploader,
    getNotesBySubject,
    getPopularNotes,
    getRecentNotes,
    setCurrentNote,
    loadNotes,
    clearError
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
};
