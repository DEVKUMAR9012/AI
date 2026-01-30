import React, { useState, useContext } from 'react';
import { Upload, FileText, Search, Check } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';

const Notes = () => {
  const [uploadData, setUploadData] = useState({
    file: null,
    subject: 'DSA',
    title: '',
    description: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const { notes, createNote, deleteNote, loading } = useNotes();
  const { user } = useContext(AuthContext);
  const { success, error: showError } = useContext(ToastContext);

  const subjects = ['DSA', 'DBMS', 'CN', 'OS', 'Maths'];

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setUploadData({ ...uploadData, file: e.target.files[0] });
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadData.file || !uploadData.title) return;

    setIsUploading(true);
    try {
      const payload = {
        title: uploadData.title,
        subject: uploadData.subject,
        description: uploadData.description,
        fileName: uploadData.file.name,
        uploadedBy: user?.name || user?.email || 'Unknown'
      };

      const result = await createNote(payload);
      if (!result.success) {
        showError(result.error || 'Failed to upload note');
      } else {
        success('Note uploaded successfully');
        setUploadData({ file: null, subject: 'DSA', title: '', description: '' });
      }
    } catch (err) {
      showError('Failed to upload note');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = (note) => {
    const content = [
      `Title: ${note.title}`,
      `Subject: ${note.subject}`,
      `Description: ${note.description || ''}`,
      `Uploaded By: ${note.uploadedBy || 'Unknown'}`,
      `Uploaded At: ${note.uploadedAt || ''}`
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = note.fileName || `${note.title || 'note'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDelete = async (noteId) => {
    const result = await deleteNote(noteId);
    if (!result.success) {
      showError(result.error || 'Failed to delete note');
    } else {
      success('Note deleted successfully');
    }
  };

  const filteredNotes = notes.filter(note => {
    const term = searchTerm.toLowerCase();
    return (
      (note.title || '').toLowerCase().includes(term) ||
      (note.subject || '').toLowerCase().includes(term) ||
      (note.description || '').toLowerCase().includes(term) ||
      (note.uploadedBy || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Upload Section */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <Upload className="w-5 h-5 mr-2 text-green-500" />
              Upload Notes
            </h2>
            
            <form onSubmit={handleUpload} className="space-y-4">
              {/* File Drop Zone */}
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                <input 
                  type="file" 
                  id="file-upload" 
                  className="hidden" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload" className="cursor-pointer block">
                  {uploadData.file ? (
                    <div className="flex items-center justify-center text-green-600 dark:text-green-400">
                      <Check className="w-6 h-6 mr-2" />
                      <span className="truncate max-w-[200px]">{uploadData.file.name}</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="mx-auto w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-500">
                        <Upload className="w-6 h-6" />
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Click to browse PDF/DOC</p>
                    </div>
                  )}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                <select 
                  value={uploadData.subject} 
                  onChange={(e) => setUploadData({ ...uploadData, subject: e.target.value })}
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                >
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                <input 
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                  placeholder="e.g. Chapter 1 Summary"
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea 
                  value={uploadData.description}
                  onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                  placeholder="Brief description of contents..."
                  rows="3"
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={isUploading || !uploadData.file || !uploadData.title}
                className="w-full py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isUploading ? 'Uploading...' : 'Upload Notes'}
              </button>
            </form>
          </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Notes Library</h1>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4">
            {loading ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Loading notes...</h3>
              </div>
            ) : filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <div key={note.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">{note.title}</h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">
                        {note.uploadedAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 mb-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {note.subject}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {note.fileName}
                      </span>
                      {note.uploadedBy && (
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          by {note.uploadedBy}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{note.description}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDownload(note)}
                        className="px-3 py-1 text-xs font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Download
                      </button>
                      {user?.isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(note.id)}
                          className="px-3 py-1 text-xs font-medium rounded-md bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No notes found</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search or upload a new note.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Notes;
