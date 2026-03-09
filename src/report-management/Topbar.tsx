type TopbarProps = {
  planName?: string;
  onExport?: () => void;
  onCreateReport?: () => void;
};

export default function Topbar({
  planName = 'Intelligent Cloud Plus',
  onExport,
  onCreateReport,
}: TopbarProps) {
  return (
    <header className="rm-topbar">
      <div className="rm-plan">{planName}</div>
      <div className="rm-tools">
        <button type="button" onClick={onExport}>
          Export
        </button>
        <button type="button" className="solid" onClick={onCreateReport}>
          Create Report
        </button>
      </div>
    </header>
  );
}
