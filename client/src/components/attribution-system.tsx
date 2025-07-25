import { useEffect } from 'react';

// Attribution tracking system to prevent platform hopping
export function useAttributionTracking() {
  useEffect(() => {
    // Set attribution cookie when user lands on calculator
    const setAttribution = () => {
      const attribution = {
        source: 'tlfg_calculator',
        timestamp: Date.now(),
        sessionId: Math.random().toString(36).substring(7)
      };
      
      localStorage.setItem('tlfg_attribution', JSON.stringify(attribution));
      
      // Also set a cookie for cross-domain tracking
      document.cookie = `tlfg_ref=${attribution.sessionId}; path=/; max-age=2592000`; // 30 days
    };

    setAttribution();
  }, []);

  return {
    getAttribution: () => {
      const stored = localStorage.getItem('tlfg_attribution');
      return stored ? JSON.parse(stored) : null;
    }
  };
}

// Component to display attribution warning
export function PlatformHoppingWarning() {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 my-6">
      <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important: Application Process</h4>
      <div className="text-sm text-yellow-700 space-y-2">
        <p>
          <strong>To ensure proper service and commission attribution:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>We'll coordinate your application with our preferred partner</li>
          <li>This ensures you receive optimal terms and our ongoing support</li>
          <li>Multiple applications can actually hurt your credit score</li>
          <li>We follow up within 24 hours to ensure proper processing</li>
        </ul>
        <p className="font-medium">
          📞 <strong>Need immediate assistance?</strong> Call Nicholas directly: (479) 883-4314
        </p>
      </div>
    </div>
  );
}

// Lead tracking component for partner applications
export function LeadTracker({ trackingId, partnerName }: { trackingId: string; partnerName: string }) {
  return (
    <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 mt-4">
      <div className="text-sm text-teal-700">
        <p><strong>Your Application ID:</strong> {trackingId}</p>
        <p><strong>Partner:</strong> {partnerName}</p>
        <p><strong>Status:</strong> Tracked & Monitored</p>
        <p className="text-xs mt-2 text-teal-600">
          Reference this ID when speaking with lenders to ensure proper attribution.
        </p>
      </div>
    </div>
  );
}