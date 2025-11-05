import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui';

export default function ReportsPage() {
  return (
    <DashboardLayout
      headerTitle="Reports"
      headerSubtitle="Generate compliance and analytics reports"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Compliance & Analytics Reports
          </h2>
          <p className="text-gray-600">
            Generate and download reports for compliance and analysis
          </p>
        </div>

        <Card title="Coming Soon">
          <p className="text-gray-600">
            Report generation interface will be available here. This will include:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc list-inside">
            <li>FEC-compliant contribution reports</li>
            <li>Weekly and monthly automatic reports</li>
            <li>Custom date range reports</li>
            <li>Export to CSV/PDF</li>
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}

