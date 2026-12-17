import { useEffect, useState } from 'react';
import { PRODUCT } from '../content.js';

const ICONS = {
  customer: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M19 8v6', 'M22 11h-6'],
  order: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
  revenue: ['M22 7 13.5 15.5 8.5 10.5 2 17', 'M16 7h6v6'],
  leads: ['M3 3v18h18', 'M7 15l4-4 3 3 5-6'],
  check: ['M20 6 9 17l-5-5'],
  wallet: ['M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1', 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4'],
  heart: ['M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z'],
  comment: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
  send: ['m22 2-7 20-4-9-9-4Z', 'M22 2 11 13'],
  bookmark: ['m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z'],
  plus: ['M12 5v14', 'M5 12h14'],
  rocket: ['M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z', 'M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z', 'M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0', 'M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5'],
  target: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z', 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  handshake: ['m11 17 2 2a1 1 0 1 0 3-3', 'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7 .9l.6.6', 'm21 3 1 11h-2', 'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3', 'M3 4h8'],
  live: ['M12 12h.01', 'M8.5 8.5a5 5 0 0 0 0 7', 'M15.5 8.5a5 5 0 0 1 0 7', 'M5.6 5.6a9 9 0 0 0 0 12.8', 'M18.4 5.6a9 9 0 0 1 0 12.8'],
};

export function Ico({ name, size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function Spark({ points, w = 120, h = 34 }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const xy = points.map((p, i) => [(i / (points.length - 1)) * w, h - 3 - ((p - min) / (max - min || 1)) * (h - 6)]);
  const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
      <path className="spark__area" d={`${d} L${w} ${h} L0 ${h} Z`} />
      <path className="spark__line" d={d} />
      <circle cx={xy[xy.length - 1][0]} cy={xy[xy.length - 1][1]} r="3" />
    </svg>
  );
}

/** Notification-style result cards that pop in one after another over a photo. */
export function OutcomeStack({ items, side = 'right' }) {
  return (
    <div className={`outcomes outcomes--${side}`}>
      {items.map((o, i) => (
        <div key={o.title} className={`oc oc--${o.type}`} style={{ '--d': `${0.5 + i * 0.7}s` }}>
          <span className="oc__icon">
            <Ico name={o.type} />
          </span>
          <div className="oc__body">
            <strong>{o.title}</strong>
            {o.text && <small>{o.text}</small>}
            {o.big && (
              <div className="oc__metric">
                <b>{o.big}</b>
                {o.delta && <em>{o.delta}</em>}
              </div>
            )}
          </div>
          {o.spark && <Spark points={o.spark} w={92} h={34} />}
          {o.bars && (
            <div className="oc__bars" aria-hidden="true">
              {o.bars.map((b, j) => (
                <span key={j} style={{ height: `${b}%` }} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** Laptop (PULSE dashboard) + phone (the live Instagram ad) + floating result cards. */
export function ProductVisual({ active }) {
  const [likes, setLikes] = useState(PRODUCT.ad.likes - 40);
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => {
      setLikes((l) => l + 1 + Math.floor(Math.random() * 3));
      setBeat((b) => b + 1);
    }, 1600);
    return () => clearInterval(t);
  }, [active]);

  return (
    <div className="pv" aria-label="PULSE dashboard on a laptop and a live Instagram ad on a phone (example)">
      {/* laptop */}
      <div className="pv-laptop">
        <div className="pv-screen">
          <aside className="pv-side">
            <span className="pv-side__logo" />
            <i className="is-on" />
            <i />
            <i />
          </aside>
          <div className="pv-main">
            <div className="pv-head">
              <div>
                <small>Welcome back</small>
                <strong>{PRODUCT.business}</strong>
              </div>
              <span className="pv-new">
                <Ico name="plus" size={10} /> New campaign
              </span>
            </div>
            <div className="pv-kpis">
              {PRODUCT.kpis.map((k) => (
                <div key={k.label} className={k.hero ? 'is-hero' : ''}>
                  <small>{k.label}</small>
                  <strong>{k.value}</strong>
                </div>
              ))}
            </div>
            <div className="pv-chart">
              <div className="pv-chart__head">
                <small>Revenue from ads</small>
                <small className="pv-sync">
                  <i /> Synced from Meta
                </small>
              </div>
              <Spark points={PRODUCT.chart} w={300} h={70} />
            </div>
            <div className="pv-rows">
              {PRODUCT.campaigns.map((c) => (
                <div key={c.name} className="pv-row">
                  <span>{c.name}</span>
                  <em className={c.status === 'Live' ? 'is-live' : ''}>{c.status}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pv-base" />
      </div>

      {/* phone with the live ad */}
      <div className="pv-phone">
        <div className="pv-phone__screen">
          <span className="pv-phone__notch" />
          <div className="pv-post__head">
            <span className="pv-avatar">R</span>
            <span>
              <b>{PRODUCT.ad.handle}</b>
              <small>Sponsored</small>
            </span>
          </div>
          <div className="pv-post__img">
            <img src="/images/empower.jpg" alt="" />
            <div className="pv-post__offer">
              <small>{PRODUCT.ad.headline}</small>
              <strong>{PRODUCT.ad.offer}</strong>
            </div>
            <span key={beat} className="pv-heartpop">
              <Ico name="heart" size={30} />
            </span>
          </div>
          <div className="pv-post__cta">
            Shop now <span>›</span>
          </div>
          <div className="pv-post__actions">
            <span key={`h${beat}`} className="pv-like">
              <Ico name="heart" size={14} />
            </span>
            <Ico name="comment" size={14} />
            <Ico name="send" size={14} />
            <span className="pv-save">
              <Ico name="bookmark" size={14} />
            </span>
          </div>
          <div className="pv-post__likes">{likes.toLocaleString('en-IN')} likes</div>
        </div>
      </div>

      {/* floating cards */}
      <div className="pv-card pv-card--approved" style={{ '--d': '0.4s' }}>
        <span className="pv-card__icon pv-card__icon--green">
          <Ico name="check" size={15} />
        </span>
        <span>
          <small>Admin review</small>
          <strong>Approved</strong>
        </span>
      </div>
      <div className="pv-card pv-card--budget" style={{ '--d': '0.6s' }}>
        <span className="pv-card__icon">
          <Ico name="wallet" size={15} />
        </span>
        <span>
          <small>Daily budget</small>
          <strong>₹500/day</strong>
        </span>
      </div>
      <div className="pv-card pv-card--customer" style={{ '--d': '1.2s' }}>
        <span className="pv-card__icon pv-card__icon--green">
          <Ico name="customer" size={15} />
        </span>
        <span>
          <small>Customers added this month</small>
          <strong className="pv-green">+300 customers</strong>
        </span>
      </div>
      <div className="pv-card pv-card--revenue" style={{ '--d': '1.6s' }}>
        <span>
          <small>Revenue this month</small>
          <strong className="pv-green">+38%</strong>
        </span>
        <Spark points={[8, 10, 9, 13, 15, 14, 19, 24]} w={64} h={26} />
      </div>
      <div className="pv-live" style={{ '--d': '0.9s' }}>
        <i /> Live on Instagram
      </div>
    </div>
  );
}

/** "Scale your business online": the three benefits from the manager's artwork. */
export function Benefits({ items }) {
  return (
    <div className="benefits">
      {items.map((b, i) => (
        <div key={b.text} className="benefits__item" style={{ '--d': `${0.5 + i * 0.15}s` }}>
          <Ico name={b.icon} size={22} />
          <span>{b.text}</span>
        </div>
      ))}
    </div>
  );
}

/** "Turn clicks into customers": big line with a glowing heartbeat, light style. */
export function ClicksVisual() {
  return (
    <div className="cv">
      <p className="cv__chips">Facebook · Instagram · Ads</p>
      <p className="cv__title">
        Turn clicks
        <br />
        into <span>customers.</span>
      </p>
      <svg className="cv__beat" viewBox="0 0 600 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90 H250 l14 -12 l12 12 h16 l18 -72 l24 112 l18 -82 l14 40 h24 l12 -12 l10 12 H600" />
      </svg>
    </div>
  );
}
