import {eventsInRange, eventBounds} from "./historicalEventCatalog";
import "./HistoricalEvents.css";
const date = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric"});
type Props = {from: string; to: string; selected: string[]; activeId?:string|null; onActiveChange?:(id:string|null)=>void};
export function HistoricalEventBands({from,to,selected,x,height,identify=false,activeId,onActiveChange}: Props & {x: (date: string) => number; height: number; identify?:boolean}) {
 const items=eventsInRange(from,to).filter(event=>selected.includes(event.id)).map(event=>{
  const bounds=eventBounds(event,from,to),left=x(bounds.start),right=x(bounds.end);
  return {event,left,right};
 });
 return <g aria-hidden="true" pointerEvents={onActiveChange?"auto":"none"}>
  {items.map(({event,left,right})=><g key={event.id} opacity={activeId&&activeId!==event.id?0.2:1} onPointerEnter={()=>onActiveChange?.(event.id)} onPointerLeave={()=>onActiveChange?.(null)}>
   {event.start!==event.end&&<rect x={Math.min(618,left)} y={25} width={Math.max(2,right-left)} height={height} fill={event.color} fillOpacity={activeId===event.id?0.32:identify?0.14:0.23} stroke={identify?event.color:undefined} strokeOpacity={0.9} strokeWidth={activeId===event.id?2.5:1}/>}
   <line x1={left} x2={left} y1={25} y2={25+height} stroke={event.color} strokeOpacity={0.95} strokeWidth={activeId===event.id?2.5:1.5} strokeDasharray="3 4"/>
   {event.start!==event.end&&<line x1={right} x2={right} y1={25} y2={25+height} stroke={event.color} strokeOpacity={0.8} strokeDasharray="3 4"/>}
  </g>)}
 </g>;
}
export function HistoricalEventLegend({from,to,selected}: Props) {
 const events=eventsInRange(from,to).filter(event => selected.includes(event.id));
 return <div className="historical-event-context">
 <p className="risk-caption">Selected historical context · 2015–2026. Dates describe events, not proven causes of this stock’s movement. Highlights are clipped to the visible history.</p>
 {events.length ? <ul>{events.map(event => <li key={event.id}>
 <span className="historical-event-swatch" style={{backgroundColor:event.color}} aria-hidden="true"/>
 <div><strong>{event.name}</strong><span className="historical-event-dates">{event.start === event.end ? `Event date: ${date(event.start)} (single day)` : `Start: ${date(event.start)} · End: ${date(event.end)}`}</span>
 <small>{event.note} <a href={event.source} target="_blank" rel="noopener noreferrer">{event.authority} ↗</a></small></div>
 </li>)}</ul> : <p className="risk-caption">No selected events overlap this view. Select an incident or choose a longer history.</p>}
 </div>;
}

export function HistoricalEventSelector({from,to,selected,onChange,onActiveChange}: Props & {onChange: (ids: string[]) => void}) {
 const visibleEvents = eventsInRange(from,to);
 return <details className="historical-event-selector"><summary>Choose incidents · {visibleEvents.filter(event => selected.includes(event.id)).length} selected</summary>
 <div className="historical-event-actions"><button type="button" onClick={() => onChange([...new Set([...selected, ...visibleEvents.map(event => event.id)])])}>Select all</button><button type="button" onClick={() => onChange(selected.filter(id => !visibleEvents.some(event => event.id === id)))}>Clear</button></div>
 <fieldset><legend className="sr-only">Historical incidents to highlight</legend>{visibleEvents.map(event => <label key={event.id} onPointerEnter={()=>onActiveChange?.(event.id)} onPointerLeave={()=>onActiveChange?.(null)} onFocus={()=>onActiveChange?.(event.id)} onBlur={()=>onActiveChange?.(null)}>
 <input type="checkbox" checked={selected.includes(event.id)} onChange={e => onChange(e.target.checked ? [...selected,event.id] : selected.filter(id => id !== event.id))}/>
 <span>{event.name}<small>{date(event.start)}{event.start !== event.end ? ` – ${date(event.end)}` : ""}</small></span>
 </label>)}</fieldset></details>;
}

