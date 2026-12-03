from pathlib import Path
p=Path('C:/S-P500_AI-main/frontend/src/ForecastHistory.tsx');s=p.read_text(encoding='utf-8')
s='import {layoutIncidentLabels} from "./historicalEventLabelLayout";\n'+s
s=s.replace(' const markerLanes:number[]=[];\n','')
s=s.replace(' const eventDates=(show?',' const eventDates=layoutIncidentLabels((show?')
start=s.index('   const position=x(marker.date),width=')
end=s.index(' const index=inspection?',start)
s=s[:start]+'''   return {...marker,nameLines,position:x(marker.date),lines:[...nameLines,day(marker.date)]};
  }));
 const dateSpace=eventDates.length?Math.max(0,-Math.min(...eventDates.flatMap(marker=>marker.bounds.map(point=>point.y)))+8):0;
 const leftSpace=eventDates.length?Math.max(0,-Math.min(...eventDates.flatMap(marker=>marker.bounds.map(point=>point.x)))+4):0;
'''+s[end:]
s=s.replace('viewBox={`0 ${-dateSpace} 640 ${320+dateSpace}`}','viewBox={`${-leftSpace} ${-dateSpace} ${640+leftSpace} ${320+dateSpace}`}')
p.write_text(s,encoding='utf-8')
