import {useId,useState} from "react";
import {Info} from "lucide-react";
export type HoldingHistory={symbol:string;company:string;purchaseDate:string;partial:boolean;points:{date:string;close:number}[]};
const colors=["#60a5fa","#34d399","#fbbf24","#c084fc","#fb7185","#22d3ee","#fb923c","#a3e635"];
const money=(v:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(v);
function purchaseMarkers(series:HoldingHistory[],x:(date:string)=>number){
 const lanes:number[]=[];
 return [...series].sort((a,b)=>a.purchaseDate.localeCompare(b.purchaseDate)).map(row=>{
  const labelX=Math.max(105,Math.min(685,x(row.purchaseDate)));
  let lane=lanes.findIndex(end=>labelX-48>end+8);
  if(lane<0)lane=lanes.length;
  lanes[lane]=labelX+48;
  return {...row,labelX,lane,color:colors[series.indexOf(row)%colors.length]};
 });
}
export default function PortfolioPriceHistory({series,missing}:{series:HoldingHistory[];missing:string[]}){
 const [mode,setMode]=useState("price"),[active,setActive]=useState<string|null>(null),[hover,setHover]=useState<string|null>(null);
 const info=useId();
 const points=series.flatMap(row=>row.points),dates=[...new Set(points.map(row=>row.date))].sort();
 if(!dates.length)return <section className="portfolio-chart-card"><h3>Stock prices since purchase</h3><p>No dated price history is available. Enter purchase dates and analyze again.</p>{missing.length>0&&<p className="portfolio-help">{missing.join(" · ")}</p>}</section>;
 const first=Date.parse([...dates,...series.map(row=>row.purchaseDate)].sort()[0]),last=Date.parse(dates[dates.length-1]);
 const value=(price:number,base:number)=>mode==="price"?price:price/base*100;
 const values=series.flatMap(row=>row.points.map(point=>value(point.close,row.points[0].close)));
 const low=Math.min(...values),high=Math.max(...values);
 const x=(date:string)=>60+(Date.parse(date)-first)/(last-first||1)*670;
 const markers=purchaseMarkers(series,x);
 const chartHeight=370;
 const y=(v:number)=>300-(v-low)/(high-low||1)*260;
 return <section className="portfolio-chart-card portfolio-price-history"><div className="backtest-status-heading"><h3>Stock prices since purchase</h3><div className="price-history-header-actions"><button className="backtest-info-button" type="button" popoverTarget={info} aria-label="Price history information"><Info size={17}/></button><div className="position-view-actions"><div role="group" aria-label="Price history scale">{["price","indexed"].map(choice=><button key={choice} type="button" aria-pressed={mode===choice} onClick={()=>setMode(choice)}>{choice==="price"?"Price ($)":"Start at 100"}</button>)}</div></div></div></div>
 <div id={info} popover="auto" role="dialog" aria-label="Price history information" className="chart-info-popup"><strong>Stock prices since purchase</strong><p>Saved daily closes from each stock’s purchase date to the common saved closing date. This is a daily price chart, not an intraday execution history. Multiple lots start at the earliest entered purchase date. Indexed view starts each stock at 100 on its first plotted close; it is not your portfolio return. Prices exclude dividends and transaction costs.</p></div>

 <div className="portfolio-history-legend">{series.map((row,i)=><button type="button" key={row.symbol} aria-pressed={active===row.symbol} onMouseEnter={()=>setActive(row.symbol)} onFocus={()=>setActive(row.symbol)} onClick={()=>setActive(active===row.symbol?null:row.symbol)}><i style={{background:colors[i%colors.length]}}/>{row.symbol} · {row.company}{hover&&row.points.some(p=>p.date===hover)?` · ${money(row.points.find(p=>p.date===hover)!.close)}`:""}</button>)}<button type="button" onClick={()=>setActive(null)}>Show all</button></div>
 <svg viewBox={`0 0 760 ${chartHeight}`} role="img" aria-label="Daily stock prices from each purchase date" onPointerMove={event=>{const matrix=event.currentTarget.getScreenCTM();if(!matrix)return;const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());setHover(dates.reduce((best,date)=>Math.abs(x(date)-p.x)<Math.abs(x(best)-p.x)?date:best,dates[0]));}} onPointerLeave={()=>setHover(null)}>
 {[0,.5,1].map(t=><g key={t}><line x1="60" x2="730" y1={300-t*260} y2={300-t*260} stroke="var(--line)"/><text x="52" y={304-t*260} textAnchor="end">{mode==="price"?money(low+t*(high-low)):(low+t*(high-low)).toFixed(1)}</text></g>)}
 {series.map((row,i)=><polyline key={row.symbol} points={row.points.map(p=>`${x(p.date)},${y(value(p.close,row.points[0].close))}`).join(" ")} fill="none" stroke={colors[i%colors.length]} strokeWidth={active===row.symbol?3:1.8} opacity={active&&active!==row.symbol?0.2:1}><title>{row.symbol} · {row.company} · {row.purchaseDate}</title></polyline>)}
 {hover&&<line x1={x(hover)} x2={x(hover)} y1="40" y2="300" stroke="var(--muted)" strokeDasharray="3 4"/>}<text x="730" y="318" textAnchor="end" transform="rotate(-45 730 318)"><title>{dates[dates.length-1]}</title>{new Date(`${dates[dates.length-1]}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"2-digit"})}</text>
 {markers.map(row=><g key={row.symbol} opacity={active&&active!==row.symbol?0.3:1}>
 <line x1={x(row.purchaseDate)} x2={x(row.purchaseDate)} y1={y(value(row.points[0].close,row.points[0].close))} y2="300" stroke={row.color} strokeWidth="1.2" strokeDasharray="3 4"/>
 <text x={x(row.purchaseDate)} y={318} textAnchor="end" transform={`rotate(-45 ${x(row.purchaseDate)} 318)`} style={{fill:row.color,fontSize:9}}><title>{row.purchaseDate}</title>{new Date(`${row.purchaseDate}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"2-digit"})}</text>
 </g>)}
 </svg>

 {hover&&<p className="portfolio-help">{hover} · Prices shown in the legend for stocks with a saved close on this date.</p>}{series.some(row=>row.partial)&&<p className="portfolio-help">Some lines start at the first available saved close after purchase; no earlier prices are invented.</p>}{missing.length>0&&<details><summary>Stocks without history ({missing.length})</summary><p>{missing.join(" · ")}</p></details>}
 </section>;
}
