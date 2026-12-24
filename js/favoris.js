// Les favoris : un cœur sur chaque création, et une salle à soi. La liste reste dans le navigateur du visiteur.
window.Favoris = (() => {
  const CLE = 'favoris', COEUR = '<svg class="dessin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3C6.400 16.400 3 13 3 9.100A4.600 4.600 0 0 1 7.600 4.500c1.900 0 3.500 1 4.400 2.600.9-1.600 2.500-2.600 4.400-2.600A4.600 4.600 0 0 1 21 9.100c0 3.900-3.400 7.300-9 11.200z"/></svg>'.replace(/(\.\d)00/g, '$1');
  let liste = []; try { liste = JSON.parse(localStorage.getItem(CLE)) || []; } catch { /* Navigation privée : les favoris durent le temps de la visite. */ } if (!Array.isArray(liste)) liste = [];
  const temoins = new Set(), a = id => liste.includes(id), prevenir = id => { for (const f of temoins) f(id); };
  const basculer = id => { liste = a(id) ? liste.filter(x => x !== id) : [...liste, id]; try { localStorage.setItem(CLE, JSON.stringify(liste)); } catch { /* idem */ } prevenir(id); };
  addEventListener('storage', e => { if (e.key === CLE) { try { liste = JSON.parse(e.newValue) || []; } catch { liste = []; } prevenir(null); } });
  // Un bouton cœur, plein quand la création est dans la salle du visiteur. quoi() donne la création du moment.
  const bouton = (b, quoi) => {
    b.type = 'button'; b.classList.add('coeur'); b.innerHTML = COEUR;
    const noter = () => { const c = quoi(); if (!c) return; const oui = a(c.id), n = oui ? `Remove ${c.nom} from my room` : `Add ${c.nom} to my room`; b.setAttribute('aria-pressed', oui); b.setAttribute('aria-label', n); b.title = oui ? 'In my room' : 'Add to my room'; };
    b.addEventListener('click', e => { e.preventDefault(); basculer(quoi().id); b.classList.remove('bat'); b.offsetWidth; if (a(quoi().id)) b.classList.add('bat'); }); temoins.add(noter); noter(); return noter;
  };
  return { COEUR, bouton, a, basculer, suivre: f => { temoins.add(f); }, get liste() { return liste; } };
})();
