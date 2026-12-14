import bakrie from '../assets/jakarta-bakrie-tower.jpg';
import energy from '../assets/jakarta-the-energy.jpg';
import mori from '../assets/jakarta-mori-tower.jpg';
import astra from '../assets/jakarta-menara-astra.jpg';
import sequis from '../assets/jakarta-sequis-scbd.jpg';
import gama from '../assets/jakarta-gama-tower.jpg';
import sahid from '../assets/jakarta-sahid-sudirman.jpg';
import wisma from '../assets/jakarta-wisma-46.jpg';
import intiland from '../assets/jakarta-intiland-tower.jpg';
export const closingBuildings=[
 {image:energy,name:'The Energy Building, SCBD',author:'Nur Cholis',source:'https://en.wikipedia.org/wiki/File:Graha_Energy,_The_Energy,_SCBD_-_panoramio.jpg',version:'3.0',by:false,placement:['Home','Home']},
 {image:mori,name:'Jakarta Mori Tower',author:'Baqotun0023',source:'https://en.wikipedia.org/wiki/File:Jakarta_Mori_Tower.jpg',version:'4.0',by:false,placement:['Konsultasi Gratis','Free Consultation']},
 {image:astra,name:'Menara Astra',author:'MrRamChandra',source:'https://en.wikipedia.org/wiki/File:Menara_Astra_(9_to_16).jpg',version:'4.0',by:false,placement:['Layanan','Services']},
 {image:sequis,name:'Sequis Tower, SCBD',author:'Rantemario',source:'https://en.wikipedia.org/wiki/File:Pemandangan_SCBD_Jakarta_cropped.jpg',version:'4.0',by:false,placement:['Industri','Industries']},
 {image:gama,name:'Gama Tower',author:'InterEdit88',source:'https://en.wikipedia.org/wiki/File:Gama_Tower_20240717.jpg',version:'4.0',by:false,placement:['Pengalaman Kami','Our Experiences']},
 {image:sahid,name:'Sahid Sudirman Center',author:'BxHxTxCx',source:'https://en.wikipedia.org/wiki/File:Gedung_Sahid_Sudirman_(30166568380).jpg',version:'2.0',by:false,placement:['Insight','Insights']},
 {image:wisma,name:'Wisma 46',author:'Medelam',source:'https://commons.wikimedia.org/wiki/File:Wisma_46_(Januari_2025).jpg',version:'4.0',by:true,placement:['Tentang Kami','About Us']},
 {image:intiland,name:'Intiland Tower Jakarta',author:'Medelam',source:'https://commons.wikimedia.org/wiki/File:Intiland_Tower_(Maret_2025).jpg',version:'4.0',by:false,placement:['Halaman informasi situs','Site information pages']},
 {image:bakrie,name:'Bakrie Tower, Kuningan Jakarta',author:'Hariadhi',source:'https://commons.wikimedia.org/wiki/File:Kuningan-rasuna-hariadhi.jpg',version:'3.0',by:false,placement:['Detail kategori industri','Industry category detail pages']}
];
export function closingBuilding(pathname:string){
 const path=pathname.replace(/^\/(id|en)\//,'').split('/').filter(Boolean);
 if(path[0]==='industries'&&path.length>1)return closingBuildings[8];
 const roots:Record<string,number>={contact:1,services:2,industries:3,projects:4,blog:5,profile:6};
 const index=path.length===0?0:(roots[path[0]]??7);
 // Main destinations each have their own building; detail pages vary within the Jakarta collection.
 if(path.length>1){const hash=path.join('/').split('').reduce((n,c)=>n+c.charCodeAt(0),0);return closingBuildings[2+hash%6]}
 return closingBuildings[index];
}
