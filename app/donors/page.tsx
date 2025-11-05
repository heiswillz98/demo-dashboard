import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui';

export default function DonorsPage() {
  return (
    <DashboardLayout
      headerTitle="Donors"
      headerSubtitle="Manage your donor database"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Donor Management
          </h2>
          <p className="text-gray-600">
            View and manage all your donors
          </p>
        </div>

        <Card title="Coming Soon">
          <p className="text-gray-600">
            Donor management interface will be available here. This will include:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc list-inside">
            <li>Donor database and search</li>
            <li>Donation history</li>
            <li>Donor segmentation</li>
            <li>Communication tools</li>
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}

