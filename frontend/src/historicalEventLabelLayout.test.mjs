import test from 'node:test';
import assert from 'node:assert/strict';
import {placeAdditionalIncidentLabels,adjustIncidentLabelLocally,layoutIncidentBraces,layoutIncidentLabels,incidentLabelsOverlap} from './historicalEventLabelLayout.ts';

test('closely grouped incident names and dates never intersect',()=>{
 const labels=[
  {position:480,lines:['Fed rate hikes','Mar 16, 2022']},
  {position:530,lines:['SVB resolution','Mar 10, 2023']},
  {position:532,lines:['Mar 26, 2023']},
  {position:538,lines:['May 5, 2023']},
  {position:550,lines:['Jul 26, 2023']},
 ];
 const result=layoutIncidentLabels(labels);
 for(let i=0;i<result.length;i++){
  assert.ok(Math.max(...result[i].bounds.map(p=>p.y))<=15.000001);
  for(let j=i+1;j<result.length;j++)assert.equal(incidentLabelsOverlap(result[i].bounds,result[j].bounds),false);
 }
 assert.deepEqual(result.map(r=>r.position),labels.map(r=>r.position));
});

test('labels sharing the same dotted line remain separate',()=>{
 const result=layoutIncidentLabels(Array.from({length:8},()=>({position:400,lines:['Incident name','May 5, 2023']})));
 for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length;j++)assert.equal(incidentLabelsOverlap(result[i].bounds,result[j].bounds),false);
});

test('well-separated labels stay near the graph instead of growing extra rows',()=>{
 const result=layoutIncidentLabels([100,300,500].map(position=>({position,lines:['US tariffs','Apr 2, 2025']})));
 assert.ok(result.every(item=>item.labelY===result[0].labelY));
 assert.deepEqual(layoutIncidentLabels([]),[]);
});


test('nested braces put the smallest highest and largest lowest',()=>{
 const result=layoutIncidentBraces([{left:100,right:500},{left:300,right:550},{left:400,right:410}]);
 assert.deepEqual(result.map(x=>x.braceLift),[0,10,20]);
});
test('separate incidents do not need lifted braces',()=>{
 assert.deepEqual(layoutIncidentBraces([{left:100,right:200},{left:300,right:350},{left:400,right:400}]).map(x=>x.braceLift),[0,0,0]);
});


test('start-anchored labels stay close to their own line or brace',()=>{
 const result=layoutIncidentLabels([
  {position:100,lines:['EU referendum','Jun 23, 2016'],anchor:'start',boundaryY:25},
  {position:400,lines:['COVID-19','Start: Jan 30, 2020','End: May 5, 2023'],anchor:'start',boundaryY:10},
 ]);
 for(const label of result){
  assert.ok(label.boundaryY-label.labelY<12);
  assert.ok(Math.max(...label.bounds.map(p=>p.y))<=label.boundaryY-3.999);
 }
});
test('nearby start-anchored incident blocks remain non-overlapping',()=>{
 const result=layoutIncidentLabels([400,430,435,440].map(position=>({position,lines:['Incident','Start: Mar 10, 2023','End: Mar 26, 2023'],anchor:'start',boundaryY:0})));
 for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length;j++)assert.equal(incidentLabelsOverlap(result[i].bounds,result[j].bounds),false);
});


test('horizontal centred incident labels remain close and do not overlap',()=>{
 const result=layoutIncidentLabels([110,155,380,470,490,550].map(position=>({position,lines:['Incident name','Start: Mar 10, 2023','End: Mar 26, 2023'],anchor:'middle',angle:0,boundaryY:10})));
 for(let i=0;i<result.length;i++){
  assert.equal(result[i].bounds[0].y,result[i].bounds[1].y);
  assert.ok(Math.max(...result[i].bounds.map(p=>p.y))<=6);
  for(let j=i+1;j<result.length;j++)assert.equal(incidentLabelsOverlap(result[i].bounds,result[j].bounds),false);
 }
 assert.equal(result[0].labelY,2);
});

test('local adjustment leaves every non-blocking incident in place',()=>{
 const baseline=layoutIncidentLabels([100,150,420,580].map(position=>({position,lines:['Incident','Start: Jan 1, 2020','End: Jan 2, 2020'],anchor:'middle',angle:0,boundaryY:10})));
 const result=adjustIncidentLabelLocally(baseline,1);
 assert.ok(result[1].labelY>baseline[1].labelY);
 assert.equal(result[1].labelY,2);
 assert.equal(result[2],baseline[2]);assert.equal(result[3],baseline[3]);
 for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length;j++)assert.equal(incidentLabelsOverlap(result[i].bounds,result[j].bounds),false);
 assert.equal(adjustIncidentLabelLocally(baseline,-1),baseline);
});

test('new announcements never move the existing Fed and SVB labels',()=>{
 const fixed=layoutIncidentLabels([400,450].map(position=>({position,lines:['Existing incident','Start: Mar 10, 2023','End: Mar 26, 2023'],anchor:'middle',angle:0,boundaryY:10})));
 const before=structuredClone(fixed);
 const extra=layoutIncidentLabels([430,460].map(position=>({position,lines:['New Federal Reserve announcement','Nov 18, 2026'],anchor:'middle',angle:0,boundaryY:25})));
 const added=placeAdditionalIncidentLabels(fixed,extra);
 assert.deepEqual(fixed,before);
 const all=[...fixed,...added];
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)assert.equal(incidentLabelsOverlap(all[i].bounds,all[j].bounds),false);
});
