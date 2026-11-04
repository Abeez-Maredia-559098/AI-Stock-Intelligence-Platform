export type HistoricalEvent = {id: string; name: string; start: string; end: string; color: string; note: string; source: string; authority: string};
// Selected documented periods and announcement dates, not inferred market-impact windows.
export const historicalEvents: HistoricalEvent[] = [
 {id:"yuan",name:"China renminbi devaluation announcement",start:"2015-08-11",end:"2015-08-11",color:"#c4a5ef",note:"Announcement date; subsequent effects have no assigned end date.",authority:"Congressional Research Service",source:"https://sgp.fas.org/crs/row/IN10342.pdf"},
 {id:"brexit",name:"UK EU referendum",start:"2016-06-23",end:"2016-06-23",color:"#83b5ed",note:"Voting date, not the duration of Brexit or its market effects.",authority:"UK Government",source:"https://www.gov.uk/government/topical-events/eu-referendum"},
 {id:"shutdown",name:"US partial government shutdown",start:"2018-12-22",end:"2019-01-25",color:"#e8b66d",note:"Official shutdown dates.",authority:"Congressional Budget Office",source:"https://www.cbo.gov/publication/54943"},
 {id:"covid",name:"COVID-19 global health emergency (WHO)",start:"2020-01-30",end:"2023-05-05",color:"#d69de3",note:"WHO declared a pandemic on Mar 11, 2020. May 5, 2023 ended the international health emergency, not the pandemic or COVID-19 itself.",authority:"World Health Organization",source:"https://www.who.int/europe/emergencies/situations/covid-19"},
 {id:"rates",name:"Federal Reserve rate-hike cycle",start:"2022-03-16",end:"2023-07-26",color:"#e3ba69",note:"First through final rate increase of this cycle; not the end of elevated interest rates.",authority:"Federal Reserve Bank of St. Louis",source:"https://www.stlouisfed.org/publications/page-one-economics/2023/08/25/the-rise-and-fall-of-inflation-during-the-early-2020s"},
 {id:"svb",name:"Silicon Valley Bank resolution milestones",start:"2023-03-10",end:"2023-03-26",color:"#79c7bc",note:"Bank closure through First Citizens purchase agreement; not the end of wider banking stress.",authority:"FDIC",source:"https://www.fdic.gov/news/press-releases/2023/pr23023.html"},
 {id:"tariffs",name:"US reciprocal-tariff announcement",start:"2025-04-02",end:"2025-04-02",color:"#ed9d7d",note:"Executive-order announcement date; later policy changes and market effects are not assigned an end date.",authority:"White House",source:"https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/"},
];
export function eventsInRange(from: string, to: string) {
 return historicalEvents.filter(event => event.start <= to && event.end >= from);
}
export function eventBounds(event: HistoricalEvent, from: string, to: string) {
 return {start: event.start < from ? from : event.start, end: event.end > to ? to : event.end};
}
