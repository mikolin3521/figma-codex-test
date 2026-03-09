import './ColorGuidance.css';

type Tone = { step: string; hex: string };

type Palette = {
  name: string;
  tones: Tone[];
};

const steps = ['0', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];

const palettes: Palette[] = [
  {
    name: 'Primary',
    tones: ['FFFFFF', 'FFF4ED', 'FFE6D5', 'FECAAA', 'FDA474', 'FB743C', 'F94F16', 'E0320B', 'C2240C', '9A1E12', '7C1C12', '430A07'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Secondary',
    tones: ['FFFFFF', 'FCF6F0', 'F8EADC', 'F2D7C1', 'E6B28B', 'DB8A5C', 'D36D3C', 'C55731', 'A4432A', '833729', '6A3024', '391711'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Accent',
    tones: ['FFFFFF', 'FCF5FE', 'F8EAFD', 'F0D3FB', 'E8B7F8', 'DC95F0', 'C57AE1', 'AE52C7', '9327A4', '7A2286', '66216E', '420949'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Error',
    tones: ['FFFFFF', 'FFF1F2', 'FFE0E3', 'FFC7CC', 'FF9FA7', 'FF6874', 'FA3949', 'E61728', 'C31221', 'A1131F', '86161F', '49060C'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Warning',
    tones: ['FFFFFF', 'FFF8ED', 'FFEFD4', 'FFDCA8', 'FFC270', 'FF9D37', 'FF7B07', 'F06406', 'C74A07', '9E3A0E', '7F330F', '451705'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Info',
    tones: ['FFFFFF', 'ECFAFF', 'D4F2FF', 'B2E9FF', '7DDEFF', '40C8FF', '14A8FF', '0087FF', '006FFF', '005ED9', '084DA0', '0A2F61'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Success',
    tones: ['FFFFFF', 'E9FFE5', 'CDFFC7', '9FFF96', '64FD59', '33F328', '10DA08', '05AE02', '078A07', '0C680C', '0F5812', '023105'].map((hex, i) => ({ step: steps[i], hex })),
  },
  {
    name: 'Gray',
    tones: ['FFFFFF', 'F6F7F9', 'ECEFF2', 'D4DAE3', 'AFBACA', '8396AD', '637994', '4F617A', '414F63', '384354', '2A313C', '212630'].map((hex, i) => ({ step: steps[i], hex })),
  },
];

const roleSwatches = [
  { label: 'Primary', token: 'P-600', bg: '#E0320B', fg: '#FFFFFF' },
  { label: 'On Primary', token: 'P-50', bg: '#FFFFFF', fg: '#E0320B' },
  { label: 'Primary Container', token: 'P-100', bg: '#FFE6D5', fg: '#C2240C' },
  { label: 'On Primary Container', token: 'P-700', bg: '#C2240C', fg: '#FFF4ED' },
  { label: 'Secondary', token: 'S-600', bg: '#C55731', fg: '#FFFFFF' },
  { label: 'On Secondary', token: 'S-50', bg: '#FFFFFF', fg: '#C55731' },
  { label: 'Secondary Container', token: 'S-100', bg: '#F8EADC', fg: '#A4432A' },
  { label: 'On Secondary Container', token: 'S-700', bg: '#A4432A', fg: '#FCF6F0' },
  { label: 'Accent', token: 'A-600', bg: '#AE52C7', fg: '#FFFFFF' },
  { label: 'On Accent', token: 'A-50', bg: '#FFFFFF', fg: '#AE52C7' },
  { label: 'Accent Container', token: 'A-100', bg: '#F8EAFD', fg: '#9327A4' },
  { label: 'On Accent Container', token: 'A-700', bg: '#9327A4', fg: '#FCF5FE' },
];

const semanticSwatches = [
  { label: 'Error', token: 'E-600', bg: '#E61728', fg: '#FFFFFF' },
  { label: 'On Error', token: 'E-600', bg: '#FFFFFF', fg: '#E61728' },
  { label: 'Error Container', token: 'E-100', bg: '#FFE0E3', fg: '#C31221' },
  { label: 'On Error Container', token: 'E-700', bg: '#C31221', fg: '#FFF1F2' },
  { label: 'Warning', token: 'W-600', bg: '#F06406', fg: '#FFFFFF' },
  { label: 'On Warning', token: 'W-600', bg: '#FFFFFF', fg: '#F06406' },
  { label: 'Warning Container', token: 'W-100', bg: '#FFEFD4', fg: '#C74A07' },
  { label: 'On Warning Container', token: 'W-700', bg: '#C74A07', fg: '#FFF8ED' },
  { label: 'Info', token: 'I-600', bg: '#0087FF', fg: '#FFFFFF' },
  { label: 'On Info', token: 'I-600', bg: '#FFFFFF', fg: '#0087FF' },
  { label: 'Info Container', token: 'I-100', bg: '#D4F2FF', fg: '#006FFF' },
  { label: 'On Info Container', token: 'I-700', bg: '#006FFF', fg: '#ECFAFF' },
  { label: 'Success', token: 'S-600', bg: '#05AE02', fg: '#FFFFFF' },
  { label: 'On Success', token: 'S-600', bg: '#FFFFFF', fg: '#05AE02' },
  { label: 'Success Container', token: 'S-100', bg: '#CDFFC7', fg: '#078A07' },
  { label: 'On Success Container', token: 'S-700', bg: '#078A07', fg: '#E9FFE5' },
];

function toneTextColor(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return luminance > 0.62 ? '#2A313C' : '#FFFFFF';
}

function SwatchRow({ name, tones }: Palette) {
  return (
    <div className="cg-row">
      <div className="cg-row-name">{name}</div>
      <div className="cg-tones">
        {tones.map((tone) => (
          <div key={`${name}-${tone.step}`} className="cg-tone" style={{ backgroundColor: `#${tone.hex}`, color: toneTextColor(tone.hex) }}>
            <div className="cg-tone-step">{tone.step}</div>
            <div className="cg-tone-hex">{tone.hex}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoleBlock({ title, items }: { title: string; items: { label: string; token: string; bg: string; fg: string }[] }) {
  return (
    <section className="cg-block">
      <h3>{title}</h3>
      <div className="cg-role-grid">
        {items.map((item) => (
          <div key={`${title}-${item.label}`} className="cg-role" style={{ backgroundColor: item.bg, color: item.fg }}>
            <span>{item.label}</span>
            <span>{item.token}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ColorGuidance() {
  return (
    <section className="color-guidance" aria-label="Design system color guidance">
      <header className="cg-header">
        <p>Wind</p>
        <h2>Color Guidance</h2>
      </header>

      <div className="cg-layout">
        <div className="cg-left">
          <div className="cg-subtitle">Tonal Palettes</div>
          {palettes.map((palette) => (
            <SwatchRow key={palette.name} name={palette.name} tones={palette.tones} />
          ))}
        </div>

        <div className="cg-right">
          <RoleBlock title="Light Theme" items={roleSwatches} />
          <RoleBlock title="Semantic" items={semanticSwatches} />
        </div>
      </div>
    </section>
  );
}
