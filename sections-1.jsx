// PROBLEMA + SOLUCIÓN — i18n

const Problema = () => {
  const { t } = window.useT();
  const p = t.prob;
  return (
    <section id="problema" data-screen-label="02 Problema" style={{ padding: '120px 0 80px', position: 'relative' }}>
      <div className="container">
        <SectionHead num={p.head} title={p.title} kicker={p.kicker} />

        <div className="grid-12" style={{ alignItems: 'start' }}>
          <div style={{ gridColumn: '1 / 7' }}>
            <h2 className="serif" style={{ fontSize: 'clamp(40px, 5.5vw, 88px)', lineHeight: 0.95, fontWeight: 300, letterSpacing: '-0.03em' }}>
              {p.h2a}<span className="serif-wonk" style={{ fontStyle: 'italic' }}>{p.h2b}</span>{p.h2c}
            </h2>
            <p style={{ marginTop: 32, fontSize: 18, maxWidth: 520, lineHeight: 1.5 }}>
              {p.lede} <em>{p.ledeQ}</em>{p.ledeEnd}
            </p>
          </div>

          <div style={{ gridColumn: '8 / 13' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--ink)', borderRadius: 18, overflow: 'hidden' }}>
              {p.channels.map((c, i) => (
                <div key={i} style={{
                  padding: 24,
                  borderRight: i % 2 === 0 ? '1px solid var(--rule)' : 'none',
                  borderBottom: i < 2 ? '1px solid var(--rule)' : 'none',
                  minHeight: 180,
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  background: i === 1 ? 'var(--ink)' : 'transparent',
                  color: i === 1 ? 'var(--paper)' : 'var(--ink)',
                }}>
                  <span className="mono" style={{ opacity: 0.6 }}>{p.channelTag} {String(i+1).padStart(2,'0')}</span>
                  <div>
                    <div className="serif" style={{ fontSize: 36, fontStyle: 'italic', lineHeight: 1, marginBottom: 8 }}>{c.label}</div>
                    <div style={{ fontSize: 13, opacity: 0.85 }}>{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16, padding: 18, border: '1px dashed var(--ink)', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 16 }}>
              <span className="num-badge" style={{ fontSize: 64, color: 'var(--accent)' }}>↗</span>
              <div>
                <div className="mono" style={{ marginBottom: 4 }}>{p.calloutDate}</div>
                <div style={{ fontSize: 15, lineHeight: 1.4 }}>{p.callout}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Solucion = () => {
  const { t } = window.useT();
  const s = t.sol;
  const [activeMsg, setActiveMsg] = React.useState(0);
  React.useEffect(() => {
    const i = setInterval(() => setActiveMsg(m => (m + 1) % 4), 2200);
    return () => clearInterval(i);
  }, []);

  return (
    <section id="solucion" data-screen-label="03 Solución" style={{ padding: '120px 0 80px', background: 'var(--ink)', color: 'var(--paper)', position: 'relative' }}>
      <div className="container">
        <div className="section-head" style={{ borderColor: 'var(--paper)' }}>
          <div style={{ display: 'flex', gap: 24 }}>
            <span className="section-num">{s.head}</span>
            <span className="section-title">{s.title}</span>
          </div>
          <span className="mono" style={{ opacity: 0.5 }}>{s.kicker}</span>
        </div>

        <div className="grid-12" style={{ alignItems: 'start' }}>
          <div style={{ gridColumn: '1 / 6' }}>
            <h2 className="serif" style={{ fontSize: 'clamp(48px, 6vw, 96px)', lineHeight: 0.92, fontWeight: 300, letterSpacing: '-0.03em' }}>
              <span className="serif-wonk" style={{ fontStyle: 'italic', color: 'var(--accent-2)' }}>{s.h2a}</span>{s.h2b}
              <br />
              {s.h2c}
            </h2>

            <div style={{ display: 'flex', gap: 8, marginTop: 32, flexWrap: 'wrap' }}>
              {['A3', 'Sage', 'Holded', 'Anfix', 'Wolters Kluwer', 'Quipu'].map(x => (
                <span key={x} style={{
                  padding: '10px 16px', border: '1px solid var(--paper)',
                  borderRadius: 999, fontFamily: 'Fraunces, serif',
                  fontStyle: 'italic', fontSize: 18,
                }}>{x}</span>
              ))}
            </div>

            <ul style={{ listStyle: 'none', marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px' }}>
              {s.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14 }}>
                  <span className="tick" style={{ background: 'var(--accent)' }}>
                    <svg viewBox="0 0 12 12" fill="none">
                      <path d="M2 6.5L5 9L10 3" stroke="var(--paper)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span style={{ paddingTop: 2 }}>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ gridColumn: '7 / 13' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 18, alignItems: 'start' }}>
              <div style={{ background: 'var(--paper)', color: 'var(--ink)', borderRadius: 18, padding: 14, border: '1px solid var(--paper)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span className="mono" style={{ fontSize: 9 }}>{s.waLabel}</span>
                  <span className="mono" style={{ fontSize: 9, color: 'var(--accent)' }}>{s.live}</span>
                </div>
                <div className="wa" style={{ height: 420, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="wa-msg">{s.msg1} <span className="wa-time">10:14</span></div>
                    <div className="wa-msg" style={{ background: '#fff', padding: 6 }}>
                      <div className="ph" style={{ height: 80, borderRadius: 6 }}>{s.photoLabel}</div>
                      <div className="wa-time" style={{ marginTop: 4 }}>10:14</div>
                    </div>
                    <div className="wa-msg out" style={{ visibility: activeMsg >= 1 ? 'visible' : 'hidden' }}>{s.msg2}<span className="wa-time" style={{ color: '#4a7c2e' }}>10:14 ✓✓</span></div>
                    <div className="wa-msg" style={{ visibility: activeMsg >= 2 ? 'visible' : 'hidden' }}>{s.msg3} <span className="wa-time">10:15</span></div>
                    <div className="wa-msg out" style={{ visibility: activeMsg >= 3 ? 'visible' : 'hidden' }}>{s.msg4}<span className="wa-time" style={{ color: '#4a7c2e' }}>10:15 ✓✓</span></div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {s.flow.map((step, i) => (
                  <div key={i} style={{
                    border: '1px solid var(--paper)', borderRadius: 12,
                    padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 18,
                    background: i === 1 ? 'var(--accent)' : 'transparent', color: 'var(--paper)',
                  }}>
                    <span className="serif" style={{ fontSize: 32, fontStyle: 'italic', lineHeight: 1, color: i === 1 ? 'var(--paper)' : 'var(--accent-2)' }}>{['①','②','③','④'][i]}</span>
                    <div>
                      <div className="serif" style={{ fontSize: 22, fontStyle: 'italic' }}>{step.t}</div>
                      <div className="mono" style={{ opacity: 0.6, marginTop: 2 }}>{step.s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn" style={{ marginTop: 24, background: 'transparent', borderColor: 'var(--paper)', color: 'var(--paper)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--accent)' }} />
              {s.flowCta}<Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Problema, Solucion });
