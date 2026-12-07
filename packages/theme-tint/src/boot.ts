/* The first-paint twin of `layerCss()`: same snapshot, same law, emitted before
   anything renders. It is a string on purpose — it has to run inside `<head>`
   ahead of hydration, where no module has loaded yet. The unit test
   `tests/style-tint-boot.test.ts` holds its output equal to `layerCss()` for the
   same snapshot; change one and the other must follow. */
export const CUSTOM_STYLE_BOOT_SCRIPT = `(function(){try{
var raw=localStorage.getItem("custom-style");if(!raw)return;
var s=JSON.parse(raw);if(!s||s.version!==1||!s.colors||!s.radius||!s.shadow||!s.fonts)return;
var seg=location.pathname.split("/").filter(Boolean)[0];
if(seg==="neo"||seg==="neon"||seg==="flat")return;
function P(v){var r=/^oklch\\(\\s*([\\d.]+)(%?)\\s+([\\d.]+|none)\\s+([\\d.]+|none)/.exec((v||"").trim());
if(!r)return null;var l=parseFloat(r[1]);return {l:r[2]==="%"?l/100:l,c:r[3]==="none"?0:parseFloat(r[3]),h:r[4]==="none"?0:parseFloat(r[4])};}
function LI(c){return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}
function C1(x){return x<0?0:x>1?1:x;}
function LUM(o){var h=o.h*Math.PI/180,a=o.c*Math.cos(h),b=o.c*Math.sin(h);
var l_=o.l+0.3963377774*a+0.2158037573*b,m_=o.l-0.1055613458*a-0.0638541728*b,s_=o.l-0.0894841775*a-1.291485548*b;
var l3=l_*l_*l_,m3=m_*m_*m_,s3=s_*s_*s_;
return .2126*C1(4.0767416621*l3-3.3077115913*m3+0.2309699292*s3)+.7152*C1(-1.2684380046*l3+2.6097574011*m3-0.3413193965*s3)+.0722*C1(-0.0041960863*l3-0.7034186147*m3+1.707614701*s3);}
function CR(a,b){var x=LUM(a),y=LUM(b);return x>=y?(x+.05)/(y+.05):(y+.05)/(x+.05);}
var INK={l:0.145,c:0,h:0},PAPER={l:0.985,c:0,h:0};
function FG(v){var c=P(v);if(!c)return "oklch(14.5% 0 none)";
return CR(INK,c)>=CR(PAPER,c)?"oklch(14.5% 0 none)":"oklch(98.5% 0 none)";}
function F(o){var l=Math.max(0,Math.min(1,o.l)),c=Math.max(0,o.c),h=((o.h%360)+360)%360;
return "oklch("+(l*100).toFixed(2)+"% "+c.toFixed(4)+" "+h.toFixed(2)+")";}
function HOV(v,md){var c=P(v);if(!c)return v;var wide=md==="light"?c.l<0.3:c.l>0.7;var st=(wide?0.22:0.06)*(md==="light"?1:-1);var n=c.l+st;
if(n>1||n<0)n=c.l-st;return F({l:Math.max(0,Math.min(1,n)),c:c.c,h:c.h});}
function RPX(b){var v=parseFloat(b);if(!isFinite(v))return 12;var px=/rem$/.test((b||"").trim())?v*16:v;
return Math.min(48,Math.max(0,Math.round(px)));}
function R(n){return Math.round(n*10)/10;}
function I(v){return "color-mix(in oklab, var(--shadow-ink) "+v+"%, transparent)";}
function BR(v){return "color-mix(in oklab, var(--primary) "+v+"%, transparent)";}
var SH={
soft:{faint:"0 1px 2px 0 "+I(5),
subtle:"0 2px 6px -1px "+I(6)+", 0 1px 2px 0 "+I(4),
base:"0 4px 12px -2px "+I(8)+", 0 1px 3px 0 "+I(6),
elevated:"0 8px 30px -4px "+I(10)+", 0 2px 6px -1px "+I(6),
pressed:"inset 0 2px 4px 0 "+I(10)},
halo:{faint:"0 4px 14px -6px "+BR(28),
subtle:"0 6px 20px -8px "+BR(32),
base:"0 8px 30px -8px "+BR(35),
elevated:"0 12px 44px -10px "+BR(45),
pressed:"inset 0 2px 8px 0 "+BR(30)},
glow:{faint:"0 0 8px "+BR(20)+", 0 0 16px "+BR(10),
subtle:"0 0 12px "+BR(26)+", 0 0 24px "+BR(14),
base:"0 0 15px "+BR(36)+", 0 0 30px "+BR(18),
elevated:"0 0 22px "+BR(46)+", 0 0 44px "+BR(24),
pressed:"inset 0 0 12px 0 "+BR(32)},
inner:{faint:"inset 0 1px 2px 0 "+I(8),
subtle:"inset 0 2px 5px 0 "+I(10),
base:"inset 0 4px 10px 0 "+I(14),
elevated:"inset 0 6px 16px 0 "+I(18),
pressed:"inset 0 4px 12px 0 "+I(22)},
layered:{faint:"0 1px 1px "+I(8)+", 0 2px 2px "+I(6),
subtle:"0 1px 1px "+I(8)+", 0 2px 2px "+I(6)+", 0 4px 4px "+I(4),
base:"0 1px 1px "+I(8)+", 0 2px 2px "+I(6)+", 0 4px 4px "+I(4)+", 0 8px 8px "+I(3),
elevated:"0 1px 1px "+I(8)+", 0 2px 2px "+I(6)+", 0 4px 4px "+I(4)+", 0 8px 8px "+I(3)+", 0 16px 16px "+I(2),
pressed:"inset 0 2px 4px 0 "+I(12)},
elevation:{faint:"0 1px 1px -1px "+I(18)+", 0 1px 1px 0 "+I(12)+", 0 1px 3px 0 "+I(10),
subtle:"0 1px 2px -1px "+I(20)+", 0 2px 2px 0 "+I(14)+", 0 1px 5px 0 "+I(12),
base:"0 3px 3px -2px "+I(20)+", 0 3px 4px 0 "+I(14)+", 0 1px 8px 0 "+I(12),
elevated:"0 3px 5px -1px "+I(20)+", 0 6px 10px 0 "+I(14)+", 0 1px 18px 0 "+I(12),
pressed:"inset 0 2px 6px 0 "+I(18)}};
var md=RPX(s.radius.base),sh=s.shadow&&s.shadow.series;if(!sh||!SH[sh])return;s.shadow.color=s.shadow.color||"oklch(14.5% 0 none)";
function V(mode){return {
"--primary":s.colors.primary,"--muted":s.colors.muted,"--accent":s.colors.accent,"--background":s.colors.background,
"--foreground":FG(s.colors.background),"--primary-foreground":FG(s.colors.primary),
"--muted-foreground":FG(s.colors.muted),"--accent-foreground":FG(s.colors.accent),
"--primary-hover":HOV(s.colors.primary,mode),
"--radius-xs":Math.max(0,md-8)+"px","--radius-sm":Math.max(0,md-4)+"px","--radius-md":md+"px",
"--radius-lg":(md?md+4:0)+"px","--radius-xl":(md?md+12:0)+"px",
"--radius-pill":(md?"9999px":"0px"),"--radius-disc":(md?"9999px":"0px"),
"--shadow-ink":s.shadow.color||"oklch(14.5% 0 none)",
"--elevation-faint":SH[sh].faint,"--elevation-subtle":SH[sh].subtle,"--elevation-base":SH[sh].base,
"--elevation-elevated":SH[sh].elevated,"--elevation-pressed":SH[sh].pressed,
"--font-sans":s.fonts.sans,"--font-mono":s.fonts.mono};}
function B(sel,mode){var vars=V(mode),out=sel+" {\\n";
for(var k in vars)out+="  "+k+": "+vars[k]+";\\n";
return out+"}";}
var el=document.createElement("style");el.id="custom-style-layer";
el.textContent=B(":root","light")+"\\n\\n"+B(".dark","dark")+"\\n";
document.head.appendChild(el);
}catch(e){}})();`;
