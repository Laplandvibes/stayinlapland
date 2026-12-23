import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston stayinlapland.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'stayinlapland_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'stayinlapland.com',
  palvelut: {
    googleAnalytics: 'G-4TH2FKDESP',
    getYourGuide: 'VRMKD7N',
  },
};
