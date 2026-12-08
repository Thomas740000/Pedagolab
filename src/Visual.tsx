import { Activity, Atom, BrainCircuit, Crosshair, ScanLine, Sparkles } from 'lucide-react'

export function Anatomy({compact=false}:{compact?:boolean}) {
 return <div className={'anatomy '+(compact?'anatomy-small':'')} aria-hidden="true">
   <div className="anatomy-glow"/><div className="anatomy-ring ring-one"/><div className="anatomy-ring ring-two"/><div className="anatomy-ring ring-three"/>
   <svg className="anatomy-svg" viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="bone" x1="80" y1="40" x2="300" y2="350"><stop stopColor="#d8f8ff"/><stop offset=".45" stopColor="#78c8e9"/><stop offset="1" stopColor="#2567ce"/></linearGradient><linearGradient id="organ" x1="90" y1="90" x2="270" y2="260"><stop stopColor="#68d9ef" stopOpacity=".48"/><stop offset="1" stopColor="#2a69c8" stopOpacity=".10"/></linearGradient></defs>
    <circle cx="180" cy="180" r="153" stroke="#9ed4eb" strokeOpacity=".22" strokeDasharray="3 9"/>
    <path d="M143 66c-3-22 16-42 37-42 23 0 40 20 37 43-2 19-13 32-23 40l-2 19h-24l-2-19c-14-11-21-25-23-41Z" fill="url(#organ)" stroke="url(#bone)" strokeWidth="2"/>
    <path d="M168 110v17m24-17v17m-51 10c-20 6-43 15-53 35-12 24-10 67 0 100m131-135c20 6 43 15 53 35 12 24 10 67 0 100" stroke="url(#bone)" strokeWidth="3" strokeLinecap="round"/>
    <path d="M140 132c18 10 59 11 80 0 13 6 23 15 28 30l-10 97-22 45h-72l-22-45-10-97c5-15 14-24 28-30Z" fill="url(#organ)" stroke="url(#bone)" strokeWidth="2"/>
    <path d="M180 131v174M124 160c30 28 82 29 112 0M120 185c32 26 87 26 120 0M121 210c31 22 87 22 118 0M125 234c30 17 79 17 110 0M134 259c24 9 69 9 92 0" stroke="#9cdef5" strokeOpacity=".75" strokeWidth="2"/>
    <path d="M144 155c-15 7-16 54-4 72 9 13 24 15 35 5l-1-74c-7-6-20-8-30-3Zm72 0c15 7 16 54 4 72-9 13-24 15-35 5l1-74c7-6 20-8 30-3Z" fill="#489bcf" fillOpacity=".20" stroke="#92def4" strokeOpacity=".8"/>
    <path d="M180 134v20m-7 12 7 8 7-8m-14 18 7 8 7-8m-14 18 7 8 7-8m-14 18 7 8 7-8m-14 18 7 8 7-8m-14 18 7 8 7-8m-14 18 7 8 7-8" stroke="#d5f9ff" strokeWidth="2"/>
    <path d="M145 306 132 346m83-40 13 40M101 268 75 335m184-67 26 67" stroke="url(#bone)" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="180" cy="180" r="109" stroke="#91d7f2" strokeOpacity=".24"/>
    <path d="M37 180h32m222 0h32M180 36v32m0 223v32" stroke="#94d9f5" strokeOpacity=".65"/>
   </svg>
   <div className="scan-line"/><div className="anatomy-marker marker-a"><Crosshair size={13}/> VOL. 03</div><div className="anatomy-marker marker-b"><Activity size={13}/> IMAGERIE</div>
 </div>
}

const iconMap={Simulateur:ScanLine,Quiz:BrainCircuit,Application:Atom,Vidéo:Activity,Document:ScanLine,Méthode:Crosshair,'Astuce pédagogique':Sparkles}
export function CategoryIcon({name,size=21}:{name:keyof typeof iconMap,size?:number}) {const Icon=iconMap[name];return <Icon size={size} strokeWidth={1.7}/>}
