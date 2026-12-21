'use strict';
// Each atlas is a 3×3 product photo contact sheet. Coordinates are row-major.
window.toolPhotos = Object.create(null);
function addAtlas(file, ids) {
  ids.forEach((id, i) => {if(id) window.toolPhotos[id] = {file, col:i%3,row:Math.floor(i/3)};});
}
addAtlas('basis-a.png',['ALG001','ALG002','ALG003','ALG007','ALG008','ALG009','ALG010','ALG011','ALG012']);
addAtlas('basis-b.png',['ALG013','ALG014','ALG015','ALG016','ALG017','ALG052','ALG019','ALG020','ALG021']);
addAtlas('basis-c.png',['ALG022',null,null,null,'MET005','MTL001','ELT001','BOR007','BOR013']);
addAtlas('basis-d.png',['ALG018','ALG023','ALG024','ALG025','ALG026','ALG027','ALG028','ALG029','ALG030']);
addAtlas('basis-e.png',['ALG035','ALG036','ALG037','ALG038','ALG039','ALG040','ALG041','ALG042','ALG043']);
addAtlas('basis-f.png',['ALG044','ALG045','ALG046','ALG047','ALG048','ALG049','ALG050','ALG051','ALG053']);
addAtlas('speciaal.png',['INS001','INS010','MTL003','ELE002','ELT012','ELT013','ELT014','NET001','NET002']);
addAtlas('basis-g.png',['ALG004','ALG005','ALG006','ALG031','ALG032','ALG033','ALG034','ALG054','MET004']);
addAtlas('ict-a.png',['NET011','ELT015','ELT016','ELT002','ELT005','ELT006','ICT001','ICT003','ICT017']);
addAtlas('ict-b.png',['ELE001','ELE004','ELE010','ELE011','ELE013','ELE014','ELE006','ICT011',null]);
addAtlas('meten-a.png',['MET001','MET002','MET003','MET006','MET007','MET008','MET009','MET010','MET011']);
addAtlas('boren-a.png',['BOR001','BOR002','BOR003','BOR004','BOR005','BOR006','BOR008','BOR009','BOR010']);
addAtlas('bouw-a.png',['BOU001','BOU002','BOU003','BOU004','BOU006','BOU007','BOU008','BOU009','BOU010']);
addAtlas('machines-a.png',['ELM001','ELM002','ELM003','ELM004','ELM005','ELM006','ELM007','ELM008','ELM009']);
addAtlas('hout-a.png',['HOU001','HOU002','HOU003','HOU004','HOU005','HOU006','HOU007','HOU008','HOU009']);
addAtlas('veiligheid-a.png',['VEI001','VEI002','VEI003','VEI004','VEI005','VEI006','VEI010','VEI007','VEI009']);
addAtlas('metaal-a.png',['MTL006','MTL008','MTL009','MTL010','MTL011','MTL012','MTL013','MTL014','MTL015']);
addAtlas('installatie-a.png',['INS002','INS003','INS004','INS005','INS006','INS007','INS008','INS009','INS016']);
addAtlas('meten-b.png',["MET012","MET013","MET014","MET015","MET016","MET017","MET018","ELM010","ELM011"]);
addAtlas('machines-b.png',["ELM012","ELM013","ELM014","ELM015","ELM016","ELM017","ELM018","ELM019","ELM020"]);
addAtlas('machines-c-boren.png',["ELM021","ELM022","ELM023","BOR011","BOR012","BOR014","BOR015","BOR016","BOR017"]);
addAtlas('bits-b.png',["BOR018","BOR019","BOR020","BOR021","BOR022","BOR023","BOR024","BOR025","BOR026"]);
addAtlas('hout-b.png',["BOR027","BOR028","HOU010","HOU011","HOU012","HOU013","HOU014","HOU015","HOU016"]);
addAtlas('metaal-b.png',["HOU017","MTL002","MTL004","MTL005","MTL007","MTL016","MTL017","MTL018","MTL019"]);
addAtlas('bouw-b.png',["MTL020","BOU005","BOU011","BOU012","BOU013","BOU014","BOU015","BOU016","BOU017"]);
addAtlas('installatie-b.png',["BOU018","INS011","INS012","INS013","INS014","INS015","INS017","INS018","ELT003"]);
addAtlas('elektra-b.png',["ELT004","ELT007","ELT008","ELT009","ELT010","ELT011","ELT017","ELT018","ELE003"]);
addAtlas('elektronica-c.png',["ELE005","ELE007","ELE008","ELE009","ELE012","ELE015","ELE016","ELE017","ELE018"]);
addAtlas('computer-c.png',["ICT002","ICT004","ICT005","ICT006","ICT007","ICT008","ICT009","ICT010","ICT012"]);
addAtlas('computer-d-net.png',["ICT013","ICT014","ICT015","ICT016","ICT018","NET003","NET004","NET005","NET006"]);
addAtlas('netwerk-b.png',["NET007","NET008","NET009","NET010","NET012","NET013","NET014","NET015","NET016"]);
addAtlas('netwerk-veiligheid.png',["NET017","VEI008","VEI011","VEI012","VEI013"]);
