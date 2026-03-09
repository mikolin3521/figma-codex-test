import type { NavItem } from './types';
import logoSrc from '../assets/logo.png';

type SidebarProps = {
  navItems: NavItem[];
  productName?: string;
  version?: string;
};

export default function Sidebar({
  navItems,
  productName = 'iVPP Wind',
  version = '1.0.0',
}: SidebarProps) {
  return (
    <aside className="rm-sidebar">
      <div className="rm-brand">
        <img src={logoSrc} alt="" aria-hidden="true" />
        <span className="rm-brand-text">Wind</span>
      </div>

      <nav>
        {navItems.map((item) => (
          <a key={item.label} className={item.active ? 'active' : ''} href="#" onClick={(e) => e.preventDefault()}>
            <img src={item.icon} alt="" aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <footer>
        <div>{productName}</div>
        <div>{version}</div>
      </footer>
    </aside>
  );
}
