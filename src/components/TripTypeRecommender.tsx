import { SiteLink } from '../lib/movedToStays';
import { useLang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { erotinOsat } from '../shared/Erotin';
import { Nuoli } from './osat/osat';
import { sido } from './osat/apu';
import { TRIP_IMAGES } from '../data/tripImages';

export default function TripTypeRecommender() {
  const lang = useLang();
  const t = getCopy(lang).tripRecommender;
  const items = t.items.map((item, i) => ({ ...item, ...TRIP_IMAGES[i] }));

  return (
    <div className="st-ruudukko st-kortit">
      {items.map((tt) => (
        <div key={tt.recommendation}>
          <SiteLink path={tt.to} className="ev-kortti">
            <div className="ev-kortti-kuva"><img src={tt.imageSrc} alt={tt.imageAlt} loading="lazy" decoding="async" /></div>
            <div className="ev-kortti-teksti">
              <h3>{sido(tt.recommendation)}</h3>
              <p className="st-kausi">{erotinOsat(tt.forWho).join(', ')}</p>
              <p>{tt.rationale}</p>
              <span className="ev-linkki">{tt.ctaLabel}<Nuoli /></span>
            </div>
          </SiteLink>
        </div>
      ))}
    </div>
  );
}
