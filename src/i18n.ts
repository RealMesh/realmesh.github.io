// All page text, in Serbian (Cyrillic) and English.
// Facts follow the firmware README (1.0.0, radio protocol 4), DESIGN.md and the app README.

export type Lang = 'sr' | 'en';

export const links = {
  org: 'https://github.com/RealMesh',
  firmware: 'https://github.com/RealMesh/RealMesh-Firmware',
  app: 'https://github.com/RealMesh/RealMesh-Mobile',
  flasher: 'https://realmesh.github.io/RealMesh-Firmware/',
  design: 'https://github.com/RealMesh/RealMesh-Firmware/blob/main/DESIGN.md',
  protocol: 'https://github.com/RealMesh/RealMesh-Firmware/blob/main/PROTOCOL.md',
  api: 'https://github.com/RealMesh/RealMesh-Firmware/blob/main/API.md',
  roadmap: 'https://github.com/RealMesh/RealMesh-Firmware/blob/main/ROADMAP.md',
  hwtest: 'https://github.com/RealMesh/RealMesh-Firmware/blob/main/HARDWARE_TEST.md',
  issues: 'https://github.com/RealMesh/RealMesh-Firmware/issues',
};

type Feature = { icon: string; title: string; text: string };
type Step = { title: string; text: string };

export interface Copy {
  htmlLang: string;
  title: string;
  description: string;
  nav: { how: string; features: string; device: string; start: string; status: string; other: string; otherHref: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    ctaFlash: string;
    ctaGithub: string;
    note: string;
  };
  why: { title: string; items: Step[] };
  how: {
    title: string;
    lead: string;
    client: Step;
    backbone: Step;
    points: string[];
    diagram: { client: string; backbone: string; local: string; trunk: string; caption: string };
  };
  features: { title: string; lead: string; items: Feature[] };
  device: {
    title: string;
    lead: string;
    specs: [string, string][];
    screensTitle: string;
    screens: string[];
  };
  app: { title: string; text: string; points: string[]; cta: string };
  start: { title: string; steps: Step[]; browserNote: string };
  status: { title: string; text: string; items: string[]; cta: string };
  docs: { title: string; items: { label: string; href: string; text: string }[] };
  footer: { license: string; made: string };
}

const sr: Copy = {
  htmlLang: 'sr-Cyrl',
  title: 'RealMesh: поруке преко LoRa радија, без интернета',
  description:
    'RealMesh је отворени mesh систем за текстуалне поруке преко LoRa радија на 868 MHz. Ради без интернета и мобилне мреже, на Heltec Wireless Paper уређају.',
  nav: {
    how: 'Како ради',
    features: 'Могућности',
    device: 'Уређај',
    start: 'Почетак',
    status: 'Статус',
    other: 'English',
    otherHref: '/en/',
  },
  hero: {
    eyebrow: 'Отворени код · LoRa 868 MHz · фирмвер 1.0.0',
    title: 'Поруке и кад нема ни интернета ни сигнала.',
    lead:
      'RealMesh повезује мале LoRa уређаје у mesh мрежу. Свака порука иде од уређаја до уређаја док не стигне, без торња, без сервера и без претплате. Телефон се повезује преко Bluetooth-а, а уређај ради и сам.',
    ctaFlash: 'Инсталирај фирмвер',
    ctaGithub: 'Код на GitHub-у',
    note: 'Фирмвер и апликација су завршени, али још нису испробани на правим уређајима. Тестирање тек следи.',
  },
  why: {
    title: 'Зашто још један mesh',
    items: [
      {
        title: 'Мање буке у етеру',
        text: 'Нема периодичних „ту сам“ порука. Чвор се јави једном кад се упали, па тек сваких 6 сати или кад промени име или улогу.',
      },
      {
        title: 'Рута на захтев',
        text: 'Кад рута није позната, чвор пита једном. Одговара циљ или магистрални чвор који га је скоро чуо, а сви на путу науче руту.',
      },
      {
        title: 'Поштује правила',
        text: 'Пре сваког слања израчуна се колико ће пакет трајати у етеру. Уређај користи највише 9% сваког сата, испод законских 10%.',
      },
    ],
  },
  how: {
    title: 'Како ради',
    lead:
      'Свака адреса има облик чвор@подмрежа, на пример ana@beograd. Јавни канал „свет“ чују сви, а личне поруке иду само ономе коме су намењене.',
    client: {
      title: 'Клијентски чворови',
      text: 'Носиш их са собом. Штеде батерију и не памте руте ван свог краја. Кад чују магистрални чвор, препуштају му посао преношења.',
    },
    backbone: {
      title: 'Магистрални чворови',
      text: 'Стоје на крову или прозору, на струји. Памте руте између подмрежа, преносе поруке за друге и чувају поруке за чворове који су тренутно ван домета.',
    },
    points: [
      'Личне поруке се потврђују и шаљу поново ако потврда не стигне. Апликација показује да ли је порука стигла.',
      'Ако следећи чвор на рути не пренесе пакет, шаље се одмах поново, па један изгубљени корак не руши целу поруку.',
      'Јавне поруке се шире са ограничењем броја скокова. Чвор одустаје од преношења ако је сусед то већ урадио.',
      'Приоритети: SOS пре личних порука, личне пре јавних. Пре слања уређај ослушкује да ли је канал слободан.',
    ],
    diagram: {
      client: 'клијент',
      backbone: 'магистрала',
      local: 'локални mesh',
      trunk: 'магистрални пут',
      caption: 'marko@zemun шаље поруку за petar@novisad: први корак иде локалним mesh-ом до магистралног чвора, даље магистралом, а последњи корак опет локално.',
    },
  },
  features: {
    title: 'Шта све уме',
    lead: 'Све је у фирмверу 1.0.0 и апликацији 1.0.0.',
    items: [
      { icon: 'lock', title: 'Шифроване личне поруке', text: 'X25519 и AES-128-CCM од краја до краја. Кључ се памти при првом контакту, а безбедносни код од 12 знакова потврђује саговорника.' },
      { icon: 'check', title: 'Потврда испоруке', text: 'Свака лична порука има статус: у реду, пренета, испоручена или неуспела. Неуспелу можеш послати поново.' },
      { icon: 'sos', title: 'SOS са положајем', text: 'Држи дугме 3 секунде и сви чују позив у помоћ, са положајем ако је познат. Хитне поруке иду пре свих осталих.' },
      { icon: 'screen', title: 'Ради и без телефона', text: 'Пет екрана на e-ink дисплеју и брзе поруке које бираш и шаљеш самим дугметом.' },
      { icon: 'inbox', title: 'Поруке које чекају', text: 'Магистрални чвор чува личне поруке за чвор ван домета и предаје их кад се врати, и после рестарта.' },
      { icon: 'board', title: 'Огласна табла', text: 'Сваки чвор може да држи таблу за свој крај: 40 објава, чувају се на флешу, команде на српском и енглеском.' },
      { icon: 'archive', title: 'Архива јавног канала', text: 'Чвор по жељи памти јавне поруке и одговара на претрагу по речима или пошиљаоцу.' },
      { icon: 'map', title: 'Мапа и тачке', text: 'Чворови могу да деле положај, батерију и температуру. Именоване тачке на мапи и списак суседа које сваки чвор чује.' },
      { icon: 'key', title: 'Приватни канали', text: 'Канал са сопственим кључем читају само чворови који га имају. Дели се QR кодом из апликације.' },
      { icon: 'home', title: 'Home Assistant', text: 'Чвор на Wi-Fi-ју може да преноси поруке и стање преко MQTT-а у Home Assistant.' },
      { icon: 'tool', title: 'Даљинска администрација', text: 'Магистралне чворове на крову подешаваш шифрованим командама из апликације. Ту су и филтери саобраћаја и блокирање.' },
      { icon: 'update', title: 'Ажурирање преко Bluetooth-а', text: 'Нова верзија фирмвера стиже из апликације, без кабла. Прва инсталација иде преко USB-а из прегледача.' },
    ],
  },
  device: {
    title: 'Уређај',
    lead: 'RealMesh тренутно ради на Heltec Wireless Paper плочици. Довољна је плочица, антена и батерија.',
    specs: [
      ['Процесор', 'ESP32-S3'],
      ['Радио', 'SX1262 LoRa'],
      ['Екран', 'e-ink 2,13", 250×122'],
      ['Фреквенција', '869,525 MHz (EU)'],
      ['Подешавање', 'SF12, 125 kHz, 20 dBm'],
      ['Порука', 'до 400 бајтова'],
      ['Региони', 'EU 868, US 915, ANZ 915, IN 865'],
      ['Повезивање', 'Bluetooth LE, USB, Wi-Fi'],
    ],
    screensTitle: 'Дугме USR',
    screens: [
      'Кратак притисак: следећи екран',
      'Дуг притисак: радња на екрану, на пример одговор на последњу поруку',
      'Држање 3 секунде: SOS свима',
    ],
  },
  app: {
    title: 'Апликација',
    text: 'Flutter апликација за Android и iOS, на српском и енглеском. Повезује се са чвором преко Bluetooth-а.',
    points: [
      'Јавни канал и разговори са статусом сваке поруке',
      'Мапа чворова, путања до чвора и тест домета',
      'Подешавања чвора, приоритети, табла и архива',
      'Ажурирање фирмвера преко Bluetooth-а',
    ],
    cta: 'Апликација на GitHub-у',
  },
  start: {
    title: 'Како да почнеш',
    steps: [
      { title: 'Набави уређај', text: 'Heltec Wireless Paper са антеном за 868 MHz. За мрежу требају бар два.' },
      { title: 'Инсталирај фирмвер', text: 'Повежи уређај USB каблом и отвори страницу за инсталацију. Ту одмах бираш име, подмрежу и улогу.' },
      { title: 'Повежи телефон', text: 'Отвори апликацију, пронађи RealMesh-XXXX и упиши PIN са екрана уређаја.' },
      { title: 'Пиши', text: 'Пошаљи поруку у „свет“ или некоме на адресу чвор@подмрежа.' },
    ],
    browserNote: 'Инсталација из прегледача ради у Chrome-у и Edge-у на рачунару.',
  },
  status: {
    title: 'Где је пројекат сада',
    text: 'Списак функција је завршен и радио протокол 4 је замрзнут и описан бајт по бајт. Све пролази аутоматске тестове и симулатор мреже, али ништа још није испробано на правим уређајима.',
    items: [
      'Фирмвер 1.0.0, радио протокол 4',
      'Апликација 1.0.0',
      'Следеће: тест два уређаја преко USB-а, па на терену',
    ],
    cta: 'Пријави проблем или идеју',
  },
  docs: {
    title: 'Документација',
    items: [
      { label: 'DESIGN.md', href: links.design, text: 'Идеја и архитектура (на српском)' },
      { label: 'PROTOCOL.md', href: links.protocol, text: 'Радио протокол бајт по бајт, са тест векторима' },
      { label: 'API.md', href: links.api, text: 'Bluetooth команде, конзола, OTA, MQTT' },
      { label: 'HARDWARE_TEST.md', href: links.hwtest, text: 'Тест два чвора преко USB-а' },
      { label: 'ROADMAP.md', href: links.roadmap, text: 'Шта је урађено и шта следи' },
    ],
  },
  footer: {
    license: 'Отворени код на GitHub-у.',
    made: 'RealMesh, Србија',
  },
};

const en: Copy = {
  htmlLang: 'en',
  title: 'RealMesh: messages over LoRa radio, no internet needed',
  description:
    'RealMesh is an open source mesh system for text messages over LoRa radio at 868 MHz. It works without internet or a mobile network, on the Heltec Wireless Paper.',
  nav: {
    how: 'How it works',
    features: 'Features',
    device: 'Device',
    start: 'Get started',
    status: 'Status',
    other: 'Српски',
    otherHref: '/',
  },
  hero: {
    eyebrow: 'Open source · LoRa 868 MHz · firmware 1.0.0',
    title: 'Messages when there is no internet and no signal.',
    lead:
      'RealMesh links small LoRa devices into a mesh. Each message hops from device to device until it arrives, with no tower, no server and no subscription. Your phone connects over Bluetooth, and the device also works on its own.',
    ctaFlash: 'Install the firmware',
    ctaGithub: 'Code on GitHub',
    note: 'The firmware and the app are feature complete but have not been tried on real devices yet. Hardware testing comes next.',
  },
  why: {
    title: 'Why another mesh',
    items: [
      {
        title: 'Less noise on air',
        text: 'No periodic heartbeats. A node announces itself once after it starts, then only every 6 hours or when its name or role changes.',
      },
      {
        title: 'Routes on demand',
        text: 'With no known route, a node asks once. The target, or a backbone node that heard it recently, answers, and every node on the way learns the route.',
      },
      {
        title: 'Plays by the rules',
        text: 'Each packet’s airtime is calculated before sending. A node uses at most 9% of any hour, under the legal 10% limit.',
      },
    ],
  },
  how: {
    title: 'How it works',
    lead:
      'Every address looks like node@subdomain, for example ana@beograd. Everyone hears the public channel "svet" (world), while direct messages go only to the person they are for.',
    client: {
      title: 'Client nodes',
      text: 'You carry them. They save battery and keep no routes beyond their area. When they hear a backbone node, they leave the relaying to it.',
    },
    backbone: {
      title: 'Backbone nodes',
      text: 'They sit on a roof or a window, on mains power. They keep routes between subdomains, relay for others and hold messages for nodes that are out of range.',
    },
    points: [
      'Direct messages are acknowledged and sent again if no acknowledgement comes. The app shows whether each one arrived.',
      'If the next node on a route isn’t heard passing a packet on, it is sent again at once, so one lost hop doesn’t sink the whole message.',
      'Public messages spread with a hop limit. A node cancels its relay when a neighbour already passed the message on.',
      'Priorities: SOS before direct messages, direct before public. A node listens for a free channel before it sends.',
    ],
    diagram: {
      client: 'client',
      backbone: 'backbone',
      local: 'local mesh',
      trunk: 'backbone route',
      caption: 'marko@zemun writes to petar@novisad: the first hop goes over the local mesh to a backbone node, then along the backbone, and the last hop is local again.',
    },
  },
  features: {
    title: 'What it can do',
    lead: 'All of this is in firmware 1.0.0 and app 1.0.0.',
    items: [
      { icon: 'lock', title: 'Encrypted direct messages', text: 'X25519 and AES-128-CCM end to end. Keys are pinned on first contact, and a 12-character security code confirms who you’re talking to.' },
      { icon: 'check', title: 'Delivery status', text: 'Every direct message shows queued, relayed, delivered or failed. You can send a failed one again.' },
      { icon: 'sos', title: 'SOS with position', text: 'Hold the button for 3 seconds and everyone hears the call for help, with your position if it’s known. Emergencies go before everything else.' },
      { icon: 'screen', title: 'Works without a phone', text: 'Five e-ink screens and quick messages you pick and send with the button alone.' },
      { icon: 'inbox', title: 'Messages that wait', text: 'A backbone node holds direct messages for a node out of range and hands them over when it’s back, even after a restart.' },
      { icon: 'board', title: 'Bulletin board', text: 'Any node can host a board for its area: 40 posts kept on flash, commands in Serbian and English.' },
      { icon: 'archive', title: 'Public channel archive', text: 'A node can keep the public messages it hears and answer searches by words or sender.' },
      { icon: 'map', title: 'Map and waypoints', text: 'Nodes can share position, battery and temperature. Named places on the map, and the list of neighbours each node hears.' },
      { icon: 'key', title: 'Private channels', text: 'A channel with its own key is read only by the nodes that have it. Share it with a QR code from the app.' },
      { icon: 'home', title: 'Home Assistant', text: 'A node on Wi-Fi can pass messages and its state to Home Assistant over MQTT.' },
      { icon: 'tool', title: 'Remote admin', text: 'Set up backbone nodes on a roof with encrypted commands from the app, with traffic filters and blocking.' },
      { icon: 'update', title: 'Updates over Bluetooth', text: 'New firmware comes from the app, no cable needed. The first install goes over USB from the browser.' },
    ],
  },
  device: {
    title: 'The device',
    lead: 'RealMesh runs on the Heltec Wireless Paper board today. All you need is the board, an antenna and a battery.',
    specs: [
      ['Processor', 'ESP32-S3'],
      ['Radio', 'SX1262 LoRa'],
      ['Screen', 'e-ink 2.13", 250×122'],
      ['Frequency', '869.525 MHz (EU)'],
      ['Settings', 'SF12, 125 kHz, 20 dBm'],
      ['Message', 'up to 400 bytes'],
      ['Regions', 'EU 868, US 915, ANZ 915, IN 865'],
      ['Links', 'Bluetooth LE, USB, Wi-Fi'],
    ],
    screensTitle: 'The USR button',
    screens: [
      'Short press: next screen',
      'Long press: act on the screen, like replying to the last message',
      'Hold for 3 seconds: SOS to everyone',
    ],
  },
  app: {
    title: 'The app',
    text: 'A Flutter app for Android and iOS, in Serbian and English. It connects to a node over Bluetooth.',
    points: [
      'Public channel and conversations with the status of every message',
      'Map of nodes, path to a node and range test',
      'Node settings, priorities, bulletin board and archive',
      'Firmware updates over Bluetooth',
    ],
    cta: 'App on GitHub',
  },
  start: {
    title: 'Get started',
    steps: [
      { title: 'Get a device', text: 'A Heltec Wireless Paper with an 868 MHz antenna. A network needs at least two.' },
      { title: 'Install the firmware', text: 'Plug the device in over USB and open the install page. You pick the name, subdomain and role right there.' },
      { title: 'Connect your phone', text: 'Open the app, find RealMesh-XXXX and enter the PIN shown on the device screen.' },
      { title: 'Start writing', text: 'Send a message to "svet", or to someone at node@subdomain.' },
    ],
    browserNote: 'Installing from the browser works in Chrome and Edge on a computer.',
  },
  status: {
    title: 'Where the project is now',
    text: 'The feature list is done, and radio protocol 4 is frozen and documented byte by byte. Everything passes automated tests and a network simulator, but nothing has been tried on real devices yet.',
    items: [
      'Firmware 1.0.0, radio protocol 4',
      'App 1.0.0',
      'Next: a two-device test over USB, then in the field',
    ],
    cta: 'Report a problem or an idea',
  },
  docs: {
    title: 'Documentation',
    items: [
      { label: 'DESIGN.md', href: links.design, text: 'The idea and architecture (in Serbian)' },
      { label: 'PROTOCOL.md', href: links.protocol, text: 'The radio protocol byte by byte, with test vectors' },
      { label: 'API.md', href: links.api, text: 'Bluetooth commands, console, OTA, MQTT' },
      { label: 'HARDWARE_TEST.md', href: links.hwtest, text: 'Testing two nodes over USB (in Serbian)' },
      { label: 'ROADMAP.md', href: links.roadmap, text: 'What is done and what comes next' },
    ],
  },
  footer: {
    license: 'Open source on GitHub.',
    made: 'RealMesh, Serbia',
  },
};

export const copy: Record<Lang, Copy> = { sr, en };
