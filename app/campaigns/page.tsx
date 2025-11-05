import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui';

export default function CampaignsPage() {
  return (
    <DashboardLayout
      headerTitle="Campaigns"
      headerSubtitle="Manage your fundraising campaigns"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Campaign Management
          </h2>
          <p className="text-gray-600">
            View and manage all your fundraising campaigns
          </p>
        </div>

        <Card title="Coming Soon">
          <p className="text-gray-600">
            Campaign management interface will be available here. This will include:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc list-inside">
            <li>Create new campaigns</li>
            <li>Edit existing campaigns</li>
            <li>View campaign performance</li>
            <li>Manage campaign settings</li>
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}

