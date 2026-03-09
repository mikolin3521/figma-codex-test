import './design-tokens.css';
import './ReportManagementPage.css';
import CustomReportCard from './report-management/CustomReportCard';
import { assets, customCards, defaultCards, navItems } from './report-management/data';
import DefaultReportCard from './report-management/DefaultReportCard';
import Sidebar from './report-management/Sidebar';
import Topbar from './report-management/Topbar';

export default function ReportManagementPage() {
  return (
    <div className="rm-page" aria-label="Report Management dashboard page">
      <Sidebar navItems={navItems} />

      <main className="rm-main">
        <Topbar />

        <section className="rm-content">
          <h1>Report Management</h1>
          <h2>Default</h2>

          <div className="rm-default-grid">
            {defaultCards.map((item) => (
              <DefaultReportCard key={item.title} item={item} iconSrc={assets.defaultCardIcon} />
            ))}
          </div>

          <h2>Custom</h2>
          <div className="rm-custom-grid">
            {customCards.map((item) => (
              <CustomReportCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
