import officeArchitecture from '../assets/home-office-towers.jpg';
import warehouseExterior from '../assets/industry-preparation-warehouse-exterior.jpg';
import hotelExterior from '../assets/industry-preparation-hotel-exterior.jpg';
import {industryImages} from './industry-images';
import {serviceStockImages as stock} from './service-stock-images';
import type {Locale} from './site';
const facility=(id:string,labelId:string,labelEn:string)=>({image:industryImages[id],alt:{id:labelId,en:labelEn} as Record<Locale,string>});
export const industryFacilityVisuals={
 'developer-properti':stock.kkpr,
 manufaktur:facility('manufaktur','Bangunan dan lini produksi pabrik','Factory building and production line'),
 gudang:facility('gudang','Interior gudang dengan rak penyimpanan dan area kendaraan','Warehouse interior with storage racks and vehicle areas'),
 'retail-multi-outlet':facility('retail-multi-outlet','Fasad bangunan komersial dan outlet retail','Commercial building and retail outlet facade'),
 'fasilitas-kesehatan':facility('fasilitas-kesehatan','Ruang dan fasilitas bangunan pelayanan kesehatan','Healthcare building spaces and facilities'),
 hotel:facility('hotel','Bangunan dan area penerimaan tamu hotel','Hotel building and reception area')
};
export const industryInsetVisuals={
 'developer-properti':stock.ippt,manufaktur:stock['sertifikasi-iso-22000'],gudang:stock.ippt,'retail-multi-outlet':stock.inrit,'fasilitas-kesehatan':stock['akreditasi-iso-15189'],hotel:stock['pertek-air-limbah']
};
export const industryChapterVisual=(id:string,anchor:string)=>{
 if(anchor==='akses')return stock.inrit;
 if(anchor==='lokasi')return stock.kkpr;
 if(anchor==='lingkungan'||anchor==='pelaporan')return stock['pertek-air-limbah'];
 if(anchor==='listrik')return stock['slo-kelistrikan'];
 if(anchor==='laboratorium')return stock['akreditasi-iso-15189'];
 if(anchor==='reklame')return industryFacilityVisuals['retail-multi-outlet'];
 if(anchor==='fasilitas'&&id==='manufaktur')return stock.ippt;
 return industryFacilityVisuals[id as keyof typeof industryFacilityVisuals];
};
export const industryPreparationVisual=stock.krk;

export const industryPreparationFor=(id:string)=>({
 'developer-properti':{image:officeArchitecture,alt:{id:'Fasad gedung perkantoran dengan struktur kaca',en:'Glass facade of an office building'}},
 manufaktur:industryFacilityVisuals.manufaktur,
 gudang:{image:warehouseExterior,alt:{id:'Fasad bangunan industri modern dengan garis biru',en:'Modern industrial building facade with a blue stripe'}},
 'retail-multi-outlet':industryFacilityVisuals['retail-multi-outlet'],
 'fasilitas-kesehatan':industryFacilityVisuals['fasilitas-kesehatan'],
 hotel:{image:hotelExterior,alt:{id:'Eksterior gedung hotel di lingkungan perkotaan',en:'Exterior of a hotel in an urban setting'}}
} as Record<string,typeof industryPreparationVisual>)[id];
