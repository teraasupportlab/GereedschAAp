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
