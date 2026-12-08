import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler } from 'chart.js'
import { categories, statuses, type Snapshot, statusOf } from './data'
ChartJS.register(ArcElement,BarElement,CategoryScale,LinearScale,LineElement,PointElement,Tooltip,Legend,Filler)
const palette=['#285fe1','#84c7eb','#142c60','#6a83a5','#22a9ba','#a4ace1','#bddde9']
const font={family:'Inter, system-ui, sans-serif',size:11}
const tooltip={backgroundColor:'#122344',padding:12,cornerRadius:9}

export default function Charts({snapshot,userId,onCategory,onStatus}:{snapshot:Snapshot,userId:string,onCategory:(x:string)=>void,onStatus:(x:string)=>void}){
 const {resources,states}=snapshot
 if(!resources.length) return <div className="chart-empty"><div className="chart-empty-icon">◎</div><strong>Vos données prennent forme ici</strong><p>Les graphiques apparaîtront dès la première découverte. Aucune donnée de démonstration n’est affichée.</p></div>
 const categoryCounts=categories.map(c=>resources.filter(r=>r.category===c).length)
 const statusCounts=statuses.map(s=>resources.filter(r=>statusOf(r.id,userId,states)===s).length)
 const now=new Date()
 const timeline=Array.from({length:6},(_,i)=>{const date=new Date(now.getFullYear(),now.getMonth()-5+i,1);return {year:date.getFullYear(),month:date.getMonth(),label:new Intl.DateTimeFormat('fr-CH',{month:'short',year:'2-digit'}).format(date)}})
 const cumulative=timeline.map(({year,month})=>resources.filter(r=>new Date(r.created_at)<new Date(year,month+1,1)).length)
 return <div className="chart-grid">
   <div className="chart-card"><div className="panel-heading"><div><div className="overline">PANORAMA</div><h3>Par catégorie</h3></div><span className="panel-index">01 / 03</span></div><div className="donut-wrap"><div className="donut-canvas"><Doughnut data={{labels:[...categories], datasets:[{data:categoryCounts,backgroundColor:palette,borderColor:'#fff',borderWidth:4,hoverOffset:8}]}} options={{cutout:'72%',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip},onClick:(_,els)=>{if(els.length)onCategory(categories[els[0].index])}}}/><div className="donut-center"><strong>{resources.length}</strong><span>RESSOURCES</span></div></div><div className="chart-legend">{categories.map((c,i)=>categoryCounts[i]>0&&<button key={c} onClick={()=>onCategory(c)}><i style={{background:palette[i]}}/>{c}<b>{categoryCounts[i]}</b></button>)}</div></div></div>
   <div className="chart-card"><div className="panel-heading"><div><div className="overline">ÉVOLUTION</div><h3>Découvertes dans le temps</h3></div><span className="panel-index">02 / 03</span></div><div className="chart-canvas"><Line data={{labels:timeline.map(t=>t.label),datasets:[{data:cumulative,borderColor:'#285fe1',backgroundColor:'rgba(40,95,225,.10)',fill:true,tension:.35,pointRadius:4,pointHoverRadius:7,pointBackgroundColor:'#fff',pointBorderWidth:2}]}} options={{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip},scales:{x:{grid:{display:false},ticks:{font,color:'#8797ac'}},y:{beginAtZero:true,ticks:{precision:0,font,color:'#8797ac'},grid:{color:'#edf2f8'}}}}}/></div><p className="chart-foot">Nombre cumulé de ressources · 6 derniers mois</p></div>
   <div className="chart-card"><div className="panel-heading"><div><div className="overline">SUIVI PERSONNEL</div><h3>Par statut</h3></div><span className="panel-index">03 / 03</span></div><div className="chart-canvas"><Bar data={{labels:[...statuses],datasets:[{data:statusCounts,backgroundColor:['#c5d9f8','#84c7eb','#285fe1','#25a8a1','#8d9cb4'],borderRadius:6,barThickness:22}]}} options={{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip},onClick:(_,els)=>{if(els.length)onStatus(statuses[els[0].index])},scales:{x:{beginAtZero:true,ticks:{precision:0,font,color:'#8797ac'},grid:{color:'#edf2f8'}},y:{grid:{display:false},ticks:{font,color:'#51647f'}}}}}/></div><p className="chart-foot">Cliquez sur une barre pour voir les ressources</p></div>
 </div>
}
