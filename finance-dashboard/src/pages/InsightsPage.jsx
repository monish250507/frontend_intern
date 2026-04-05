import { InsightsSection } from '../components/insights/InsightsSection.jsx';

export default function InsightsPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#F0F0F5] mb-2" style={{ fontFamily: 'DM Sans' }}>
          Financial Insights
        </h1>
        <p className="text-[#6B6B80]" style={{ fontFamily: 'DM Sans' }}>
          Patterns and observations from your financial activity
        </p>
      </div>

      {/* Insights Section */}
      <InsightsSection />
    </div>
  );
};
