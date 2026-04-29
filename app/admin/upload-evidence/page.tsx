'use client';

import React, { useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';

export default function UploadEvidencePage() {
  const [activeTab, setActiveTab] = useState('Donation Management');
  const [selectedCategory, setSelectedCategory] = useState('Medical');
  const [title, setTitle] = useState('');
  const [narrative, setNarrative] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [recentStories, setRecentStories] = useState<any[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBrowseFiles = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Fetch stories on tab switch
  React.useEffect(() => {
    if (activeTab === 'Recent Uploads') {
      fetchStories();
    }
  }, [activeTab]);

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('impact_stories')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching impact stories:', error.message);
        return;
      }
      
      if (data) {
        setRecentStories(data);
      }
    } catch (err: any) {
      console.error('Unexpected error fetching impact stories:', err.message || err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this story? This will also remove it from the public impact page.')) return;
    
    try {
      const { error } = await supabase
        .from('impact_stories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      setRecentStories(recentStories.filter(story => story.id !== id));
      setOpenMenuId(null);
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleUpdateTitle = async (id: string) => {
    try {
      const { error } = await supabase
        .from('impact_stories')
        .update({ title: editingTitle })
        .eq('id', id);

      if (error) throw error;
      
      setRecentStories(recentStories.map(story => 
        story.id === id ? { ...story, title: editingTitle } : story
      ));
      setEditingId(null);
    } catch (err: any) {
      alert('Update failed: ' + err.message);
    }
  };

  const handlePublish = async () => {
    if (!title || !narrative) {
      alert('Please provide a title and narrative for the story.');
      return;
    }

    setIsPublishing(true);
    try {
      let imageUrl = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400';

      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('stories')
          .upload(filePath, selectedFile);

        if (uploadError) {
          console.warn('Storage upload failed (check if "stories" bucket exists):', uploadError);
        } else {
          const { data } = supabase.storage
            .from('stories')
            .getPublicUrl(filePath);
          imageUrl = data.publicUrl;
        }
      }
      
      const { data, error } = await supabase
        .from('impact_stories')
        .insert([
          {
            title,
            narrative,
            image_url: imageUrl,
            category: selectedCategory,
            date_of_interaction: '10/24/2023', // Hardcoded for matching UI image
            tagged_animal: 'Luna (Retriever)',
          }
        ]);

      if (error) {
        console.error('Insert error details:', error);
        throw error;
      }

      alert('Impact story published successfully!');
      setTitle('');
      setNarrative('');
      setSelectedFile(null);
      setActiveTab('Recent Uploads');
    } catch (error: any) {
      console.error('Publish error:', error);
      let errorMsg = error.message;
      if (errorMsg.includes('row-level security policy')) {
        errorMsg = 'Wait! Your database is blocking this action. Please go to your Supabase SQL Editor and run the "supabase_fix.sql" script to allow stories to be published.';
      }
      alert(errorMsg);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div>
      <header className="upload-evidence-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span style={{ fontSize: '0.625rem', fontWeight: 800, textTransform: 'uppercase', color: '#92400e', letterSpacing: '0.1em' }}>Sanctuary Records</span>
            <h1 style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 800, color: '#006d77', margin: '0.5rem 0 2rem 0' }}>Impact Story</h1>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ backgroundColor: '#e2e8f0', color: '#1e293b', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '9999px', fontWeight: 600, cursor: 'pointer' }}>Save as Draft</button>
            <button 
              onClick={handlePublish}
              disabled={isPublishing}
              style={{ 
                backgroundColor: '#006d77', 
                color: 'white', 
                border: 'none', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '9999px', 
                fontWeight: 600, 
                cursor: 'pointer',
                opacity: isPublishing ? 0.7 : 1
              }}
            >
              {isPublishing ? 'Publishing...' : 'Publish Story'}
            </button>
          </div>
        </div>

        <nav className="upload-nav" style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid #e2e8f0', marginBottom: '2rem' }}>
          {['Donation Management', 'Recent Uploads', 'Pending Review'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 0',
                fontSize: '0.875rem',
                fontWeight: 700,
                color: activeTab === tab ? '#006d77' : '#64748b',
                cursor: 'pointer',
                borderBottom: activeTab === tab ? '2px solid #006d77' : '2px solid transparent',
                marginBottom: '-1px',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </nav>
      </header>

      {activeTab === 'Donation Management' && (
        <div className="evidence-form-container">
          <div className="form-main-card">
            <div 
              className="dropzone-large" 
              onClick={handleBrowseFiles}
              style={{ 
                cursor: 'pointer',
                borderColor: selectedFile ? '#006d77' : '#e2e8f0',
                backgroundColor: selectedFile ? '#f0fdfa' : 'white'
              }}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                multiple
                accept="image/*,video/*"
                onChange={onFileChange}
              />
              <div className="dropzone-icon">{selectedFile ? '✅' : '☁️'}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '1rem 0 0.5rem 0' }}>
                {selectedFile ? selectedFile.name : 'Drag & Drop Story Assets'}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', maxWidth: '300px', margin: '0 auto 1.5rem auto' }}>
                {selectedFile ? `File size: ${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : 'Upload high-resolution photos or videos of our animal residents. Supports JPG, PNG, and MP4.'}
              </p>
              <button 
                className="browse-files-btn"
                onClick={(e) => { e.stopPropagation(); handleBrowseFiles(); }}
                style={{ padding: '0.625rem 1.5rem', borderRadius: '9999px', border: '1px solid #006d77', backgroundColor: 'transparent', color: '#006d77', fontWeight: 600, cursor: 'pointer' }}
              >
                {selectedFile ? 'Change File' : 'Browse Files'}
              </button>
            </div>

            <div className="form-field">
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#006d77', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>STORY TITLE</label>
              <input 
                type="text" 
                placeholder="e.g., Luna's First Walk in the Sanctuary" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="title-input" 
                style={{ width: '100%', padding: '1rem 0', fontSize: '1.5rem', fontWeight: 700, border: 'none', borderBottom: '1px solid #e2e8f0', outline: 'none', color: '#1e293b' }} 
              />
            </div>

            <div className="form-field">
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#006d77', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>THE NARRATIVE</label>
              <textarea 
                placeholder="Share the heart of this interaction... What happened? How did the animal react? What impact does this show to our donors?" 
                value={narrative}
                onChange={(e) => setNarrative(e.target.value)}
                style={{ width: '100%', minHeight: '150px', fontSize: '1rem', border: 'none', outline: 'none', resize: 'none', color: '#1e293b', lineHeight: 1.6 }}
              ></textarea>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                onClick={handlePublish}
                disabled={isPublishing}
                style={{ 
                  backgroundColor: '#006d77', 
                  color: 'white', 
                  border: 'none', 
                  padding: '1rem 2rem', 
                  borderRadius: '0.75rem', 
                  fontWeight: 700, 
                  fontSize: '1rem',
                  cursor: 'pointer',
                  opacity: isPublishing ? 0.7 : 1,
                  boxShadow: '0 4px 6px -1px rgba(0, 109, 119, 0.2)',
                  transition: 'all 0.2s'
                }}
              >
                {isPublishing ? 'Publishing Story...' : 'Publish Impact Story'}
              </button>
            </div>
          </div>

          <aside className="sidebar-settings">
            <div className="setting-card" style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '1rem' }}>Date of Interaction</h4>
              <div className="setting-input-group" style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '0.75rem' }}>
                <span style={{ marginRight: '0.5rem' }}>📅</span>
                <input type="text" defaultValue="10/24/2023" style={{ border: 'none', background: 'none', fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }} />
              </div>
            </div>

            <div className="setting-card" style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '1rem' }}>Program Category</h4>
              <div className="category-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Medical', 'Nutrition', 'Playtime', 'Rescue'].map((cat) => (
                  <button 
                    key={cat} 
                    className={`cat-tag ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '9999px',
                      border: '1px solid #e2e8f0',
                      backgroundColor: selectedCategory === cat ? '#006d77' : 'white',
                      color: selectedCategory === cat ? 'white' : '#64748b',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-card" style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '1rem' }}>Tagged Animals</h4>
              <div style={{ backgroundColor: '#f8fafc', borderRadius: '0.75rem', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #e2e8f0' }}>
                <img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=40" style={{ width: '24px', height: '24px', borderRadius: '50%' }} alt="Luna" />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, flex: 1, color: '#1e293b' }}>Luna (Retriever)</span>
                <button style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '1rem', cursor: 'pointer' }}>×</button>
              </div>
              <button style={{ width: '100%', marginTop: '0.75rem', padding: '0.75rem', borderRadius: '0.75rem', border: '1px dashed #cbd5e1', background: 'none', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>+ Tag Another Animal</button>
            </div>

            <div className="setting-card" style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '1rem' }}>Visibility Settings</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>Publicly Visible</p>
                  <p style={{ margin: 0, fontSize: '0.625rem', color: '#64748b' }}>Shared with all active donors</p>
                </div>
                <div style={{ width: '40px', height: '20px', backgroundColor: '#006d77', borderRadius: '9999px', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ position: 'absolute', right: '2px', top: '2px', width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%' }}></div>
                </div>
              </div>
              <div style={{ backgroundColor: '#e6f4f1', padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid #006d7733' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.875rem' }}>✅</span>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: 700, color: '#006d77' }}>Impact Badge Ready</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {activeTab === 'Recent Uploads' && (
        <div style={{ padding: '0 0 4rem 0' }}>
          <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#006d77', marginBottom: '0.5rem' }}>Snapshots of Happiness</h2>
            <p style={{ color: '#64748b' }}>Check the live feed of documented impact stories.</p>
          </header>
          {recentStories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📸</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No stories published yet</h3>
              <p>Start documenting impact stories to show donors the difference they make.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
              {recentStories.map((upload) => (
                <div key={upload.id} className="animate-fade-in" style={{ position: 'relative' }}>
                  <div style={{ borderRadius: '1.5rem', overflow: 'hidden', height: '300px', marginBottom: '1rem', position: 'relative' }}>
                    <img src={upload.image_url} alt={upload.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    
                    {/* 3 Dots Menu Button */}
                    <button 
                      onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === upload.id ? null : upload.id); }}
                      style={{ 
                        position: 'absolute', 
                        top: '1rem', 
                        right: '1rem', 
                        background: 'rgba(255,255,255,0.9)', 
                        border: 'none', 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        cursor: 'pointer',
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: '#1e293b',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        zIndex: 10
                      }}
                    >
                      ⋮
                    </button>

                    {/* Dropdown Menu */}
                    {openMenuId === upload.id && (
                      <div style={{ 
                        position: 'absolute', 
                        top: '3.5rem', 
                        right: '1rem', 
                        backgroundColor: 'white', 
                        borderRadius: '0.75rem', 
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', 
                        padding: '0.5rem', 
                        zIndex: 20,
                        minWidth: '120px',
                        border: '1px solid #e2e8f0'
                      }}>
                        <button 
                          onClick={() => { setEditingId(upload.id); setEditingTitle(upload.title); setOpenMenuId(null); }}
                          style={{ width: '100%', textAlign: 'left', padding: '0.5rem 1rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#1e293b', borderRadius: '0.375rem' }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          ✏️ Edit Title
                        </button>
                        <button 
                          onClick={() => handleDelete(upload.id)}
                          style={{ width: '100%', textAlign: 'left', padding: '0.5rem 1rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#ef4444', borderRadius: '0.375rem' }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {editingId === upload.id ? (
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <input 
                        type="text" 
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        autoFocus
                        style={{ flex: 1, padding: '0.25rem 0.5rem', borderRadius: '0.375rem', border: '2px solid #006d77', outline: 'none', fontSize: '1rem', fontWeight: 700 }}
                      />
                      <button onClick={() => handleUpdateTitle(upload.id)} style={{ background: '#006d77', color: 'white', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '0.375rem', cursor: 'pointer', fontWeight: 600 }}>Save</button>
                      <button onClick={() => setEditingId(null)} style={{ background: '#e2e8f0', color: '#1e293b', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '0.375rem', cursor: 'pointer', fontWeight: 600 }}>×</button>
                    </div>
                  ) : (
                    <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>{upload.title}</h4>
                  )}
                  <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>{new Date(upload.created_at).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'Pending Review' && (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No stories pending review</h3>
          <p>You're all caught up! Great job keeping our transparency high.</p>
        </div>
      )}
    </div>
  );
}
