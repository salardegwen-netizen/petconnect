'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function DonationsPage() {
  const [donations, setDonations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    fetchDonations();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('donations_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, () => {
        fetchDonations();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchDonations = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setDonations(data);
        const total = data.reduce((acc, curr) => acc + (curr.amount || 0), 0);
        setTotalAmount(total);
      }
    } catch (error) {
      console.error('Error fetching donations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Oct 12, 2023'; // Fallback for demo
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div>
      <div className="donations-header-row">
        <div>
          <h1 style={{ fontFamily: 'Outfit', fontSize: '2.25rem', fontWeight: 800, color: '#006d77', margin: 0 }}>Donations Management</h1>
          <p style={{ color: '#64748b', marginTop: '0.25rem' }}>Nurturing the generosity that fuels our sanctuary.</p>
        </div>
        {/* Buttons removed per request */}
      </div>

      <div className="donations-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="stat-card donation-stat-teal" style={{ gridColumn: 'span 2' }}>
          <span className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Total Donations this Month</span>
          <div className="stat-value">
            <span className="stat-number" style={{ color: 'white' }}>₱{totalAmount.toLocaleString()}</span>
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>📈 +12% from last month</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active Campaigns</span>
          <div className="stat-value">
            <span className="stat-number">06</span>
          </div>
          <div style={{ display: 'flex', marginTop: '0.5rem' }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#cbd5e1', border: '2px solid white', marginLeft: i > 1 ? '-8px' : '0' }}></div>
            ))}
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#f1f5f9', border: '2px solid white', marginLeft: '-8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.625rem', fontWeight: 700 }}>+3</div>
          </div>
        </div>
      </div>

      <div className="donations-table-card">
        <div className="table-header" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>
          <span>Donor</span>
          <span>Amount</span>
          <span>Date</span>
          <span>Project / Animal</span>
          <span>Status</span>
        </div>
        {isLoading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Loading donations...</div>
        ) : donations.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>No donations found yet.</div>
        ) : donations.map((d) => (
          <div key={d.id} className="table-row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '1.25rem 1.5rem', alignItems: 'center', borderBottom: '1px solid #f1f5f9' }}>
            <div className="donor-info">
              <div className="donor-avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', color: '#006d77', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginRight: '1rem' }}>{d.name?.split(' ').map((n: string) => n[0]).join('') || 'U'}</div>
              <div className="donor-details">
                <h5 style={{ margin: 0, fontSize: '0.9375rem', fontWeight: 700, color: '#1e293b' }}>{d.name || 'Anonymous'}</h5>
                <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>{d.email}</p>
              </div>
            </div>
            <span className="amount-text" style={{ fontWeight: 700, color: '#006d77' }}>₱{d.amount?.toLocaleString()}</span>
            <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{formatDate(d.created_at)}</span>
            <span style={{ fontSize: '0.875rem', color: '#006d77', fontWeight: 500 }}>{d.cause === 'medical-fund' ? 'Medical Fund' : 'Greatest Need'}</span>
            <div>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '9999px', 
                fontSize: '0.625rem', 
                fontWeight: 800, 
                backgroundColor: '#d1fae5',
                color: '#065f46'
              }}>
                Completed
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="recent-doc" style={{ display: 'flex', flexDirection: 'column', padding: '2rem', backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0' }}>
          <div>
            <h4 style={{ color: '#006d77', fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Impact Spotlight</h4>
            <div style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
              <p style={{ fontSize: '1.125rem', color: '#64748b', fontStyle: 'italic', lineHeight: 1.6, flex: 1, margin: 0 }}>
                "Last month, 84% of our donations went directly to medical treatments. Because of our donors, five animals found their forever homes this week alone."
              </p>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <div style={{ textAlign: 'center', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', minWidth: '150px' }}>
                  <span style={{ fontSize: '1.5rem' }}>❤️</span>
                  <h5 style={{ margin: '0.5rem 0 0 0', fontSize: '1.5rem', fontWeight: 800 }}>420</h5>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>Returning Donors</p>
                </div>
                <div style={{ textAlign: 'center', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', minWidth: '150px' }}>
                  <span style={{ fontSize: '1.5rem' }}>💎</span>
                  <h5 style={{ margin: '0.5rem 0 0 0', fontSize: '1.5rem', fontWeight: 800 }}>₱3.2M</h5>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>Corporate Donors</p>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>Dr. Marcus Thorne</p>
              <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Chief Veterinarian</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
