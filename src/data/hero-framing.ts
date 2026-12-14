import type {ImageMetadata} from 'astro';
// Visible alpha bounds keep foreground groups centered without cropping people.
const frames:Record<string,number[]>={
 "hero-about-layered-cutout-v4": [
  177,
  266,
  1596,
  865
 ],
 "hero-insights-layered-cutout": [
  3,
  52,
  1762,
  878
 ],
 "hero-services-layered-cutout-v4": [
  149,
  291,
  1635,
  835
 ],
 "hero-industries-layered-cutout": [
  77,
  23,
  1710,
  881
 ],
 "hero-experiences-layered-cutout-v4": [
  117,
  264,
  1618,
  866
 ],
 "bangunan-konstruksi-people": [
  267,
  66,
  1325,
  1023
 ],
 "iso-people": [
  178,
  20,
  1117,
  1023
 ],
 "lalu-lintas-akses-people": [
  132,
  111,
  1074,
  1023
 ],
 "lingkungan-people": [
  0,
  106,
  1535,
  1023
 ],
 "reklame-people": [
  162,
  52,
  1403,
  1023
 ],
 "tata-ruang-people": [
  307,
  20,
  1447,
  980
 ],
 "home-consultation-supplied-cutout": [
  30,
  164,
  1776,
  881
 ]
};
export function heroFraming(image:ImageMetadata){const entry=Object.entries(frames).find(([name])=>image.src.includes(name));if(!entry)return '';const [x0,y0,x1,y1]=entry[1],w=x1-x0+1,h=y1-y0+1;return '--scene-frame-aspect:'+w/h+';--scene-frame-width:'+image.width/w*100+'%;--scene-frame-height:'+image.height/h*100+'%;--scene-frame-left:'+(-x0/w*100)+'%;--scene-frame-bottom:'+(-(image.height-1-y1)/h*100)+'%';}
