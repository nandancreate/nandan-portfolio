import { currently } from "../data/content";

export function Currently() {
  return (
    <section className="section section-reveal">
      <div className="section-label">
        <span>Currently</span>
      </div>

      <div className="currently-grid">
        {currently.map((item) => (
          <div className="currently-item" key={item.label}>
            <div className="currently-head">
              <span className="status-dot" />
              <small>{item.label}</small>
            </div>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
