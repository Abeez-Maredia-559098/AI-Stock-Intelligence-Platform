import {useId,useState} from "react";
import {Info} from "lucide-react";
import {historicalEvents} from "./historicalEventCatalog";
import {HistoricalEventBands,HistoricalEventLegend,HistoricalEventSelector} from "./HistoricalEvents";
import "./RiskPanel.css";
type Price={date:string;close:number};
const day=(value:string)=>new Date(`${value}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
const money=(value:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
export default function ForecastHistory({history,ticker}:{history:Price[];ticker:string}) {

 const infoId=useId();
 const [show,setShow]=useState(true);
 const [selected,setSelected]=useState<string[]>(()=>historicalEvents.map(event=>event.id));
 const [inspection,setInspection]=useState<{date:string;index:number}|null>(null);
 const from=history[0].date,to=history[history.length-1].date;
 const first=Date.parse(from),span=Date.parse(to)-first||1;
 const low=Math.min(...history.map(row=>row.close)),high=Math.max(...history.map(row=>row.close));
 const x=(date:string)=>20+(Date.parse(date)-first)/span*600;
 const y=(price:number)=>285-(price-low)/(high-low||1)*260;
 const index=inspection?.date===`${ticker}:${from}:${to}`?Math.min(inspection.index,history.length-1):history.length-1;
 const point=history[index];
 const inspect=(event:React.PointerEvent<SVGSVGElement>)=>{
  const matrix=event.currentTarget.getScreenCTM();if(!matrix)return;
  const position=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
  const nearest=history.reduce((best,row,i)=>Math.abs(x(row.date)-position.x)<Math.abs(x(history[best].date)-position.x)?i:best,0);
  setInspection({date:`${ticker}:${from}:${to}`,index:nearest});
 };
 return <div className="price-history forecast-history risk-chart"><div className="forecast-chart-heading"><h4>Price history</h4><button type="button" className="chart-info-button" aria-label="Chart information" popoverTarget={infoId} aria-haspopup="dialog"><Info size={17}/></button></div>
 <label className="historical-event-toggle"><input type="checkbox" checked={show} onChange={event=>setShow(event.target.checked)}/>Show historical incidents</label>
 {show&&<HistoricalEventSelector from={from} to={to} selected={selected} onChange={setSelected}/>}
 <svg viewBox="0 0 640 320" role="slider" tabIndex={0} aria-label={`${ticker} saved closing prices`} aria-valuemin={0} aria-valuemax={history.length-1} aria-valuenow={index} aria-valuetext={`${day(point.date)}: ${money(point.close)}`} onPointerMove={inspect} onPointerDown={inspect} onKeyDown={event=>{
  const next=event.key==="Home"?0:event.key==="End"?history.length-1:event.key==="ArrowRight"?index+1:event.key==="ArrowLeft"?index-1:null;
  if(next!==null){event.preventDefault();setInspection({date:`${ticker}:${from}:${to}`,index:Math.max(0,Math.min(history.length-1,next))});}
 }}>
 <text x="20" y="16">{money(high)}</text><text x="20" y="312">{money(low)}</text>
 {show&&<HistoricalEventBands from={from} to={to} selected={selected} x={x} height={260}/>}
 <polyline points={history.map(row=>`${x(row.date)},${y(row.close)}`).join(" ")} fill="none" stroke="var(--chart)" strokeWidth="2"/>
 <g className="risk-price-cursor" aria-hidden="true"><line x1={x(point.date)} x2={x(point.date)} y1="25" y2="285"/><circle cx={x(point.date)} cy={y(point.close)} r="5"/></g>
 </svg><div className="history-dates"><span>{day(from)}</span><span>{day(to)}</span></div>
 <output className="risk-price-readout">{day(point.date)} · <strong>{money(point.close)}</strong> saved close</output>
 
 <div id={infoId} popover="auto" role="dialog" aria-label="Chart information" className="chart-info-popup"><div className="chart-info-popup-heading"><strong>Chart information</strong></div><p className="risk-caption">Hover or tap to inspect. Use arrow keys to move between prices.</p>
 {show&&<HistoricalEventLegend from={from} to={to} selected={selected}/>}
 </div></div>;
}
