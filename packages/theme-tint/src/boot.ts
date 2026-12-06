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
function EL(p){var o=Math.max(0,p.offsetY),b=Math.max(0,p.blur),a=Math.min(90,Math.max(0,p.alpha));
function I(v){return "oklch(0% 0 0 / "+R(v)+"%)";}
return ["0 "+R(o)+"px "+R(b)+"px -1px "+I(a),"0 "+R(o*1.5)+"px "+R(b*1.6)+"px -2px "+I(a),
"0 "+R(o*3)+"px "+R(b*3)+"px -4px color-mix(in oklab, var(--primary) 14%, transparent)"].join(", ");}
var md=RPX(s.radius.base),sh=s.shadow;
function V(mode){return {
"--primary":s.colors.primary,"--muted":s.colors.muted,"--accent":s.colors.accent,"--background":s.colors.background,
"--foreground":FG(s.colors.background),"--primary-foreground":FG(s.colors.primary),
"--muted-foreground":FG(s.colors.muted),"--accent-foreground":FG(s.colors.accent),
"--primary-hover":HOV(s.colors.primary,mode),
"--radius-xs":Math.max(0,md-8)+"px","--radius-sm":Math.max(0,md-4)+"px","--radius-md":md+"px",
"--radius-lg":(md+4)+"px","--radius-xl":(md+12)+"px",
"--elevation-faint":EL({blur:sh.blur*0.5,alpha:sh.alpha*0.5,offsetY:sh.offsetY*0.3}),
"--elevation-subtle":EL({blur:sh.blur*0.6,alpha:sh.alpha*0.6,offsetY:sh.offsetY*0.6}),
"--elevation-base":EL(sh),
"--elevation-elevated":EL({blur:sh.blur*1.5,alpha:sh.alpha*1.5,offsetY:sh.offsetY*1.5}),
"--elevation-pressed":"inset 0 2px 6px 0 var(--accent)",
"--font-sans":s.fonts.sans,"--font-mono":s.fonts.mono};}
function B(sel,mode){var vars=V(mode),out=sel+" {\\n";
for(var k in vars)out+="  "+k+": "+vars[k]+";\\n";
return out+"}";}
var el=document.createElement("style");el.id="custom-style-layer";
el.textContent=B(":root","light")+"\\n\\n"+B(".dark","dark")+"\\n";
document.head.appendChild(el);
}catch(e){}})();`;
