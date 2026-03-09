import type { DefaultCardItem } from './types';
import type { CSSProperties } from 'react';

type DefaultReportCardProps = {
  item: DefaultCardItem;
  iconSrc: string;
};

export default function DefaultReportCard({ item, iconSrc }: DefaultReportCardProps) {
  const iconStyle = {
    '--rm-default-icon': `url(${iconSrc})`,
  } as CSSProperties;

  return (
    <article className="rm-default-card">
      <div className="rm-default-icon-wrap" style={iconStyle} aria-hidden="true" />
      <h4>{item.title}</h4>
      <p>{item.description}</p>
    </article>
  );
}
