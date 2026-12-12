/* The first-paint twin of `layerCss()`: same snapshot, same law, emitted before
   anything renders. It is a string on purpose — it has to run inside `<head>`
   ahead of hydration, where no module has loaded yet. The unit test
   `tests/style-tint-boot.test.ts` holds its output equal to `layerCss()` for the
   same snapshot; change one and the other must follow. Legacy v1 snapshots
   (single shelf) are migrated on read: stored colours land on the light shelf,
   the dark one falls back to the same fixed default as `DARK_SHELF` — no
   derivation, night needs its own pick. All six shadow series share the one
   user-picked colour (`--shadow-ink`) and are boosted ×5 at night (clamped
   ≤75%) — same law as the engine's `INK_NIGHT_BOOST` — so shadows read via
   lightness difference instead of inverting. The shadow colour is per-shelf:
   light reads `shadow.color`, dark reads `shadow.darkColor` (falling back to
   `shadow.color`), matching the engine's `derive()`. 内联回退值（默认夜档 /
   兼容墨色）从生成的出厂令牌插值，单一权威律同引擎（用户定 2026-12-11）。 */
import { CHART_ANCHOR, DEFAULT_SHADOW_INK, DARK_SHELF } from "./engine";

export const CUSTOM_STYLE_BOOT_SCRIPT = `(function(){try{
var raw=localStorage.getItem("custom-style");if(!raw)return;
var s=JSON.parse(raw);if(!s||(s.version!==1&&s.version!==2)||!s.colors||!s.radius||!s.shadow||!s.fonts)return;
var lite=s.colors.light||s.colors;if(!lite||!lite.primary||!lite.muted||!lite.accent||!lite.background)return;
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
function NI(v,md){return I(md==="dark"?Math.min(75,v*5):v);}
function SH(md){return {
soft:{faint:"0 1px 2px 0 "+NI(5,md),
subtle:"0 2px 6px -1px "+NI(6,md)+", 0 1px 2px 0 "+NI(4,md),
base:"0 4px 12px -2px "+NI(8,md)+", 0 1px 3px 0 "+NI(6,md),
elevated:"0 8px 30px -4px "+NI(10,md)+", 0 2px 6px -1px "+NI(6,md),
pressed:"inset 0 2px 4px 0 "+NI(10,md)},
halo:{faint:"0 4px 14px -6px "+NI(28,md),
subtle:"0 6px 20px -8px "+NI(32,md),
base:"0 8px 30px -8px "+NI(35,md),
elevated:"0 12px 44px -10px "+NI(45,md),
pressed:"inset 0 2px 8px 0 "+NI(30,md)},
glow:{faint:"0 0 8px "+NI(20,md)+", 0 0 16px "+NI(10,md),
subtle:"0 0 12px "+NI(26,md)+", 0 0 24px "+NI(14,md),
base:"0 0 15px "+NI(36,md)+", 0 0 30px "+NI(18,md),
elevated:"0 0 22px "+NI(46,md)+", 0 0 44px "+NI(24,md),
pressed:"inset 0 0 12px 0 "+NI(32,md)},
inner:{faint:"inset 0 1px 2px 0 "+NI(8,md),
subtle:"inset 0 2px 5px 0 "+NI(10,md),
base:"inset 0 4px 10px 0 "+NI(14,md),
elevated:"inset 0 6px 16px 0 "+NI(18,md),
pressed:"inset 0 4px 12px 0 "+NI(22,md)},
layered:{faint:"0 1px 1px "+NI(8,md)+", 0 2px 2px "+NI(6,md),
subtle:"0 1px 1px "+NI(8,md)+", 0 2px 2px "+NI(6,md)+", 0 4px 4px "+NI(4,md),
base:"0 1px 1px "+NI(8,md)+", 0 2px 2px "+NI(6,md)+", 0 4px 4px "+NI(4,md)+", 0 8px 8px "+NI(3,md),
elevated:"0 1px 1px "+NI(8,md)+", 0 2px 2px "+NI(6,md)+", 0 4px 4px "+NI(4,md)+", 0 8px 8px "+NI(3,md)+", 0 16px 16px "+NI(2,md),
pressed:"inset 0 2px 4px 0 "+NI(12,md)},
elevation:{faint:"0 1px 1px -1px "+NI(18,md)+", 0 1px 1px 0 "+NI(12,md)+", 0 1px 3px 0 "+NI(10,md),
subtle:"0 1px 2px -1px "+NI(20,md)+", 0 2px 2px 0 "+NI(14,md)+", 0 1px 5px 0 "+NI(12,md),
base:"0 3px 3px -2px "+NI(20,md)+", 0 3px 4px 0 "+NI(14,md)+", 0 1px 8px 0 "+NI(12,md),
elevated:"0 3px 5px -1px "+NI(20,md)+", 0 6px 10px 0 "+NI(14,md)+", 0 1px 18px 0 "+NI(12,md),
pressed:"inset 0 2px 6px 0 "+NI(18,md)}};}
var md=RPX(s.radius.base),sh=s.shadow&&s.shadow.series;if(!sh||["soft","halo","glow","inner","layered","elevation"].indexOf(sh)<0)return;s.shadow.color=s.shadow.color||${JSON.stringify(DEFAULT_SHADOW_INK)};s.shadow.darkColor=s.shadow.darkColor||s.shadow.color;
var d2=s.colors.dark;var dk=(d2&&d2.primary&&d2.muted&&d2.accent&&d2.background)?d2:${JSON.stringify(DARK_SHELF)};
var ch=(s.chart&&typeof s.chart==="object")?s.chart:{};
var chL=typeof ch.light==="string"?ch.light:"",chD=typeof ch.dark==="string"?ch.dark:"";
function V(mode){var c=mode==="dark"?dk:lite,T=SH(mode);return {
"--primary":c.primary,"--muted":c.muted,"--accent":c.accent,"--background":c.background,
"--foreground":FG(c.background),"--primary-foreground":FG(c.primary),
"--muted-foreground":FG(c.muted),"--accent-foreground":FG(c.accent),
"--primary-hover":HOV(c.primary,mode),"--chart":(mode==="dark"?(chD||chL):chL)||${JSON.stringify(CHART_ANCHOR)},
"--radius-xs":Math.max(0,md-8)+"px","--radius-sm":Math.max(0,md-4)+"px","--radius-md":md+"px",
"--radius-lg":(md?md+4:0)+"px","--radius-xl":(md?md+12:0)+"px",
"--radius-pill":(md?"9999px":"0px"),
"--shadow-ink":mode==="dark"?(s.shadow.darkColor||s.shadow.color||${JSON.stringify(DEFAULT_SHADOW_INK)}):(s.shadow.color||${JSON.stringify(DEFAULT_SHADOW_INK)}),
"--elevation-faint":T[sh].faint,"--elevation-subtle":T[sh].subtle,"--elevation-base":T[sh].base,
"--elevation-elevated":T[sh].elevated,"--elevation-pressed":T[sh].pressed,
"--font-sans":s.fonts.sans,"--font-mono":s.fonts.mono};}
function B(sel,mode){var vars=V(mode),out=sel+" {\\n";
for(var k in vars)out+="  "+k+": "+vars[k]+";\\n";
return out+"}";}
var el=document.createElement("style");el.id="custom-style-layer";
el.textContent=B(":root","light")+"\\n\\n"+B(".dark","dark")+"\\n";
document.head.appendChild(el);
}catch(e){}})();`;
