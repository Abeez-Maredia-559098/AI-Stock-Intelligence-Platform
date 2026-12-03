export type IncidentLabel = {position:number;lines:string[]};
type Point = {x:number;y:number};
// Include padding around all lines, then rotate the complete label -45 degrees.
export function incidentLabelBounds(label:IncidentLabel & {labelY:number}):Point[]{
 const width=Math.max(...label.lines.map(line=>line.length*7+10),0);
 const left=-width-4,right=4,top=-(label.lines.length-1)*14-13,bottom=4;
 return [[left,top],[right,top],[right,bottom],[left,bottom]].map(([x,y])=>({
  x:label.position+(x+y)*Math.SQRT1_2,
  y:label.labelY+(y-x)*Math.SQRT1_2,
 }));
}
export function incidentLabelsOverlap(a:Point[],b:Point[]):boolean{
 for(const polygon of [a,b])for(let i=0;i<polygon.length;i++){
  const p=polygon[i],q=polygon[(i+1)%polygon.length];
  const axis={x:-(q.y-p.y),y:q.x-p.x};
  const pa=a.map(v=>v.x*axis.x+v.y*axis.y),pb=b.map(v=>v.x*axis.x+v.y*axis.y);
  if(Math.max(...pa)<=Math.min(...pb)||Math.max(...pb)<=Math.min(...pa))return false;
 }
 return true;
}
export function layoutIncidentLabels<T extends IncidentLabel>(labels:T[],plotTop=25){
 const placed:Array<T & {labelY:number;bounds:Point[]}>=[];
 for(const label of labels){
  const zero=incidentLabelBounds({...label,labelY:0});
  let labelY=plotTop-10-Math.max(...zero.map(p=>p.y));
  let bounds=incidentLabelBounds({...label,labelY});
  while(placed.some(other=>incidentLabelsOverlap(bounds,other.bounds))){
   labelY-=4;bounds=incidentLabelBounds({...label,labelY});
  }
  placed.push({...label,labelY,bounds});
 }
 return placed;
}
