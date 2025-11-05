import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui';

export default function SettingsPage() {
  return (
    <DashboardLayout
      headerTitle="Settings"
      headerSubtitle="Manage your account and preferences"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Account Settings
          </h2>
          <p className="text-gray-600">
            Manage your account settings and preferences
          </p>
        </div>

        <Card title="Coming Soon">
          <p className="text-gray-600">
            Settings interface will be available here. This will include:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc list-inside">
            <li>Profile management</li>
            <li>Notification preferences</li>
            <li>Security settings</li>
            <li>Integration settings</li>
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}

