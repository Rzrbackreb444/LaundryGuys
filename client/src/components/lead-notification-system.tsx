import { useEffect, useState } from 'react';
import { Bell, CheckCircle, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LeadNotification {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'info';
  timestamp: string;
  actionRequired?: boolean;
}

// Real-time lead monitoring for Nicholas
export function LeadNotificationSystem() {
  const [notifications, setNotifications] = useState<LeadNotification[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check for new leads every 30 seconds
    const interval = setInterval(async () => {
      try {
        const response = await fetch('/api/leads/recent');
        if (response.ok) {
          const recentLeads = await response.json();
          
          // Create notifications for new leads
          const newNotifications = recentLeads.map((lead: any) => ({
            id: lead.trackingId,
            message: `New Lead: ${lead.fullName} - ${lead.loanAmount} (${lead.recommendedPartner})`,
            type: 'success' as const,
            timestamp: lead.timestamp,
            actionRequired: true
          }));

          if (newNotifications.length > 0) {
            setNotifications(prev => [...newNotifications, ...prev].slice(0, 10));
            setIsVisible(true);
          }
        }
      } catch (error) {
        console.error('Error checking for new leads:', error);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <Bell className="w-5 h-5 text-teal-primary mr-2" />
          <h3 className="font-semibold text-gray-900">Lead Alerts</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-gray-600"
        >
          ×
        </Button>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-3 rounded-lg border-l-4 ${
              notification.type === 'success' 
                ? 'bg-green-50 border-green-400' 
                : notification.type === 'warning'
                ? 'bg-yellow-50 border-yellow-400'
                : 'bg-blue-50 border-blue-400'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {notification.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(notification.timestamp).toLocaleString()}
                </p>
              </div>
              {notification.actionRequired && (
                <div className="flex space-x-1 ml-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.location.href = 'tel:+14798834314'}
                    className="text-xs"
                  >
                    <Phone className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Partner referral tracking component
export function PartnerReferralTracker({ trackingId, partnerName, applicantName }: {
  trackingId: string;
  partnerName: string;
  applicantName: string;
}) {
  return (
    <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <CheckCircle className="w-5 h-5 text-teal-primary mr-2" />
        <h4 className="font-semibold text-teal-primary">Application Tracked</h4>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Applicant:</span>
          <span className="font-medium">{applicantName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Partner:</span>
          <span className="font-medium">{partnerName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tracking ID:</span>
          <span className="font-mono text-xs bg-white px-2 py-1 rounded border">
            {trackingId}
          </span>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-teal-200">
        <div className="flex items-center text-xs text-teal-600">
          <Clock className="w-3 h-3 mr-1" />
          <span>Follow-up scheduled within 24 hours</span>
        </div>
      </div>
    </div>
  );
}