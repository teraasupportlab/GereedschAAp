'use strict';
// Indeling op gereedschapssoort, onafhankelijk van het oorspronkelijke vakgebied.
window.GereedschapSoorten=(()=>{
 const defs=[
 ['Schroevendraaier','ALG003-006 ALG031-034 ELT008 ELE001 ELM004-005'],
 ['Tang','ALG007-010 ALG035-039 ELT001-002 ELT005-007 ELT009-011 ELE002-003 MTL017-019 INS003 INS006-007 INS015 BOU008 NET001-002 NET009'],
 ['Hamer','ALG001-002 ALG023-026'],
 ['Sleutel','ALG011-014 ALG041-046 INS013-014 ELM006'],
 ['Zaag','ALG019-020 ELM007-012 BOR013-014 HOU001-004 MTL006'],
 ['Schaar','ALG040 ALG053 MTL001-005 INS005 NET004'],
 ['Boor','ALG022 ELM001-003 BOR001-012 BOR015-016 BOR027-028'],
 ['Bit & houder','BOR017-026 ICT005'],
 ['Meetgereedschap','ALG015-017 MET001-013'],
 ['Aftekenen','MET014-018 NET010'],
 ['Vijl & schuur','ALG021 ELM013-017 HOU009-011 MTL007-012 INS009'],
 ['Beitel & slag','ALG027-030 HOU005-006 HOU016-017'],
 ['Mes & schaaf','ALG018 ALG052 ALG054 HOU007-008 ELT003-004 ELM020'],
 ['Klem & houder','ALG047-051 ELE006 ELE008 ICT006-008'],
 ['Buis & doorvoer','INS001-002 INS004 INS008 INS010-012'],
 ['Hout & montage','HOU012-015 MTL013-016 MTL020 ELM018-019 ELM021-023 INS018'],
 ['Bouw & afwerking','BOU001-007 BOU009-018'],
 ['Elektrisch meten','ELT012-018 ELE015-018 ICT011-014'],
 ['Elektronica & ICT','ELE004-005 ELE007 ELE009-014 ICT001-004 ICT009-010 ICT015-018 INS016-017'],
 ['Netwerk & glasvezel','NET003 NET005-008 NET011-017'],
 ['Veiligheid & werkplek','VEI001-013']
 ];
 const expand=spec=>spec.split(' ').flatMap(s=>{
  if(!s.includes('-'))return [s];
  const m=s.match(/^([A-Z]+)(\d+)-(\d+)$/);
  return Array.from({length:Number(m[3])-Number(m[2])+1},(_,i)=>m[1]+String(Number(m[2])+i).padStart(3,'0'));
 });
 return defs.map(([label,ids],i)=>({id:'s'+i,label,ids:expand(ids)}));
})();
