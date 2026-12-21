// The one page format used by About me, Behind the Work and Contact.

function JournalPage({ tag, color, note, title, sub, visual, kpis, desc, skills, mc, children }) {
  return (
    <div className="f">
      {tag && <p className="f-eye"><i style={{ "--cc": color }} />{tag}<span>{note}</span></p>}
      <h3 className="f-t"><span>{title}</span></h3>
      {sub && <p className="f-sub">{sub}</p>}
      {visual}
      {kpis && (
        <div className="f-k">
          {kpis.map((k, i) => (
            <div key={i}><b className={k[0].startsWith("[") ? "todo" : undefined}>{k[0]}</b><span>{k[1]}</span></div>
          ))}
        </div>
      )}
      {desc && <p className="f-d">{desc}</p>}
      {skills && (
        <div className="f-p" style={{ "--pc": mc || "var(--wine)" }}>
          {skills.map((x, i) => <span key={i}>{x}</span>)}
        </div>
      )}
      {children}
    </div>
  )
}

// a taped photo print
function Print({ src }) {
  return (
    <figure className="prn">
      <img src={`/assets/${src}`} alt="" loading="lazy" />
      <i className="tape" aria-hidden="true" />
    </figure>
  )
}

function Prints({ lay, imgs }) {
  return <div className={`sn ${lay}`}>{imgs.map((src) => <Print key={src} src={src} />)}</div>
}

// About me and Recognition share a spread, laid out like the Figma "About me" board

// A highlighter stroke that follows the letters: tall over capitals and ascenders, lower over
// short letters and the space, with slanted steps between them and a slightly uneven bottom
const TALL = /[A-Zbdfhklt0-9]/
function LetterHighlight({ text }) {
  const chars = [...text]
  const lvl = chars.map((c) => (c === " " ? 44 : TALL.test(c) ? 0 : 30))
  const mid = (a, b) => (a + b) / 2
  return (
    <span className="lt-w" aria-label={text}>
      {chars.map((c, i) => {
        const prev = i ? lvl[i - 1] : lvl[i] + 22
        const next = i < chars.length - 1 ? lvl[i + 1] : lvl[i] + 6
        const jit = ((i * 37) % 7) - 3
        const shape = `polygon(0 ${mid(prev, lvl[i])}%,50% ${lvl[i] + jit}%,100% ${mid(lvl[i], next)}%,100% ${96 - ((i * 53) % 5)}%,0 ${96 - (((i - 1) * 53 + 530) % 5)}%)`
        return <span key={i} className="ch" aria-hidden="true" style={{ "--hl": shape }}>{c === " " ? "\u00a0" : c}</span>
      })}
    </span>
  )
}

export function AboutPage({ page: o }) {
  return (
    <div className="f">
      {/* the title and paragraph on the left, the photo beside them running their full height */}
      <div className="ab-row">
        <div>
          <h3 className="hl-t lt no-hl"><LetterHighlight text={o.title} /></h3>
          <p className="ab-p">{o.intro}</p>
        </div>
        <figure className="ab-pol ab-me">
          <img src="/assets/cover-photo.jpg" alt="Portrait of Rhea" />
          <i className="tape" aria-hidden="true" />
        </figure>
      </div>
      <div className="ab-pills sm">{o.skills.map((x) => <span key={x}>{x}</span>)}</div>
      <h4 className="mono-l xp-h">Experience</h4>
      {/* a timeline: one dot per role on a single rail, ending on an open dot for what comes next */}
      <ol className="xp">
        {o.timeline.map((t) => (
          <li key={t.when}>
            <span className="yr">{t.when.replace(/\s*—\s*/, " – ")}</span>
            <b>{t.role}</b><small>{t.org}</small>
            <p>{t.text}</p>
          </li>
        ))}
        <li className="nx"><span className="yr">Next</span><small>… you?</small></li>
      </ol>
    </div>
  )
}

export function AwardsPage({ page: o }) {
  return (
    <div className="f aw-pg">
      <h4 className="mono-l top">Recognition &amp; achievements</h4>
      {/* titled like the project pages: the plain part in grey, the rest in italic ink */}
      <h3 className="aw-t">{o.awardsTitle[0]} <em>{o.awardsTitle[1]}</em></h3>
      {/* a quiet list: the year on the left, the award, then who issued it and its scope */}
      <ol className="aw4">
        {o.awards.map((a) => {
          const [, issuer = a[1], year = ""] = a[1].match(/^Issued by (.*?)\s*—\s*(\d{4})$/) || []
          return (
            <li key={a[0]}>
              <span className="yr">{year}</span>
              <div><b>{a[0]}</b><small>{issuer}<i className={`sc ${/^international/i.test(a[2]) ? "intl" : "natl"}`}>{a[2].replace(/ competition$/i, "")}</i></small></div>
            </li>
          )
        })}
      </ol>
      <a className="see-more" href={o.moreAwards} target="_blank" rel="noopener">see more</a>
    </div>
  )
}

// first page of a Behind the Work story
export function SnapshotPage({ page: o }) {
  return <JournalPage {...o} color="var(--orange)" visual={<Prints lay={o.lay} imgs={o.imgs} />} />
}

// follow-up page: more prints, with a handwritten caption when there is one
export function SnapshotMorePage({ page: o }) {
  return (
    <div className="f">
      {o.hand && <p className="sn-h"><span>{o.hand}</span></p>}
      <Prints lay={o.lay} imgs={o.imgs} />
    </div>
  )
}

// solid icons for the contact links (24px grid): a filled shape with its details cut out in the tile's colour
const ICONS = {
  mail: <><rect x="2" y="4.5" width="20" height="15" rx="3.5" /><path className="cut" d="m5.5 8.5 6.5 4.8 6.5-4.8" /></>,
  linkedin: <><rect x="2" y="2" width="20" height="20" rx="5" /><path className="cut" d="M7.6 10.6v6.2M7.6 7.4v.01M11.4 16.8v-6.2M11.4 13.4c0-1.8 1.1-2.9 2.6-2.9s2.4 1.1 2.4 2.9v3.4" /></>,
  file: <><path d="M13.6 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8.4z" /><path className="cut" d="M12 10.5v6.5M9 14.2l3 3 3-3" /></>,
}

export function ContactPage({ page: o }) {
  return (
    <JournalPage {...o}>
      <figure className="ct-pol">
        <span className="ct-ptape" aria-hidden="true" />
        <img src={`/assets/${o.photo}`} alt={o.photoAlt} />
      </figure>
      <div className="ct-icons">
        {o.links.map((l) => (
          <a key={l.label} className="ct-ic" href={l.href} {...(l.external && { target: "_blank", rel: "noopener" })}>
            <b>{l.label}</b>
            <span className="ct-ico"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[l.icon]}</svg></span>
            <i aria-hidden="true" {...(l.external && { "data-x": "" })}>{l.external ? "↗" : "→"}</i>
          </a>
        ))}
      </div>
    </JournalPage>
  )
}

