/**
 * Ruotsi (sv) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'Bo i finska Lappland. Bostad, säsongsarbete och vardag',
  metaDescription:
    'Att bo i finska Lappland. Hyresbostäder från Rovaniemi till Ivalo, boende för säsongsarbetare, flytten, levnadskostnaderna och livet under fyra årstider.',
  schemaName: 'StayInLapland, att bo i finska Lappland',
  hero: {
    h1a: 'Bo i finska Lappland.',
    h1b: 'Från polarnatt till midnattssol.',
    lead: 'Var du hittar en hyresbostad, vad vardagen kostar och hur man lever här året runt. En etta i Rovaniemi kostar cirka 560 euro i månaden.',
    ctaPrimary: 'Hyresbostäder',
    ctaSecondary: 'Säsongsarbetare',
  },
  towns: {
    kicker: 'Hyresbostäder stad för stad',
    h2: 'Vart flyttar du?',
    lead: 'I finska Lappland bor 176\u00a0215 personer, mer än en tredjedel av dem i Rovaniemi. Varje sida tar upp ortens hyresnivå, hyresvärdarna och var du ansöker.',
    items: [
      {
        slug: 'rovaniemi',
        name: 'Rovaniemi',
        stats: [
          { value: '66\u00a0191', label: 'invånare' },
          { value: '≈\u00a0560\u00a0€', label: 'månadshyra för etta' },
        ],
        body: 'Lapplands största hyresmarknad. Det är ont om ettor i augusti och september, när studenterna flyttar in till stan.',
        cta: 'Hyra bostad i Rovaniemi',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: 'Rovaniemi sett från Ounasvaara i juni, med Kemi älv, broarna vid Suutarinkorva och bostadsområden',
      },
      {
        slug: 'kemi-tornio',
        name: 'Kemi och Torneå',
        stats: [
          { value: '19\u00a0339', label: 'invånare i Kemi' },
          { value: '20\u00a0823', label: 'invånare i Torneå' },
        ],
        body: 'Börja med städernas egna hyresbolag. I Kemi är det Itätuuli som sköter stadens hyresbostäder.',
        cta: 'Hyra bostad i Kemi och Torneå',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: 'Kemi kyrka en snöig vinterkväll',
      },
      {
        slug: 'kittila-levi',
        name: 'Kittilä och Levi',
        stats: [
          { value: '6\u00a0973', label: 'invånare' },
          { value: '+2,0\u00a0%', label: 'folkökning 2025' },
        ],
        body: 'Lapplands näst snabbast växande kommun. På vintern konkurrerar tusentals säsongsarbetare om samma bostäder.',
        cta: 'Hyra bostad i Kittilä och Levi',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'Nya hus under uppförande i Levi med Levifjället i bakgrunden',
      },
      {
        slug: 'ivalo-inari',
        name: 'Ivalo, Enare och Saariselkä',
        stats: [
          { value: '7\u00a0244', label: 'invånare' },
          { value: 'över 500', label: 'kommunala bostäder' },
        ],
        body: 'Kommunens eget bolag Inarin Vuokra-asunnot Oy hyr ut bostäder i Ivalo, Enare och Saariselkä. Ansök direkt hos bolaget.',
        cta: 'Hyra bostad i Ivalo och Enare',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: 'Hus vid den delvis frusna älven Juutuanjoki i byn Enare i mars',
      },
    ],
    more: 'Alla 21 kommuner i Lappland',
  },
  paths: {
    kicker: 'För din situation',
    h2: 'Var börjar du?',
    lead: 'Kommer du för att jobba en säsong, flyttar du för gott eller behöver du tak över huvudet i några veckor?',
    cards: [
      { key: 'seasonal', title: 'Boende för säsongsarbetare', body: 'Personalbostad, semesterlägenhet på säsongshyra eller kommunal hyresbostad. Vad du ska fråga innan du skriver på.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: 'Ylläs och snöiga skogar från luften i en vintersolnedgång' },
      { key: 'moving', title: 'Flytta till Lappland', body: 'Flyttanmälan, vinterdäck, barnomsorg, elavtal och polarnatt. Checklistan för den första månaden.', image: '/images/housing-moving-card-talvitie.webp', alt: 'Snöig landsväg genom granskog, med snöstörar längs vägkanten' },
      { key: 'cost', title: 'Levnadskostnader', body: 'Hyra, el, drivmedel och bostadsbidrag i siffror. Vad som är billigare här och vad som inte är det.', image: '/images/housing-cost-card-polttopuut.webp', alt: 'Vedstapel och bänk vid väggen till ett timmerhus en snöig dag' },
      { key: 'longStays', title: 'Långa vistelser', body: 'Från en månad till en hel vinter. Möblerad hyresbostad, stuga per vecka eller personalbostad, och vad hyreslagen omfattar.', image: '/images/housing-longstay-card-mokki.webp', alt: 'Röd stuga bland frostiga björkar' },
    ],
  },
  work: {
    kicker: 'Systersajten LaplandWork.com',
    h2a: 'Jobbet först,',
    h2b: 'sedan bostaden.',
    body: 'LaplandWork.com listar de lediga jobben i Lappland, på skidorter, hotell och aktivitetsföretag och inom hälso- och sjukvården. I säsongsjobb ingår ofta boende, så titta på de lediga tjänsterna innan du börjar leta bostad.',
    stripText: 'På LaplandWork.com hittar du lediga jobb på Lapplands skidorter och hotell och inom hälso- och sjukvården.',
    cta: 'Se lediga jobb',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: 'Skiduthyrningen och skidskolan i Ylläs skidort på sommaren, snökanoner förvarade under skärmtaket',
    caption: 'Ylläs i juli 2026. Snökanonerna väntar på säsongen.',
  },
  life: {
    kicker: 'Vardagen i Lappland',
    h2: 'Fyra årstider, fyra olika Lappland.',
    lead: 'Här är årstiden mer än väder. Den avgör hur man tar sig fram på kvällarna, vad man gör på helgen och när man söker bostad.',
    cards: [
      { season: 'November till januari', title: 'Polarnatt', body: 'Längst i norr går solen inte upp alls. I Nuorgam varar polarnatten från 25 november till 17 januari. Skidåkningen tar ändå inte slut. På Ounasvaara i Rovaniemi är omkring 50 kilometer skidspår upplysta, och klara kvällar syns norrskenet från den egna gården.', image: '/images/housing-arki-revontulet.webp', alt: 'Norrsken över en snöig skogsväg en vinternatt', href: '/moving-to-lapland#light', linkLabel: 'Ljus och mörker' },
      { season: 'Mars och april', title: 'Vårvinter', body: 'Ljuset kommer snabbt tillbaka, men sjöarna är fortfarande frusna. Då pimplar man på isen, åker skidor på skaren och kör snöskoter längs märkta leder. Dubbdäck får användas även efter mars om väglaget kräver det.', image: '/images/housing-arki-pilkki.webp', alt: 'Två personer pimplar på isen i solnedgången', href: '/moving-to-lapland#car', linkLabel: 'Bil och avstånd' },
      { season: 'Juni och juli', title: 'Midnattssol', body: 'I Nuorgam går solen inte ned från 16 maj till 29 juli, och vid polcirkeln i Rovaniemi håller den sig ovanför horisonten kring midsommar. Kvällarna tillbringar man ute, på sjön och i stugan. Mörkläggningsgardiner är sommarens viktigaste inköp.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: 'Sjön Ounasjärvi och fjället Ounastunturi i midnattssol i Hetta i juni, med en roddbåt i förgrunden', href: '/seasonal-worker-housing#summer', linkLabel: 'Sommar och jobb' },
      { season: 'September och oktober', title: 'Höstfärger', body: 'Fjällbjörkarna och risväxterna skiftar färg, och de allt mörkare kvällarna för norrskenet tillbaka. Hösten är också flyttid. I augusti och september kommer nya studenter till Rovaniemi, och då är konkurrensen om ettorna som hårdast.', image: '/images/housing-arki-ruska.webp', alt: 'En älvstrand i höstfärger och en liten bod', href: '/rentals', linkLabel: 'Hyresbostäder' },
    ],
    more: { label: 'När till Lappland? Månad för månad', href: '/when-to-go' },
  },
  faq: {
    kicker: 'Vanligaste frågorna',
    h2: 'Innan du flyttar.',
    items: [
      { q: 'Kan man bo i Lappland året runt utan bil?', a: 'I Rovaniemi går det bra. Centrum, universitetet och butikerna ligger inom gång- eller bussavstånd. I fjällbyarna och de mindre kommunerna är bilen i praktiken nödvändig, eftersom avstånden är tiotals kilometer och bussturerna få.' },
      { q: 'Vad kostar en hyresbostad i Rovaniemi?', a: 'Enligt Statistikcentralen var genomsnittshyran för en fritt finansierad etta i Rovaniemi 18,63\u00a0€/m² från juli till september 2026 och för en tvåa 14,40\u00a0€/m². Multiplicera siffran med golvytan. En etta på 30\u00a0m² kostar cirka 560\u00a0€ i månaden och en tvåa på 50\u00a0m² cirka 720\u00a0€ i månaden.' },
      { q: 'Ordnar arbetsgivaren bostad åt säsongsarbetare?', a: 'Ofta, men inte alltid och inte gratis. På skidorterna hyr arbetsgivare radhus och semesterlägenheter åt personalen, och hyran dras oftast från lönen. Fråga om boendet skriftligt redan när du får jobberbjudandet.' },
      { q: 'Hur mörk är polarnatten?', a: 'Enligt Meteorologiska institutet varar polarnatten i nästan två månader i Nuorgam (25 november till 17 januari) och bara fyra dagar strax före jul i Sodankylä. Rovaniemi har ingen egentlig polarnatt, eftersom dess gräns går något norr om polcirkeln. På vintern står solen lågt, men mitt på dagen är det ljust, och snön mångdubblar det lilla ljus som finns.' },
      { q: 'Var får jag hjälp med att flytta från utlandet?', a: 'Vår systersajt laplandwork.com går igenom uppehållstillstånd, personbeteckning, skattekort och bankkonto. Det praktiska kring bostaden och vardagen hittar du på sidan ”Flytta till Lappland”.' },
    ],
  },
  holiday: {
    h2: 'Semester i Lappland?',
    lead: 'Om du bara kommer på besök kan du välja en glasigloo, en timmerstuga eller ett hotell.',
    cta: { label: 'Se boenden', href: 'https://laplandstays.com/sv/' },
    cards: [
      { title: 'Glasigloor', link: 'Se igloor', href: 'https://laplandstays.com/sv/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'Upplysta glasigloor i en snöig skog i Kakslauttanen' },
      { title: 'Timmerstugor', link: 'Se stugor', href: 'https://laplandstays.com/sv/cabins/', image: '/images/loma-hirsimokki.webp', alt: 'Timmerhus och bod i snön en vinterkväll i Muonio, lamporna lyser' },
      { title: 'Hotell', link: 'Se hotell', href: 'https://laplandstays.com/sv/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: 'Hotellrum som egna hus i en snöig skog, fotograferade från luften' },
    ],
  },
  authorNote:
    'Hyrorna är Statistikcentralens genomsnittshyror per m² för fritt finansierade bostäder från juli till september 2026, avrundade. Invånarantalen gäller den 31 december 2025. Varje siffra kontrollerades i november 2026 mot den källa som listas nedan, och vi uppdaterar hyrorna när nästa kvartal publiceras.',
  sources: pickSources('sv', SOURCES, common.sourceLabels),
};

export default copy;
