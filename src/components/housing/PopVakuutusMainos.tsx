import { Nuoli } from '../osat/osat';

/**
 * POP Vakuutuksen mainos vakuutussivulla. Vain suomeksi, koska POPin sivut ja ehdot ovat suomeksi ja ostamiseen tarvitaan
 * suomalainen henkilötunnus.
 *
 * KAKSI KYTKINTÄ, molemmat oletuksena pois:
 *   - VITE_POP_VAKUUTUS=1 näyttää mainoksen. Se on päällä vain esikatselussa.
 *   - KUMPPANILINKKI vaihtaa napin kumppanilinkiksi. Siihen asti nappi vie POPin sivulle ilman palkkiota.
 * Ennen kuin kumpaakaan muutetaan, luetaan Shared-kansion mainosstrategia-20261220/LAHTEET.md, kohta 1.5.
 *
 * Väitteet POPin sivulta "Kotivakuutus vuokra-asuntoon" ja ohjelmakuvauksesta (luettu 22.12.2026): ostettavissa jopa 30
 * vuorokautta ennen muuttoa, vastuuvakuutus kuuluu aina mukaan, kattaa samassa taloudessa asuvat, kolme turvatasoa,
 * yli 190 000 asiakasta. Ei hintoja, alennuksia eikä vertailua.
 */
export const POP_PAALLA = import.meta.env.VITE_POP_VAKUUTUS === '1';
const KUMPPANILINKKI: boolean = false;
const SIVU = 'https://www.popvakuutus.fi/vakuutukset/kotivakuutus/vuokra-asunto';
const LINKKI = KUMPPANILINKKI
  ? `https://go.laplandvibes.com/go/popvakuutus?${new URLSearchParams({ sid: 'stay_insurance_pop_koti', dest: SIVU })}`
  : SIVU;

const FAKTAT = ['Yli 190 000 asiakasta', 'Osto verkossa', 'Kolme turvatasoa', 'Suomalainen yhtiö'];

export default function PopVakuutusMainos() {
  if (!POP_PAALLA) return null;
  return (
    <aside className="st-pop" aria-label="Mainos, POP Vakuutus">
      <div className="st-pop-yla">
        <img src="/images/partners/popvakuutus.png" alt="POP Vakuutus" width={132} height={44} loading="lazy" decoding="async" />
        <span>Mainos POP Vakuutus</span>
      </div>
      <div className="st-pop-sisus">
        <div>
          <h3><span>Vaatiiko vuokranantaja kotivakuutuksen?</span> <span>Hanki se jo ennen&nbsp;muuttoa.</span></h3>
          <p>
            POP Vakuutuksen kotivakuutuksen voit ostaa jopa 30 vuorokautta ennen muuttoa. Vuokralaisen vakuutukseen kuuluu aina
            vastuuvakuutus, ja se kattaa kaikki samassa taloudessa asuvat.
          </p>
        </div>
        <div>
          <ul>{FAKTAT.map((f) => <li key={f}>{f}</li>)}</ul>
          <a href={LINKKI} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--teko">Katso kotivakuutus<Nuoli suunta="ulos" /></a>
        </div>
      </div>
      <p className="st-pop-huom">
        Ostamiseen tarvitset suomalaisen henkilötunnuksen ja pankkitunnukset. Vakuutuksen myöntää Suomen Vahinkovakuutus Oy. Emme neuvo
        valinnassa.{KUMPPANILINKKI && ' Saamme palkkion, jos ostat linkin kautta.'}
      </p>
    </aside>
  );
}
