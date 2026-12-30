// Two-tone line illustrations share a 64-unit grid.
const illustration = (() => {
 const ink='#00196e',blue='#004196',sky='#64aadc',mist='#a0b9e1',light='#dce6f0',white='#fff',gold='#ffdc50';
 const path=(d,fill="none",stroke=ink,w=2.25)=>`<path d="${d}" stroke-width="${w}" stroke="${stroke}" fill="${fill}"/>`;
 const box=(x,y,width,height,r=2,fill=white,stroke=ink)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" stroke="${stroke}" fill="${fill}"/>`;
 const dot=(cx,cy,r,fill=white,stroke=ink)=>`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${stroke}" fill="${fill}"/>`;
 const wheel=x=>dot(x,47,5,blue)+dot(x,47,1.8,white,'none');
 const base=path('M7 54H57','none',mist,1.8);
 const wheels=wheel(17)+wheel(47);
 const windshield=path('M14 30L19 19Q20 17 23 17H41Q44 17 45 19L50 30Z',mist);
 const sedanTop=path('M6 43V37Q6 34 13 30H51Q58 34 58 37V43Q58 46 55 46H9Q6 46 6 43Z',white)+path('M11 36L19 38M45 38L53 36M25 40H39','none',blue,3)+path('M12 30L7 26H4M52 30L57 26H60');
 const screen=box(6,10,52,36,3)+box(10,14,44,27,1,light,'none')+path('M20 35L29 26L34 31L41 22L54 35V41H10V39Z',sky,'none')+dot(19,22,3,white,'none');
 const tower=[
 base+path('M22 45L11 58M42 45L53 58M15 54H49M20 49H44')+box(12,6,40,40,8,white)+box(17,15,30,16,3,mist)+path('M32 15V31M26 10H38M13 35H51')+dot(21,40,2,blue,blue)+dot(43,40,2,blue,blue),
 base+box(5,14,54,31,5)+path('M5 35H59V41H5Z',sky,'none')+path('M5 35H59M6 26H3V32M58 25H61V31')+box(10,19,32,12,1.5,light)+box(46,19,9,22,1.5,mist)+path('M21 19V31M32 19V31M46 31H55M14 10H41')+wheels,
 base+box(11,39,8,13,2,blue)+box(45,39,8,13,2,blue)+box(25,10,14,8,2,gold)+windshield+sedanTop+path('M18 33H46','none',gold,2),
 base+path('M50 20V54')+box(40,4,20,21,3,blue)+path('M47 20V9H51A3.3 3.3 0 0 1 51 15.6H47','none',white,2.6)+`<g transform="translate(0 13) scale(.78)">`+box(10,40,9,13,2,blue)+box(45,40,9,13,2,blue)+windshield+sedanTop+'</g>',
 base+dot(15,42,11.5,white,blue)+dot(49,42,11.5,white,blue)+path('M15 42L26 24H43L31 42H15M31 42L22 17M17 17H26M49 42L40 13H48Q53 13 51 18H48')+dot(31,42,3,sky)+path('M31 42L34 48H38'),
 base+path('M4 44V18Q4 13 9 13H43Q48 13 50 19L54 29Q60 32 60 37V44Z',white)+box(9,18,23,13,1,light)+path('M37 18H45L50 30H37Z',mist)+path('M20 18V31M36 16V42M4 37H32M55 37H59')+wheels,
 box(12,14,40,42,4)+box(12,14,40,11,3,mist)+box(26,5,12,14,2,white)+dot(32,10,1.6,ink)+dot(25,35,4,sky)+path('M18 47Q18 41 25 41T32 47Z',light)+path('M37 35H45M37 41H43'),
 base+box(8,7,48,47,2)+box(14,21,30,33,0,light)+path('M29 21V54M24 16L27 12L30 16M35 12L38 16L41 12')+dot(50,33,1.4,blue)+dot(50,40,1.4,white),
 base+path('M8 20H38L41 52H5Z',white)+path('M16 26V15A7 7 0 0 1 30 15V26')+box(27,30,32,23,2,mist)+path('M39 30H47V40L43 38L39 40Z',white)+path('M32 48H39'),
 base+box(7,44,50,6,2,white)+path('M12 44A20 20 0 0 1 52 44Z',light)+path('M19 38Q21 31 29 30','none',blue)+box(27,17,10,6,2,sky)+path('M32 11V6M20 15L16 10M44 15L48 10'),
 box(5,11,54,25,4)+box(11,26,42,10,1,mist)+path('M12 31H52M45 18H51')+path('M20 41V44Q20 52 11 50M32 41V55M44 41V44Q44 52 53 50','none',blue,2.6),
 base+box(12,12,40,30,8,light)+path('M14 50V54M50 50V54M32 12V34')+box(13,34,38,12,5)+path('M7 34C7 27 17 27 17 34V41H47V34C47 27 57 27 57 34V46Q57 50 52 50H12Q7 50 7 46Z',mist)
 ];
 const equipment=[
 base+box(10,26,6,27,1,light)+box(48,26,6,27,1,light)+box(4,19,56,7,1)+path('M6 53H21M43 53H58M13 34H16M48 34H51M25 26V31H38V26')+path('M32 9V15M29 12L32 8L35 12'),
 base+box(18,7,28,25,6,light)+path('M10 25H15V39H49V25H54M32 40V51M17 54V51H47V54M24 25H40')+box(15,34,34,8,4,mist),
 base+screen+path('M27 46L25 54H39L37 46M20 54H44',white),
 box(16,6,32,22,1)+box(6,19,52,27,4,mist)+dot(49,26,1.6,blue)+box(12,31,40,9,1,blue)+box(16,35,32,21,1)+path('M22 42H42M22 48H36'),
 base+box(14,12,36,40,2,light)+box(18,5,28,7,2,mist)+box(12,12,40,14,2)+dot(22,19,2,sky)+path('M30 19H44M30 26V31M35 26V31M22 48H44')+box(33,36,10,8,4)+path('M23 34H39V41Q39 48 31 48T23 41Z',white),
 base+box(8,24,48,25,10,mist)+box(8,16,48,24,12)+box(29,21,6,10,3,sky)+path('M25 27A7 7 0 0 0 39 27M32 34V36'),
 base+box(6,39,52,12,3)+path('M12 38V23M52 38V23M19 45H25')+dot(45,45,1,blue)+dot(50,45,1,sky)+path('M15 17Q32 1 49 17M21 23Q32 12 43 23M27 29Q32 24 37 29','none',blue,2.8)+dot(32,33,1,ink),
 base+box(14,7,36,44,2,light)+path('M14 22H50M14 36H50M28 14H36M28 29H36M28 43H36M20 51V54M44 51V54'),
 base+box(5,15,54,34,3)+box(10,20,32,24,2,mist)+dot(50,25,3,white)+dot(50,36,3,white)+path('M10 49V53H14M54 49V53H50M16 30L22 24M17 37L28 26','none',blue),
 base+box(18,5,28,51,4)+box(22,16,20,23,1,light)+path('M27 16V22M37 16V22M18 43H46M26 10H38')+path('M27 28H37L36 36H28Z',white),
 screen+path('M7 45H57L61 50Q61 54 57 54H7Q3 54 3 50Z',white)+path('M27 49H37'),
 box(9,9,46,46,5)+box(15,15,34,21,2,light)+path('M23 25L27 21V31M33 23Q33 20 37 21T39 26L33 31H41M18 45H24M39 45H45M42 42V48')+dot(32,45,2,sky)
 ];
 return (towerItem,index)=>`<span class="thumb"><svg viewBox="0 0 64 64" aria-hidden="true" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">${(towerItem?tower:equipment)[index]}</svg></span>`;
})();
