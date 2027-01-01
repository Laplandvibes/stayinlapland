import { Car } from 'lucide-react'
import type { AdSpec, AdLang, AdBand } from '../AdUnit'

// DiscoverCars' own language prefixes (measured 29.11.2026: HTTP 200 and the matching <html lang> on
// /<prefix>/finland/rovaniemi/rvn). Swedish is /se/, Brazilian Portuguese /br/, English has none.
// Same table as the app's src/data/carRentalCompare.ts.
const DC_PREFIX: Partial<Record<AdLang, string>> = {
  fi: 'fi', sv: 'se', de: 'de', fr: 'fr', es: 'es', it: 'it', nl: 'nl', ja: 'ja', ko: 'ko', 'zh-CN': 'zh', 'pt-BR': 'br',
}

// Car rental (DiscoverCars via the go.laplandvibes.com/go/discovercars redirect
// Worker, which sends the click through Travelpayouts' own DiscoverCars short
// link so the booking is attributed to us). Vesa 29.11.2026: every car rental
// button on the sites and in the app goes to DiscoverCars (365-day cookie, pays
// on the insurance upsell and on app bookings); EconomyBookings stays only on
// social posts, which DiscoverCars does not allow. Replaces the Kiwitaxi
// airport-transfer ad, removed across the ecosystem 2026-07-09 because it
// doesn't serve Lapland airports.
// Logo: ohjelman ehdot (Travelpayouts, luettu 3.12.2026) kieltävät logon VAIN maksetuissa hakusanamainoksissa
// ("You can't include the brand's name or logo in your paid search ads"); sivuston sisältö on sallittu kanava.
// Logo = Travelpayoutsin jakama virallinen tiedosto _affiliate/logos/tp-discovercars.svg (valkoinen teksti,
// keltainen merkki), sivustolla /images/partners/discovercars.svg.
/** DiscoverCarsin kaista: sama kaikissa verkoston automainoksissa (AdUnit + sivustojen omat). */
export const DISCOVERCARS_BAND: AdBand = {
  bg: '#075985',
  logo: '/images/partners/discovercars.svg',
  logoWidth: 160,
  logoHeight: 36,
  headline: '#FCD34D',
}

const cars: AdSpec = {
  key: 'cars',
  brand: 'DiscoverCars',
  // pickup_location=RVN: without an IATA code the Worker would open the
  // DiscoverCars front page (lv_permanent_rules §5, Vesa 2026-08-09: an ad CTA
  // never lands on a partner's generic front page). RVN = the Rovaniemi Airport
  // page; a surface that knows its destination builds the link itself
  // (e.g. laplandtransport AirportTransferAd with the airport's own IATA).
  // DiscoverCars takes no dates in the address: the reader picks them there.
  // The Worker lets `dest` win and keeps the tracking, so the Rovaniemi Airport page opens in the
  // reader's language; pickup_location stays for the click log and as the fallback.
  linkFor: (sid, lang) => {
    const base = `https://go.laplandvibes.com/go/discovercars?sid=${encodeURIComponent(sid)}&pickup_location=RVN`
    const prefix = lang ? DC_PREFIX[lang] : undefined
    return prefix
      ? `${base}&dest=${encodeURIComponent(`https://www.discovercars.com/${prefix}/finland/rovaniemi/rvn`)}`
      : base
  },
  // DiscoverCarsin oma ilme, mitattu discovercars.com/fi/finland/rovaniemi/rvn 10.12.2026: herokaista #075985,
  // otsikko ja hakupaneeli keltainen #FCD34D (5,4:1 kaistaa vasten), napit #007AC2 (valkoinen teksti 4,6:1), logon
  // merkki #FAD130. Vesa 8.12. ja 10.12.2026: mainos ei näyttänyt DiscoverCarsilta (oli turkoosi #0F766E, sitten pelkkä
  // sininen nappi ilman logoa ja keltaista). Kaista (BrandBand) piirtyy samana AdUnitissa ja sivustojen omissa
  // automainoksissa: ne lukevat värit ja logon tästä (DISCOVERCARS_BAND, accent).
  accent: '#007AC2',
  accentDark: '#075985',
  band: DISCOVERCARS_BAND,
  icon: Car,
  copy: {
    fi: {
      eyebrow: 'Oma tahti Lapissa',
      headline: 'Vuokra-auto Lapin kentältä, tuntureille ja revontulille silloin kun itse haluat',
      sub: 'Lapissa välimatkat ovat pitkät ja julkinen liikenne harvassa. Omalla autolla ehdit hotellilta hiihtokeskukseen, husky-tilalle ja parhaille revontulipaikoille ilman aikatauluja. Noudat auton suoraan lentokentältä. Tarkista varauksesta, että autossa on talvirenkaat.',
      trust: ['Nouto lentokentältä', 'Kysy talvirenkaista', 'Vertaa vuokraamoja'],
      cta: 'Katso vuokra-autot',
      poweredBy: 'Autovuokraus DiscoverCarsin kautta',
    },
    en: {
      eyebrow: 'Your own pace in Lapland',
      headline: 'A rental car from the airport, reach the fells and the aurora on your own schedule',
      sub: 'Distances in Lapland are long and public transport is sparse. With your own car you get from the hotel to the ski resort, the husky farm and the best aurora spots without waiting for a bus. Pick up right at the airport. Check your booking to make sure the car has winter tyres.',
      trust: ['Pick up at the airport', 'Ask about winter tyres', 'Compare rental companies'],
      cta: 'See rental cars',
      poweredBy: 'Car rental via DiscoverCars',
    },
    de: {
      eyebrow: 'Ihr eigenes Tempo in Lappland',
      headline: 'Ein Mietwagen ab dem Flughafen, zu den Fjälls und Nordlichtern, wann Sie wollen',
      sub: 'In Lappland sind die Entfernungen groß und öffentliche Verkehrsmittel selten. Mit dem eigenen Auto kommen Sie ohne Fahrplan vom Hotel zum Skigebiet, zur Huskyfarm und zu den besten Nordlicht-Plätzen. Abholung direkt am Flughafen. Prüfen Sie in der Buchung, ob das Auto Winterreifen hat.',
      trust: ['Abholung am Flughafen', 'Nach Winterreifen fragen', 'Autovermietungen vergleichen'],
      cta: 'Mietwagen ansehen',
      poweredBy: 'Autovermietung über DiscoverCars',
    },
    ja: {
      eyebrow: 'ラップランドを自分のペースで',
      headline: '空港からレンタカーで、山々やオーロラへ好きな時間に',
      sub: 'ラップランドは距離が長く、公共交通は限られています。自分の車があれば、ホテルからスキー場、ハスキー牧場、オーロラの名所まで時刻表を気にせず移動できます。車は空港で直接受け取れます。冬用タイヤが付いているか、予約内容でご確認ください。',
      trust: ['空港で受け取り', '冬用タイヤは要確認', 'レンタカー会社を比較'],
      cta: 'レンタカーを見る',
      poweredBy: 'レンタカーはDiscoverCars経由',
    },
    es: {
      eyebrow: 'A su propio ritmo por Laponia',
      headline: 'Un auto de alquiler desde el aeropuerto, a los montes y las auroras cuando quiera',
      sub: 'En Laponia las distancias son largas y el transporte público escaso. Con su propio coche va del hotel a la estación de esquí, a la granja de huskies y a los mejores puntos para ver auroras sin esperar el autobús. Recogida en el aeropuerto. Compruebe en la reserva que el coche lleva neumáticos de invierno.',
      trust: ['Recogida en el aeropuerto', 'Pregunte por los neumáticos de invierno', 'Compare empresas de alquiler'],
      cta: 'Ver coches de alquiler',
      poweredBy: 'Alquiler de coches vía DiscoverCars',
    },
    'pt-BR': {
      eyebrow: 'Seu próprio ritmo na Lapônia',
      headline: 'Um carro alugado no aeroporto, até as montanhas e a aurora na sua hora',
      sub: 'Na Lapônia as distâncias são longas e o transporte público é escasso. Com o seu carro você vai do hotel à estação de esqui, à fazenda de huskies e aos melhores pontos de aurora sem esperar ônibus. A retirada é no aeroporto. Confira na reserva se o carro tem pneus de inverno.',
      trust: ['Retirada no aeroporto', 'Pergunte sobre pneus de inverno', 'Compare locadoras'],
      cta: 'Ver carros para alugar',
      poweredBy: 'Aluguel de carro via DiscoverCars',
    },
    'zh-CN': {
      eyebrow: '在拉普兰按自己的节奏',
      headline: '机场租车，随时前往雪山和极光',
      sub: '拉普兰地广人稀，公共交通班次很少。自驾就能随时从酒店前往滑雪场、哈士奇农场和最佳极光地点，不必等巴士。机场直接取车。请在预订信息中确认车辆配有冬季轮胎。',
      trust: ['机场取车', '询问冬季轮胎', '比较租车公司'],
      cta: '查看租车',
      poweredBy: '租车服务由 DiscoverCars 提供',
    },
    ko: {
      eyebrow: '라플란드를 내 속도로',
      headline: '공항에서 렌터카로, 원할 때 언제든 산과 오로라로',
      sub: '라플란드는 이동 거리가 길고 대중교통이 드뭅니다. 렌터카가 있으면 버스를 기다리지 않고 호텔에서 스키장, 허스키 농장, 최고의 오로라 명소까지 갈 수 있습니다. 차량은 공항에서 바로 픽업할 수 있습니다. 겨울용 타이어가 장착되어 있는지 예약 내용에서 확인하세요.',
      trust: ['공항에서 픽업', '겨울용 타이어 문의', '렌터카 업체 비교'],
      cta: '렌터카 보기',
      poweredBy: '렌터카는 DiscoverCars 제공',
    },
    fr: {
      eyebrow: 'Votre rythme en Laponie',
      headline: 'Une voiture de location à l’aéroport, vers les fjälls et les aurores quand vous voulez',
      sub: 'En Laponie les distances sont longues et les transports en commun rares. Avec votre propre voiture, vous allez de l’hôtel à la station de ski, à la ferme de huskies et aux meilleurs spots d’aurores sans attendre le bus. Retrait directement à l’aéroport. Vérifiez dans votre réservation que la voiture a des pneus hiver.',
      trust: ['Retrait à l’aéroport', 'Renseignez-vous sur les pneus hiver', 'Comparez les loueurs'],
      cta: 'Voir les voitures',
      poweredBy: 'Location de voiture via DiscoverCars',
    },
    it: {
      eyebrow: 'Il Suo ritmo in Lapponia',
      headline: 'Un’auto a noleggio dall’aeroporto, verso i fjäll e l’aurora quando vuole Lei',
      sub: 'In Lapponia le distanze sono lunghe e i mezzi pubblici scarsi. Con un’auto propria raggiunge dall’hotel la stazione sciistica, la fattoria degli husky e i punti migliori per l’aurora senza aspettare il bus. Ritiro direttamente in aeroporto. Verifichi nella prenotazione che l’auto abbia pneumatici invernali.',
      trust: ['Ritiro in aeroporto', 'Chieda degli pneumatici invernali', 'Confronti gli autonoleggi'],
      cta: 'Vedi le auto a noleggio',
      poweredBy: 'Autonoleggio tramite DiscoverCars',
    },
    nl: {
      eyebrow: 'Uw eigen tempo in Lapland',
      headline: 'Een huurauto vanaf de luchthaven, naar de fjälls en het noorderlicht wanneer u wilt',
      sub: 'In Lapland zijn de afstanden groot en het openbaar vervoer schaars. Met uw eigen auto rijdt u van het hotel naar het skigebied, de huskyfarm en de beste noorderlichtplekken zonder op de bus te wachten. Ophalen direct op de luchthaven. Controleer in uw boeking of de auto winterbanden heeft.',
      trust: ['Ophalen op de luchthaven', 'Vraag naar winterbanden', 'Vergelijk verhuurbedrijven'],
      cta: 'Bekijk huurauto’s',
      poweredBy: 'Autohuur via DiscoverCars',
    },
    sv: {
      eyebrow: 'Ditt eget tempo i Lappland',
      headline: 'Hyrbil direkt från flygplatsen, till fjällen och norrskenet när det passar dig',
      sub: 'Avstånden i Lappland är långa och kollektivtrafiken gles. Med egen bil tar du dig från hotellet till skidorten, huskygården och de bästa norrskensplatserna utan att vänta på någon buss. Hämta bilen direkt på flygplatsen. Kontrollera i bokningen att bilen har vinterdäck.',
      trust: ['Hämtning på flygplatsen', 'Fråga om vinterdäck', 'Jämför biluthyrare'],
      cta: 'Se hyrbilar',
      poweredBy: 'Biluthyrning via DiscoverCars',
    },
  },
}

export default cars
