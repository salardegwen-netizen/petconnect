'use client';

import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const recentDocs = [
    { id: 1, title: 'Morning Kibble - Sector B', meta: 'Uploaded by Marcus • 2 hours ago', status: 'Verified', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100' },
    { id: 2, title: 'Vet Check: Luna', meta: 'Uploaded by Sarah • 4 hours ago', status: 'Pending', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=100' },
    { id: 3, title: 'Supplement Routine', meta: 'Uploaded by Marcus • 6 hours ago', status: 'Verified', img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div>
      <header className="dashboard-header">
        <h1>Impact Dashboard</h1>
        <p>Monitor and document our progress in providing sanctuary and care for every rescue. Your evidence fuels our transparency.</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Meals Provided</span>
          <div className="stat-value">
            <span className="stat-number">12,482</span>
            <span className="stat-delta">📈 +12%</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Animals Helped</span>
          <div className="stat-value">
            <span className="stat-number">458</span>
            <span className="stat-delta">📈 +5%</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Documented Proof</span>
          <div className="stat-value">
            <span className="stat-number">3,129</span>
            <span className="stat-delta" style={{ color: '#006d77' }}>🎯 98%</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <div className="upload-card">
          <div className="upload-icon">☁️</div>
          <h2>Upload Evidence</h2>
          <p>Drag and drop photos of sanctuary animals receiving food, medical attention, or play time.</p>
          <Link href="/admin/upload-evidence" className="select-files-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            📂 Select Files
          </Link>
          <p style={{ fontSize: '0.625rem', marginTop: '1rem', color: '#94a3b8' }}>Supports JPG, PNG, and MP4 up to 50MB</p>
        </div>

        <div className="recent-doc">
          <div className="section-title-row">
            <h3>Recent Documentation</h3>
            <Link href="#" className="view-all-link">View All</Link>
          </div>
          <div className="doc-list">
            {recentDocs.map((doc) => (
              <div key={doc.id} className="doc-item">
                <img src={doc.img} alt={doc.title} className="doc-img" />
                <div className="doc-info">
                  <h4>{doc.title}</h4>
                  <p>{doc.meta}</p>
                </div>
                <span className={`doc-status ${doc.status === 'Verified' ? 'status-verified' : 'status-pending'}`}>
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="impact-goal-card">
        <div className="goal-header">
          <div className="goal-title">
            <h3>Monthly Impact Goal</h3>
            <p>Documenting 5,000 daily care interactions</p>
          </div>
          <div className="goal-percentage">
            <h2>74%</h2>
            <p>Progress to Target</p>
          </div>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: '74%' }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link href="/admin/upload-evidence" style={{ textDecoration: 'none', background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ☁️ Upload Evidence
          </Link>
        </div>
      </div>
    </div>
  );
}
