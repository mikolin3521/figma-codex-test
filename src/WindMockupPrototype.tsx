import './WindMockupPrototype.css';

type WindMockupPrototypeProps = {
  className?: string;
  title?: string;
  badgeText?: string;
  buttonText?: string;
};

const logoAsset = 'https://www.figma.com/api/mcp/asset/bc633145-eda6-4e5b-bc0e-b4cedc015ea4';
const backgroundAsset = 'https://www.figma.com/api/mcp/asset/b06b3a89-832f-4f23-a34e-580b089ac8f1';

export default function WindMockupPrototype({
  className,
  title = 'WIND',
  badgeText = 'OPS',
  buttonText = 'Mockup_Prototypes',
}: WindMockupPrototypeProps) {
  return (
    <section className={`wind-hero ${className ?? ''}`.trim()} aria-label="Wind mockup prototype hero">
      <img className="wind-hero__bg" src={backgroundAsset} alt="" aria-hidden="true" />
      <div className="wind-hero__overlay" aria-hidden="true" />

      <header className="wind-hero__header">
        <img className="wind-hero__logo" src={logoAsset} alt="iVPP" />
      </header>

      <div className="wind-hero__content">
        <span className="wind-hero__badge">{badgeText}</span>
        <h1 className="wind-hero__title">{title}</h1>
        <button className="wind-hero__button" type="button">
          {buttonText}
        </button>
      </div>
    </section>
  );
}
