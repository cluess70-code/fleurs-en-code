// Création : la Terre qui tourne, avec ses vrais continents (contours Natural Earth, domaine public).
// Une autre graine invente une planète imaginaire.
{
// Carte 360 x 180, un bit par degré : 1 = terre, 0 = mer.
const CARTE = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////n///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////7////////wAAAAA/gAADwAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAA///+A////////AAAAB//wAAAAAAAAAAH8gAAAAAAAAAAAAAAAAAAAAAAAYH3H//x////////+AAAAA/mAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAA8cAAwP/A////////+AAAAAPGAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAD4DA8+/+AP///////8AAAAAAAAAAAAAf4AAAAH/8AAAAAAAAAAAAAAAAAAAAAH/w83/8AAAf/////8AAAAAAAAAAAAH+AAAB////AAAB/sAAAAAAAAAAAAAAcA4AAw/8AAAP/////8AAAAAAAAAAAAeAAAAP///4AAAAAAAAAAAAAAAAAAAAf+AYe+d3gAAD/////4AAAAAAAAAAAB4AAAH/////+HwAOAAAAAAAAAAAAAAA//+4/4//wAAB/////wAAAAAAAAAAADwAHk3///////4Af4AAAAAwAAAAAAAAff/4O4///AAD/////wAAAAAAAAAAAHwAff////////4///gAAABAAA//gAACAP/+B8f//8AB////+wAAAAAAB/gAAAAAfv/////////////8AAAAAB///+P//H//n+D4f+AA3////AAAAAAA//8AAAA8fv///////////////P+wAf////////R6Cfz4f+AAf///4AAAAAAD///4ID/////////////////////8AD/////////////4Z/wA///4AAAAAAAP///+O////v//////////////////4H/////////////gD/8A///wAwYAAAAf//9+v///////////////////////4/////////////+A/84Af/8AA/8AAAA/8f+D///////////////////////BgP////////////zw//gAP/wAAf8AAAD/4/+f//////////////////////+AOB////////////HcA/gAP/gAADAAAAH/z/////////////////////////+AAH///////////8AwwPAAD/AAAAAAAB//H/////////////////////////+AAP///////////4AA/gAAB/AAAAAAAB//H//////////////////////3v/AAAP//z////////wAA/4AAAOAAAAAAAB//D/////////////////////+A/4AAAA/7AH///////wAA/4wAAAAAAAAAAB//gf////////////////////+DwAAAAArwAA///////4AA/94AAAAAAAAAYA5+A///////////////////4AAHgAAAAAD8AAD//////8AAf/8AAAAAAAAA8AC+C///////////////////wAAfgAAAAAOAAAB///////wAf/+AAAAAAAAA8AO8H///////////////////AAA/gAAAABwAAAA///////+A///AAAAAAAAA8ANwH//////////////////+AAB/AAAAAGAAAAAf///////z///4AAAAAAAHOAOD///////////////////+AAB+AAAAAAAAAABP///////x///8AAAAAAAPPB//////////////////////6AA8AAAAAAAAAAAj///////5///+AAAAAAAOfz//////////////////////+AA4AAAAAAAAAAAD///////////8AAAAAAAAfn//////////////////////6AAwAAAAAAAAAAAD///////////sAAAAAAAA8f//////////////////////7AAAAAAAAAAAAAAB/////////+MPAAAAAAAAD///////////////////////7AAAAAAAAAAAAAAAf/////////wfgAAAAAAAf///////////////////////yAAAAAAAAAAAAAAAf/////////gfgAAAAAAAH///////////////////////iAAAAAAAAAAAAAAAP/////////5AgAAAAAAAD//////v/x//////////////DAAAAAAAAAAAAAAAP/////////+AAAAAAAAAB/////H//B/////////////+AAAAAAAAAAAAAAAAP////////84AAAAAAAAAD//n/+AP+H/////////////8HAAAAAAAAAAAAAAAP////////wgAAAAAAAAH//jz/+AD+H/////////////4PwAAAAAAAAAAAAAAf////////gAAAAAAAAAH/4F4/8AB/B////////////+APAAAAAAAAAAAAAAAP////////wAAAAAAAAAH/4A+f+Ph/g////////////8AIAAAAAAAAAAAAAAAP///////+AAAAAAAAAAH/gMPfP///x///////////v4AMAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/AMCOP///h//////////+ZwAMAAAAAAAAAAAAAAAH///////4AAAAAAAAAAP/AAGHP///g//////////8B4AYAAAAAAAAAAAAAAAH///////wAAAAAAAAAAH+AAcHH///w//////////+w4A4AAAAAAAAAAAAAAAD///////wAAAAAAAAAAA8f+ACD///////////////g8D4AAAAAAAAAAAAAAAB///////wAAAAAAAAAAAz/+AAQE//////////////A4f4AAAAAAAAAAAAAAAB///////gAAAAAAAAAAB//+AAAA//////////////Ax/gAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAD//+AAAB//////////////gD8AAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAAH///4OAB//////////////gDAAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAAP///8P4j//////////////wDAAAAAAAAAAAAAAAAAACf////4AAAAAAAAAAAP/////////////////////wAAAAAAAAAAAAAAAAAAABf//zgYAAAAAAAAAAAP/////////P///////////wAAAAAAAAAAAAAAAAAAAAv//AAcAAAAAAAAAAA//////////n///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAB///////9//j///////////gAAAAAAAAAAAAAAAAAAAAb/+AANgAAAAAAAAAD///////8//wn//////////AAAAAAAAAAAAAAAAAAAAAJ/+AAMAAAAAAAAAAH///////+f/8b//////////AAAAAAAAAAAAAAAAAAAAAM/+AAAgAAAAAAAAAH///////+f/84Af///////+wAAAAAAAAAAAAAAAAAAAAGf8AAAAAAAAAAAAAP////////P//+AP///////4wAAAAAAAAAAAAAAAAAAAAAP8AA/AAAAAAAAAAf////////n///AH///////ggAAAAAAAAAAAAAAAAAAAAAP+A4BgAAAAAAAAAf////////n///AD//+P//8AAAAAAAAAAAAAAAAAAAAAAAP+B4A8AAAAAAAAAf////////j//+AAf/4P/+IAAAAAAAAAAAAAAAgAAAAAAAH/B4AB4AAAAAAAAf////////j//8AAf/wH/8YAAAAAAAAAAAAAAAAAAAAAAAD//wAj9AAAAAAAAP////////x//4AAf/AD/8QAQAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAP////////4//wAAf+AD/+AA4AAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAAf////////4f/AAAf8AD//AA4AAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAf////////8f8AAAP4AAP/gAwAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAf////////+fwAAAPwAAP/gAwAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAf/////////eAAAAPwAAP/wA8AAAAAAAAAAAAAAAAAAAAAAAAHgAgAAAAAAAAf/////////4AAAAHwAAN/gASAAAAAAAAAAAAAAAAAAAAAAAADAB4AAAAAAAAP/////////g4AAAHwAAMfgALAAAAAAAAAAAAAAAAAAAAAAAADgP/eAAAAAAAH//////////4AAADwAAIPABOAAAAAAAAAAAAAAAAAAAAAAAAByP/+AAAAAAAD//////////4AAADoAAMEACNAAAAAAAAAAAAAAAAAAAAAAAAA9///AAAAAAAB//////////wAAABMAAMAAAHgAAAAAAAAAAAAAAAAAAAAAAAAE///wAAAAAAB//////////wAAAAMAAGAAAPgAAAAAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAf/////////gAAAAMAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAP/B///////gAAAAAAADgAeAAAAAAAAAAAAAAAAAAAAAAAAAAA////wAAAAAACAA///////AAAAAAAAzwA+AAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAH/////+AAAAAAAAZwB8AAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAAAAAAAAH/////8AAAAAAAAfwH8AAAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////4AAAAAAAAHwf8AYAAAAAAAAAAAAAAAAAAAAAAAAD////8AAAAAAAAAH/////wAAAAAAAAHwf8+YAAAAAAAAAAAAAAAAAAAAAAAAH/////AAAAAAAAAH/////gAAAAAAAADwf9AAgAAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAAH/////AAAAAAAAAD4P54BxAAAAAAAAAAAAAAAAAAAAAAAH//////AAAAAAAAD////+AAAAAAAAAB8P5wA74AAAAAAAAAAAAAAAAAAAAAAH//////4AAAAAAAB////8AAAAAAAAAA8A54uf/AIAAAAAAAAAAAAAAAAAAAAH//////+AAAAAAAB////8AAAAAAAAAAcAB4AH/wYAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAAMABIAA/xyAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAAHkAAAI/8BAAAAAAAAAAAAAAAAAAAAD///////wAAAAAAAf///4AAAAAAAAAAB+AAAA/8AIAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAADmpgAvMAAAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAABCAAAHACAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///8AAAAAAAAAAAAAAAAABgBAAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAf///+AAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAf///+AQAAAAAAAAAAAAB+DAAAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAA////+AwAAAAAAAAAAAAD8HAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+AwAAAAAAAAAAAB38HgAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAA////+D4AAAAAAAAAAAD/+HwAAAAAAAAAAAAAAAAAAAAAAB/////4AAAAAAAB////8PwAAAAAAAAAAAH//HwAAAABAAAAAAAAAAAAAAAAAA/////4AAAAAAAB////wPwAAAAAAAAAAAP///wAAAAGAAAAAAAAAAAAAAAAAAf////4AAAAAAAA////gPgAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAH////+AAIAAAAAAAAAAAAAAAAAAAAP////gAAAAAAAAP//+AfAAAAAAAAAAAf/////AAGAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAP///AfAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAAAP///AfAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///gAAAAAAAAAP//+AOAAAAAAAAAAB//////wAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAP//4AEAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAD//wAAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAA//AAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/+AAAAAAAAAAAAAAP/AP//4AAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAA/4AAAAAAAAAAAAAAf8AH//wAAAAAAAAAAAAAAAAAAAAAA///AAAAAAAAAAAAcAAAAAAAAAAAAAAAfAAF//gAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAABgAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAgAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAwAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADYAAAA+AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAADQAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAOAAAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAH8AAAAGAB4P4Pz+AAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAB//jAAH//////////wAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAACA////8Af///////////gAAAAAAAAAAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAP3////8D/////////////4AAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAB+/////////4f//////////////wAAAAAAAAAAAAAAAAAAAH/+AAAAAAAAf////////////4////////////////4AAAAAAAAAAAAAA+AAAAz+AAAAAAAB//////////////////////////////4AAAAAAAAAADgAB///nj/+AAAAAAAP//////////////////////////////wAAAAAAAA////4Af/////8AAAAAAAP/////////////////////////////8AAAAAAAD/////////////wAAAAAAD//////////////////////////////wAAAAAAAP////////////wAAAAAAf///////////////////////////////wAAAAAD/////////////8AAAAAAD////////////////////////////////wAAAADx/////////////gAAAD8A/////////////////////////////////+AAAAA4D////////////gAAAH+A////////////////////////////////+AAAAAAAAH////////////g/A/4AA///////////////////////////////+AAAAAAAf//////////////4ADg//////////////////////////////////AAAAAAAH///////////////h////////////////////////////////////4AAAAAAP/////////////////////////////////////////////////////gAEeD///////////////////////////////////////////////////////8AAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

window.CARTE_TERRE = CARTE;                       // sert aussi au système solaire
const FS = `
uniform sampler2D uCarte;
const vec2 CENTRE = vec2(288., 312.); const float RAYON = 206.;
float terre(vec3 n){
  if (uGraine > .5) return smoothstep(.50, .53, fbm(n*2.1 + uGraine*3.7) + .10*fbm(n*7.));
  vec2 m = vec2(atan(n.x, n.z)/6.28318 + .5, .5 - asin(clamp(n.y,-1.,1.))/3.14159);
  return smoothstep(.35, .65, textureLod(uCarte, m, 0.).r);
}
vec3 tourner(vec3 n, float lacet, float tangage){
  n.yz = rot(tangage)*n.yz; n.xz = rot(lacet)*n.xz; return n;
}
void main(){
  vec2 p = P, d = (p - CENTRE)/RAYON; d.y = -d.y;
  float r = length(d), age = uT;
  vec3 c = vec3(0.);

  // Ciel étoilé
  vec2 g = floor(p/9.), e = fract(p/9.) - .5; float n0 = h2(g + 3.);
  c += vec3(.75,.82,1.)*step(.965, n0)*smoothstep(.34, .0, length(e))*(.35 + .65*sin(uT*(.6+n0*2.) + n0*90.)*.5 + .3);
  c += uA*.9*pow(fbm(p*.006 + 4.), 3.);

  vec3 soleil = normalize(vec3(-.62 + uSouris.x*.5, .42 - uSouris.y*.3, .66));
  float lune = uT*.32 + 2.2; vec3 L = vec3(cos(lune)*1.30, .30*sin(lune) + .22*cos(lune), sin(lune)*1.2);
  float dl = length(d - L.xy), rl = .098;
  bool devant = L.z > 0.;

  if (r < 1.) {
    vec3 N = vec3(d, sqrt(1. - r*r));
    float tang = .32 - clamp(uAngle.y, -1.2, 1.2), lac = 1.40 - uT*.16 - uAngle.x;
    vec3 q = tourner(N, -lac, tang);
    float sol = terre(q), relief = fbm(q*6. + 2.), pole = smoothstep(.80, .93, abs(q.y) + .10*relief);
    float jour = dot(N, soleil), lum = smoothstep(-.12, .85, jour);
    // Relief : on compare la hauteur juste à côté, dans la direction du soleil.
    float pente = (fbm(q*9. + 2.) - fbm(q*9. + 2. + .10*vec3(-.6,.4,.6)))*2.2*sol;
    vec3 mer = mix(uA*.55, uA*1.15, fbm(q*3.)) + vec3(.9,.95,1.)*pow(max(dot(reflect(-soleil,N), vec3(0,0,1)),0.), 18.)*.55;
    vec3 ter = mix(uB, uC, smoothstep(.38, .62, relief + .25*(1.-abs(q.y)*1.8)));
    float cote = terre(normalize(q + vec3(.022,.0,.0))) + terre(normalize(q - vec3(0.,.022,.0))) - 2.*sol;
    vec3 k = mix(mer, ter*(1. + pente), sol);
    k += vec3(.75,.95,1.)*.40*abs(cote);
    k = mix(k, vec3(.92,.96,1.), pole*.9);
    vec3 qn = q; qn.xz = rot(uT*.012)*qn.xz;                               // les nuages glissent sur la Terre
    float nua = smoothstep(.50, .74, fbm(qn*vec3(3.2,5.2,3.2) + vec3(0., 0., fbm(qn*2.5)*1.6)));
    k = mix(k, vec3(1.,.98,.97), nua*.72);
    float ombre = smoothstep(.50, .74, fbm((qn + vec3(-.05,.04,.03))*vec3(3.2,5.2,3.2) + vec3(0., 0., fbm(qn*2.5)*1.6)));
    k *= 1. - .30*ombre*(1.-nua);                                          // ombre des nuages au sol
    k *= .05 + 1.05*lum;
    // Villes allumées du côté nuit
    float ville = step(.80, h3(floor(q*46.)))*smoothstep(.45,.62, fbm(q*5. + 9.))*sol;
    k += vec3(1.,.70,.30)*ville*smoothstep(.10, -.22, jour)*(1.-nua)*1.2;
    // Aurores autour des pôles, côté nuit
    float lat = abs(q.y) - .90 - .006*sin(atan(q.x,q.z)*4. + uT*.6);
    k += mix(vec3(.15,1.,.55), uD, .3)*exp(-lat*lat*2600.)*(.35 + .9*bruit(vec2(atan(q.x,q.z)*9., uT*.5)))*smoothstep(.35, -.15, jour)*.9;
    // Méridiens, visibles pendant l'apparition
    vec2 m = vec2(atan(q.x,q.z), asin(clamp(q.y,-1.,1.)))*57.2958;
    vec2 gr = abs(fract(m/15. + .5) - .5)*15.;
    float grille = max(smoothstep(1.3, .2, gr.x*cos(m.y/57.3)), smoothstep(1.3, .2, gr.y));
    float ecran = smoothstep(0., .08, age*.62 - .35 - (1. - d.y)*.5);
    k = mix(uD*grille*.75*smoothstep(0., .7, age - .12 - r*.4), k, ecran);
    k += uD*exp(-pow((age*.62 - .35 - (1. - d.y)*.5)*22., 2.))*1.2;
    k += uD*pow(r, 5.)*.75*(.25 + .75*smoothstep(-.4, .6, jour));
    c = k;
  } else {
    float jour = .30 + .70*smoothstep(-.6, .8, dot(normalize(vec3(d, .15)), soleil));
    c += uD*(exp(-(r-1.)*17.)*.85 + exp(-(r-1.)*4.5)*.16)*jour*smoothstep(.2, 1.4, age);
  }
  if (dl < rl && (devant || r > 1.)) {
    vec3 N = vec3((d - L.xy)/rl, 0.); N.z = sqrt(max(0., 1. - dot(N.xy,N.xy)));
    float cra = .65 + .5*fbm(N*4. + 7.) - .28*smoothstep(.56, .64, bruit(N*3.5));
    c = mix(c, vec3(.92,.90,.86)*cra*(.06 + smoothstep(-.1, .8, dot(N, soleil))), smoothstep(1.2, 2., age));
  }
  // Un satellite et sa traînée
  float sa = uT*.55 + 1.; for (float k = 0.; k < 9.; k++) {
    float a = sa - k*.035; vec3 s = vec3(cos(a)*1.16, sin(a)*.62 + cos(a)*.30, sin(a)*.95); float ds = length(d - s.xy)*RAYON;
    if (s.z > 0. || length(s.xy) > 1.) c += mix(vec3(1.), uD, k/9.)*smoothstep(k < 1. ? 4.4 : 2.6, .5, ds)*(k < 1. ? 1. : .55*(1. - k/9.))*smoothstep(2.4, 3.2, age);
  }
  o = vec4(c, 1.);
}`;

const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'terre', nom: 'La Terre', envie: 'Je veux la Terre', autre: 'Inventer une autre planète', teinte: '#7cc4ff',
  pastille: 'd', astuce: 'Fais-la tourner en glissant dessus.',
  palettes: {
    bleue: pal('Bleue', [.08,.26,.62], [.16,.46,.20], [.62,.50,.28], [.36,.66,1]),
    rouge: pal('Rouge', [.32,.08,.07], [.66,.26,.12], [.86,.52,.28], [1,.52,.32]),
    menthe: pal('Menthe', [.05,.34,.36], [.30,.62,.48], [.80,.86,.62], [.46,1,.82]),
    violette: pal('Violette', [.20,.10,.46], [.52,.24,.66], [.92,.56,.70], [.74,.52,1]),
  },
  source: FS,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs, lier }) {
    const prog = programme(VS_PLEIN, ENTETE + FS), octets = atob(CARTE), px = new Uint8Array(360 * 180);
    for (let i = 0; i < px.length; i++) px[i] = octets.charCodeAt(i >> 3) >> (7 - (i & 7)) & 1 ? 255 : 0;
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 360, 180, 0, gl.RED, gl.UNSIGNED_BYTE, px);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return (t, o) => { gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); lier(0, tex); prog.utiliser({ ...communs(t, o, this.palettes[o.palette]), uCarte: 0 }); plein(); };
  },
});
}
