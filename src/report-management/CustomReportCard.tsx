import type { CustomCardItem } from './types';

type CustomReportCardProps = {
  item: CustomCardItem;
  onView?: (id: number) => void;
};

export default function CustomReportCard({ item, onView }: CustomReportCardProps) {
  return (
    <article className="rm-custom-card">
      <header>
        <div className="rm-card-title">
          <img src={item.icon} alt="" aria-hidden="true" />
          <h4>{item.name}</h4>
        </div>
        <button type="button" aria-label="More actions">
          ...
        </button>
      </header>

      <div className="rm-card-owner">
        <img src={item.avatar} alt={item.user} />
        <span>{item.user}</span>
      </div>

      <dl>
        <dt>Category</dt>
        <dd>{item.category}</dd>
        <dt>Duration</dt>
        <dd>{item.duration}</dd>
        <dt>Creation Date</dt>
        <dd>{item.creationDate}</dd>
        <dt>Last Time</dt>
        <dd>{item.lastTime}</dd>
      </dl>

      <div className="rm-chip-row">
        {item.tags.map((tag) => (
          <span key={tag} className="rm-chip">
            {tag}
          </span>
        ))}
      </div>

      <button className="rm-view-btn" type="button" onClick={() => onView?.(item.id)}>
        View
      </button>
    </article>
  );
}
