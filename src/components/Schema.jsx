/**
 * Schéma réseau statique piloté par les données (clé `schema` dans src/data/missions.js).
 * schema = { zones?: [{ x, y, w, h, label, color? }], nodes: [{ id, label, sub?, x, y, kind }],
 *            links: [{ from, to, label?, style?: 'blocked' | 'sync' }], legende?, height? }
 * Repère : 640 de large, `height` de haut (320 par défaut).
 */
const kinds = {
  firewall: { fill: '#FDECEC', stroke: '#C62A2F', tag: 'PARE-FEU' },
  server: { fill: '#E8EFFF', stroke: '#1E5EFF', tag: 'SERVEUR' },
  client: { fill: '#E6F7F4', stroke: '#0B7366', tag: 'CLIENT' },
  switch: { fill: '#F1EAFB', stroke: '#6E3AA8', tag: 'SWITCH' },
  cloud: { fill: '#FFF4E0', stroke: '#9A5B00', tag: 'WAN' },
  vip: { fill: '#0B2545', stroke: '#0B2545', tag: 'IP VIRTUELLE', text: '#fff' },
  users: { fill: '#E6F7F4', stroke: '#0B7366', tag: 'COMPTES' },
  group: { fill: '#F1EAFB', stroke: '#6E3AA8', tag: 'GROUPE' },
  folder: { fill: '#0B2545', stroke: '#0B2545', tag: 'DOSSIER', text: '#fff' },
}
const W = 128
const H = 46

export default function Schema({ schema }) {
  const h = schema.height || 320
  const byId = Object.fromEntries(schema.nodes.map((n) => [n.id, n]))
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-white">
      <svg viewBox={`0 0 640 ${h}`} className="block h-auto w-full" role="img" aria-label={schema.legende || 'Schéma de l’architecture'}>
        {schema.zones?.map((z) => (
          <g key={z.label}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="12" fill={z.color || '#1E5EFF'} fillOpacity="0.05" stroke={z.color || '#1E5EFF'} strokeDasharray="6 5" strokeWidth="1.5" />
            <text x={z.x + 10} y={z.y + 18} fontSize="11" fontWeight="700" fill={z.color || '#1E5EFF'}>
              {z.label}
            </text>
          </g>
        ))}
        {schema.links.map((l, i) => {
          const a = byId[l.from]
          const b = byId[l.to]
          const blocked = l.style === 'blocked'
          const color = blocked ? '#C62A2F' : l.style === 'sync' ? '#6E3AA8' : '#0B2545'
          const mx = (a.x + b.x) / 2
          const my = (a.y + b.y) / 2
          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth="2" strokeDasharray={blocked || l.style === 'sync' ? '7 6' : undefined} />
              {blocked && (
                <g transform={`translate(${a.x + (b.x - a.x) * 0.78} ${a.y + (b.y - a.y) * 0.78})`}>
                  <circle r="9" fill="#C62A2F" />
                  <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              )}
              {l.label && (
                <g>
                  <rect x={mx - l.label.length * 3.2 - 6} y={my - 10} width={l.label.length * 6.4 + 12} height="20" rx="10" fill="#fff" stroke={color} strokeWidth="1.2" />
                  <text x={mx} y={my + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={color}>
                    {l.label}
                  </text>
                </g>
              )}
            </g>
          )
        })}
        {schema.nodes.map((n) => {
          const k = kinds[n.kind] || kinds.server
          return (
            <g key={n.id}>
              <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="10" fill={k.fill} stroke={k.stroke} strokeWidth="1.8" />
              <text x={n.x} y={n.y - 8} textAnchor="middle" fontSize="8.5" fontWeight="800" letterSpacing="0.6" fill={k.text || k.stroke}>
                {k.tag}
              </text>
              <text x={n.x} y={n.y + 6} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={k.text || '#0F172A'}>
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x} y={n.y + 18} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={k.text || '#334155'}>
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {schema.legende && <figcaption className="border-t border-line px-4 py-2.5 text-sm font-medium text-navy">{schema.legende}</figcaption>}
    </figure>
  )
}
