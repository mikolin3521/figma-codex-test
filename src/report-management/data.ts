import type { CustomCardItem, DefaultCardItem, NavItem } from './types';

const chartBarAsset = 'https://www.figma.com/api/mcp/asset/af7ee521-911b-424b-8683-536decdb2a2a';
const toolAsset = 'https://www.figma.com/api/mcp/asset/d906a5fe-0362-44c2-870b-526246556432';
const reportAsset = 'https://www.figma.com/api/mcp/asset/9899165e-a2f5-4cf2-bd4f-0fe8247dfa54';
const speedboatAsset = 'https://www.figma.com/api/mcp/asset/4dce9b71-9e0d-47ce-bc2b-0c8bbf0f0e7c';
const usersAsset = 'https://www.figma.com/api/mcp/asset/199d93cd-c847-4c3b-8e20-2c28e69d35e8';
const buildingAsset = 'https://www.figma.com/api/mcp/asset/589b2347-4325-4aa4-bca7-7f17d8baf519';
const avatarAsset = 'https://www.figma.com/api/mcp/asset/50c8850f-556a-48a8-8c8b-d12021bddd49';
const pieAsset = 'https://www.figma.com/api/mcp/asset/335e8625-ad64-47d9-a37f-a352064c6900';

export const assets = {
  logo: '/sidebar-logo.svg',
  building: buildingAsset,
  defaultCardIcon: '/default-card-icon.svg',
};

export const navItems: NavItem[] = [
  { icon: chartBarAsset, label: 'Info Overview' },
  { icon: buildingAsset, label: 'Asset Management' },
  { icon: reportAsset, label: 'Report Center', active: true },
  { icon: toolAsset, label: 'Event Management' },
  { icon: reportAsset, label: 'Data Record Management' },
  { icon: speedboatAsset, label: 'Dispatch Management' },
  { icon: usersAsset, label: 'System Management' },
];

export const defaultCards: DefaultCardItem[] = ['Owner', 'CC Owner', 'CC Operator', 'SLA Provider'].map((title) => ({
  title,
  description: 'View detailed information on the total power generation of the power station',
}));

export const customCards: CustomCardItem[] = Array.from({ length: 7 }).map((_, i) => ({
  id: i + 1,
  name: 'Name',
  user: 'Celine',
  avatar: avatarAsset,
  icon: pieAsset,
  tags: ['PR', 'CF', 'EFH', '+3'],
  category: 'Trend chart',
  duration: 'Month',
  creationDate: '2025-05-01',
  lastTime: '2025-06-01',
}));
