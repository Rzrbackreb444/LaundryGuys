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

// Component to display autopilot system benefits
export function AutopilotSystemBenefits() {
  return (
    <div className="bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg p-4 my-6">
      <h4 className="font-semibold text-green-800 mb-2">🚀 Autopilot Financing System</h4>
      <div className="text-sm text-green-700 space-y-2">
        <p>
          <strong>Smart Application Routing:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Automated partner selection based on your qualifications</li>
          <li>Priority consideration through established relationships</li>
          <li>Application tracking prevents duplicate submissions</li>
          <li>Optimal terms through strategic partnerships</li>
        </ul>
        <p className="font-medium text-teal-700">
          ⚡ <strong>Zero-Touch Process:</strong> Complete automation from application to funding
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