import { useId } from 'react'
import { CodeXml } from 'lucide-react'
import { publicName } from './identity'
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import world from 'world-atlas/land-110m.json'
const portrait = import.meta.env.BASE_URL + 'images/brahyam.webp'

const sphere = geoOrthographic().rotate([77, -14]).translate([300, 295]).scale(212)
const project = geoPath(sphere)
const atlas = world as unknown as Topology<{ land: GeometryCollection }>
const land = project(feature(atlas, atlas.objects.land)) ?? undefined
const grid = project(geoGraticule10()) ?? undefined
const frame = 'M440 35 Q456 14 484 13 L701 7 Q731 7 747 30 L886 236 Q903 262 885 292 L743 533 Q729 556 699 556 H365 Q337 556 322 534 L258 445 Q241 421 256 396 Z'
const stars = Array.from({ length: 120 }, (_, index) => ({
  x: (index * 317 + index * index * 13) % 940,
  y: (index * 107 + index * index * 7) % 542,
  opacity: .18 + (index % 7) * .08,
}))

export function Portrait() {
  return (
    <div className="portrait">
      <svg className="portrait-scene" viewBox="0 0 980 590" aria-hidden="true">
        <defs>
          <radialGradient id="globe-fill" cx=".37" cy=".28" r=".79">
            <stop stopColor="#004a81" />
            <stop offset=".66" stopColor="#032044" />
            <stop offset="1" stopColor="#030e23" />
          </radialGradient>
          <radialGradient id="globe-shade" cx=".35" cy=".2" r=".88">
            <stop offset=".42" stopColor="#031126" stopOpacity="0" />
            <stop offset="1" stopColor="#031126" stopOpacity=".94" />
          </radialGradient>
          <linearGradient id="globe-rim" x2=".7" y2="1">
            <stop stopColor="#7effff" />
            <stop offset=".45" stopColor="#00b5ff" />
            <stop offset="1" stopColor="#06386f" stopOpacity=".2" />
          </linearGradient>
          <pattern id="land-dots" width="4.7" height="4.7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.38" fill="#00d8ff" />
          </pattern>
          <linearGradient id="frame-fill" x2=".8" y2="1">
            <stop stopColor="#082d50" stopOpacity=".62" />
            <stop offset=".52" stopColor="#05152a" stopOpacity=".95" />
            <stop offset="1" stopColor="#061326" />
          </linearGradient>
          <linearGradient id="frame-rim" x2="1" y2="1">
            <stop stopColor="#49f4ff" />
            <stop offset=".55" stopColor="#06c9ff" />
            <stop offset="1" stopColor="#22eeff" />
          </linearGradient>
          <clipPath id="portrait-clip"><path d="M330 0 H775 L895 262 734 558 H343 L244 421 Z" /></clipPath>
        </defs>
        {stars.map(({x, y, opacity}, index) => <circle key={index} cx={x} cy={y} r={index % 19 === 0 ? 2.3 : .8} opacity={opacity} fill={index % 4 === 0 ? '#23e6ff' : '#157eff'} />)}
        <g transform="translate(0 -35)">
          <circle className="globe-rim" cx="300" cy="295" r="212" fill="url(#globe-fill)" stroke="url(#globe-rim)" strokeWidth="3" />
          <path d={grid} fill="none" stroke="#1c80c2" strokeOpacity=".23" strokeWidth=".8" />
          <path d={land} fill="url(#land-dots)" />
          <circle cx="300" cy="295" r="211" fill="url(#globe-shade)" />
          <g fill="none" stroke="#00dbff">
            <ellipse cx="303" cy="339" rx="299" ry="56" transform="rotate(-6 303 339)" strokeWidth="1.7" />
            <ellipse cx="303" cy="273" rx="269" ry="18" transform="rotate(-8 303 273)" strokeOpacity=".62" />
          </g>
          <g fill="#c7ffff" className="orbit-stars">
            <circle cx="55" cy="177" r="3" /><circle cx="166" cy="385" r="3.3" /><circle cx="44" cy="70" r="2.4" />
          </g>
        </g>
        <path d={frame} fill="url(#frame-fill)" className="frame-shadow" />
        <image className="portrait-photo" href={portrait} x="89" y="-6" width="820" height="1078" clipPath="url(#portrait-clip)" aria-hidden="true" />
        <path className="frame-rim" d={frame} fill="none" stroke="url(#frame-rim)" strokeWidth="8" />
        <path d={frame} fill="none" stroke="#a6ffff" strokeOpacity=".8" strokeWidth="1.5" />
        <path className="code-badge" d="M840 25 H950 Q959 25 966 33 L995 74 Q1000 81 995 89 L966 130 Q961 138 950 138 H840 Q831 138 825 130 L795 88 Q790 80 796 72 L825 33 Q831 25 840 25Z" fill="#06162c" stroke="#00d9ff" strokeWidth="2.3" />
      </svg>
      <CodeXml className="code-symbol" aria-hidden="true" strokeWidth={2.35} />
      <span className="sr-only" role="img" aria-label={'Retrato profesional de ' + publicName} />
    </div>
  )
}

const waveRows = Array.from({ length: 34 }, (_, row) => {
  const end = 320 + row * 9
  return `M-100 ${393 + row * 3} C60 ${350 + row * 7},166 ${512 + row * 3},370 ${468 + row * 3} S635 ${410 + row * 4},742 ${355 + row * 3} C843 ${303 + row * 5},877 ${262 + row * 5},967 ${316 + row * 4} S1132 ${471 + row * 3},1311 ${368 + row * 4} S1515 ${229 + row * 2},1644 ${305 + row * 3} C1745 ${351 + row * 3},1800 ${159 + row * 7},1940 ${end - 280}`
})

export function Waves() {
  const gradientId = useId()
  return (
    <svg className="waves" viewBox="0 0 1775 560" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId}>
          <stop stopColor="#123aff" />
          <stop offset=".16" stopColor="#00d4ff" />
          <stop offset=".36" stopColor="#135aff" />
          <stop offset=".49" stopColor="#a4faff" />
          <stop offset=".64" stopColor="#114cff" />
          <stop offset=".87" stopColor="#00deff" />
          <stop offset="1" stopColor="#0066ff" />
        </linearGradient>
      </defs>
      {waveRows.map((path, index) => (
        <g key={path} fill="none" stroke={'url(#' + gradientId + ')'}>
          <path d={path} opacity={.66 - index * .015} strokeWidth={index < 3 ? 1.4 : .65} />
          <path d={path} opacity={.87 - index * .018} strokeWidth={index < 6 ? 1.7 : 1.05} strokeDasharray=".8 7.6" strokeDashoffset={index * 2.2} />
        </g>
      ))}
    </svg>
  )
}
