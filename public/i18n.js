// All text on the page, in each language. Fortunes are in the same order as public/charms.js.
export const LANGS = ['bg', 'en', 'es'];

export const words = {
  bg: {
    title: 'Баница с късмети', pageTitle: 'Виртуална баница с късмети онлайн | banitsa.app',
    pageText: 'Завърти виртуалната баница и изтегли късмета си за Нова година. Направи обща баница и прати линка на семейството и приятелите. Безплатно, без регистрация.',
    lead: 'Завърти тавата и вземи парчето, което спре пред теб.',
    pan: 'Баница. Със стрелките наляво и надясно избираш парче, с Enter го вземаш.', language: 'Език', filling: 'Плънка', cheese: 'Сирене', leek: 'Праз', pumpkin: 'Тиква',
    tip: 'Подкрепи сайта', tipShort: 'Подкрепи', enjoyed: 'Хареса ли ти?', tipOut: 'Отвори в Ko-fi', tipWait: 'Зарежда се…', tipText: 'Сайтът е безплатен и без реклами. Ако ти харесва, можеш да помогнеш за разходите.',
    info: 'За сайта', infoTitle: 'Една баница, много домове',
    infoFor: 'banitsa.app е виртуална баница с късмети за семейства и приятели, които не могат да са заедно на масата по празниците. Всеки отваря един и същ линк, където и да се намира, и тегли късмет от общата баница.',
    infoTradition: 'Традицията',
    infoTradition1: 'Баницата с късмети е сред най-обичаните български обичаи за Нова година. В много семейства я правят и на Бъдни вечер или Коледа. Между корите се слагат късмети за всеки на масата.',
    infoTradition2: 'По стар обичай късметите са дрянови клонки, защото дрянът е символ на здраве и сила. Пъпките по клонката показват какво носи годината: здраве, любов, пари, път. Често се слага и монета, а днес много хора пишат пожелания на листчета.',
    infoTradition3: 'Тавата се завърта и всеки взема парчето, което спре пред него. Каквото намери вътре, това го чака през новата година.',
    infoHow: 'Как става', infoHow1: 'Един човек е домакин: избира броя на парчетата и какви късмети да има вътре.', infoHow2: 'Домакинът праща линка на семейството и приятелите. Не е нужна регистрация.', infoHow3: 'Всеки написва името си, завърта тавата и взема парче. Останалите виждат веднага какво му се е паднало.',
    infoTip: 'Най-весело е по време на видеоразговор, когато всички теглят един след друг.',
    infoData: 'Всеки с линка вижда имената и изтеглените късмети. Общата баница се изтрива сама след 60 дни.', infoClose: 'Затвори',
    who: 'Кой тегли?', name: 'Име', spin: 'Завърти', take: 'Вземи парчето', again: 'Нова баница',
    spinning: 'Върти се…', empty: 'Тавата е празна.', yours: 'Това е твоето парче.', hint: 'Във всяко парче има късмет.',
    left: ({ n }) => (n > 1 ? `Остават ${n} парчета.` : 'Остава 1 парче.'),
    taken: 'Някой току-що взе това парче. Завърти пак!', needName: 'Първо напиши кой тегли.',
    sameName: ({ name }) => `${name} вече има парче. Ако е друг човек, добави буква.`,
    offline: 'Няма връзка. Опитай пак.', failed: 'Не се получи. Опитай пак.',
    drawn: 'Изтеглени късмети', guests: 'Кой какво изтегли', for: ({ name }) => `За ${name}`, close: 'Наздраве!',
    invite: 'Покани в тази баница', inviteText: 'Ще теглят от същата тава като теб. Всеки с линка вижда кой какво е изтеглил.',
    ownTitle: 'Искаш баница и за твоите близки?', ownBlurb: 'Направи нова, с твои гости и твои късмети.', ownMake: 'Направи нова баница',
    home: 'Начална страница на banitsa.app', visit: 'Към началната страница', site: 'Сподели сайта с приятел', siteText: 'Баница с късмети онлайн, за семейства и приятели, които не са на една маса.', siteCopied: 'Линкът към сайта е копиран!',
    link: 'Линк за гости', copy: 'Копирай', share: 'Изпрати поканата', shareText: 'Ела да изтеглиш късмет от нашата баница!', copied: 'Копирано!', selected: 'Маркирано, копирай го',
    hostLink: 'Копирай линка за домакина', hostText: 'Пази го за себе си: с него управляваш баницата от друго устройство.',
    del: 'Изтрий баницата', delSure: 'Сигурно ли е? Изтрива се за всички, завинаги.',
    promo: 'Не сте заедно по празниците?', promoText: 'Направи баница за семейството и приятелите. Всеки тегли късмет от своя телефон.',
    make: 'Направи обща баница', makeText: 'Ти си домакинът: избери колко парчета и какви късмети да има вътре, после прати линка.',
    bname: 'Име на баницата', optional: 'по желание', example: 'Нова година у Иванови', pieces: 'Парчета', range: 'от 2 до 30',
    fortunes: 'Късметите',
    fortunesText: 'Остави редовете така за случайни късмети, избери картинка или напиши свой текст. Парчетата се разбъркват, така че и ти няма да знаеш кое къде е.',
    random: 'Случаен', ownText: 'Свой текст', charmN: ({ n }) => `Картинка ${n}`, textN: ({ n }) => `Текст ${n}`,
    bake: 'Изпечи баницата', tooMany: 'Твърде много баници наведнъж. Изчакай минута.',
    gone: 'Няма такава баница', goneText: 'Линкът е грешен или баницата вече е изтрита.', solo: 'Към баницата за един',
    noNet: 'Няма връзка', noNetText: 'Провери интернета и презареди страницата.',
  },
  en: {
    title: 'Banitsa with fortunes', pageTitle: 'Virtual banitsa with fortunes online | banitsa.app',
    pageText: 'Spin a virtual Bulgarian banitsa and draw your New Year’s fortune. Make a shared one and send the link to family and friends. Free, no account needed.',
    lead: 'Spin the pan and take the piece that stops in front of you.',
    pan: 'Banitsa. Left and right arrows choose a piece, Enter takes it.', language: 'Language', filling: 'Filling', cheese: 'Cheese', leek: 'Leek', pumpkin: 'Pumpkin',
    tip: 'Support this site', tipShort: 'Support', enjoyed: 'Enjoyed it?', tipOut: 'Open on Ko-fi', tipWait: 'Loading…', tipText: 'This site is free and has no ads. If you like it, you can help cover its costs.',
    info: 'About', infoTitle: 'One banitsa, many homes',
    infoFor: 'banitsa.app is a virtual banitsa with fortunes, for families and friends who can’t be together at the table over the holidays. Everyone opens the same link, wherever they are, and draws a fortune from one shared banitsa.',
    infoTradition: 'The tradition',
    infoTradition1: 'Banitsa is a Bulgarian pastry of thin filo sheets, usually filled with eggs and white cheese. Banitsa with fortunes (баница с късмети) is one of Bulgaria’s best-loved New Year customs, and many families also make it for Christmas Eve or Christmas. A fortune for each person at the table is tucked between the sheets.',
    infoTradition2: 'By old custom the fortunes are dogwood twigs, because dogwood stands for health and strength. The buds on each twig tell what the year will bring: health, love, money, travel. A coin often goes in too, and today many people write wishes on slips of paper.',
    infoTradition3: 'The pan is spun, and everyone takes the piece that stops in front of them. Whatever they find inside is what the new year has in store.',
    infoHow: 'How it works', infoHow1: 'One person is the host: they choose the number of pieces and the fortunes inside.', infoHow2: 'The host sends the link to family and friends. Nobody needs an account.', infoHow3: 'Each person enters their name, spins the pan and takes a piece. The others see right away what they got.',
    infoTip: 'It’s most fun on a video call, with everyone drawing in turn.',
    infoData: 'Anyone with the link can see the names and the fortunes drawn. A shared banitsa deletes itself after 60 days.', infoClose: 'Close',
    who: 'Who is drawing?', name: 'Name', spin: 'Spin', take: 'Take the piece', again: 'Bake a new one',
    spinning: 'Round it goes…', empty: 'The pan is empty.', yours: 'This piece is yours.', hint: 'Every piece hides a charm.',
    left: ({ n }) => (n > 1 ? `${n} pieces left.` : '1 piece left.'),
    taken: 'Someone just took that piece. Spin again!', needName: 'First, enter who is drawing.',
    sameName: ({ name }) => `${name} already has a piece. If this is someone else, add an initial.`,
    offline: 'No connection. Try again.', failed: 'That didn’t work. Try again.',
    drawn: 'Fortunes drawn', guests: 'Who drew what', for: ({ name }) => `For ${name}`, close: 'Cheers!',
    invite: 'Invite to this banitsa', inviteText: 'They’ll draw from the same pan as you. Anyone with the link can see what everyone drew.',
    ownTitle: 'Want one for your family or friends?', ownBlurb: 'Make a new one, with your own guests and fortunes.', ownMake: 'Make a new banitsa',
    home: 'banitsa.app home page', visit: 'Go to the home page', site: 'Share the website with a friend', siteText: 'An online banitsa with fortunes, for families and friends who can’t be at the same table.', siteCopied: 'Website link copied!',
    link: 'Guest link', copy: 'Copy', share: 'Send the invite', shareText: 'Come and draw a fortune from our banitsa!', copied: 'Copied!', selected: 'Selected, now copy it',
    hostLink: 'Copy your host link', hostText: 'Keep it private: it lets you manage this banitsa from another device.',
    del: 'Delete this banitsa', delSure: 'Are you sure? It goes for everyone, for good.',
    promo: 'Not together for the holidays?', promoText: 'Make a banitsa for your family and friends. Everyone draws a fortune from their own phone.',
    make: 'Make a shared banitsa', makeText: 'You are the host: choose the pieces and the fortunes inside, then send the link.',
    bname: 'Banitsa name', optional: 'optional', example: 'New Year at the Ivanovs', pieces: 'Pieces', range: '2 to 30',
    fortunes: 'The fortunes',
    fortunesText: 'Leave rows as they are for random fortunes, pick a charm, or write your own. Pieces are shuffled, so even you won’t know which is where.',
    random: 'Random', ownText: 'Your own text', charmN: ({ n }) => `Charm ${n}`, textN: ({ n }) => `Text ${n}`,
    bake: 'Bake the banitsa', tooMany: 'Too many banitsas at once. Wait a minute.',
    gone: 'No such banitsa', goneText: 'The link is wrong, or this banitsa has been deleted.', solo: 'Play on your own',
    noNet: 'No connection', noNetText: 'Check your connection and reload the page.',
  },
  es: {
    title: 'Banitsa de la suerte', pageTitle: 'Banitsa de la suerte virtual, online | banitsa.app',
    pageText: 'Gira una banitsa búlgara virtual y saca tu fortuna de Año Nuevo. Crea una compartida y envía el enlace a tu familia y amigos. Gratis y sin registro.',
    lead: 'Gira la bandeja y toma el trozo que se detenga frente a ti.',
    pan: 'Banitsa. Las flechas izquierda y derecha eligen un trozo, Intro lo toma.', language: 'Idioma', filling: 'Relleno', cheese: 'Queso', leek: 'Puerro', pumpkin: 'Calabaza',
    tip: 'Apoya este sitio', tipShort: 'Apoya', enjoyed: '¿Te gustó?', tipOut: 'Abrir en Ko-fi', tipWait: 'Cargando…', tipText: 'Este sitio es gratis y no tiene anuncios. Si te gusta, puedes ayudar con los gastos.',
    info: 'Acerca de', infoTitle: 'Una banitsa, muchos hogares',
    infoFor: 'banitsa.app es una banitsa de la suerte virtual para familias y amigos que no pueden reunirse en la mesa durante las fiestas. Cada persona abre el mismo enlace, esté donde esté, y saca su fortuna de una banitsa compartida.',
    infoTradition: 'La tradición',
    infoTradition1: 'La banitsa es un pastel búlgaro de finas láminas de masa filo, normalmente relleno de huevo y queso blanco. La banitsa de la suerte (баница с късмети) es una de las costumbres de Año Nuevo más queridas de Bulgaria, y muchas familias también la preparan en Nochebuena o Navidad. Entre las láminas se esconde una fortuna para cada persona de la mesa.',
    infoTradition2: 'Según la costumbre antigua, las fortunas son ramitas de cornejo, porque el cornejo simboliza la salud y la fuerza. Las yemas de cada ramita indican qué traerá el año: salud, amor, dinero, viajes. A menudo se añade una moneda, y hoy mucha gente escribe deseos en papelitos.',
    infoTradition3: 'Se gira la bandeja y cada persona toma el trozo que se detiene delante. Lo que encuentre dentro es lo que le espera en el año nuevo.',
    infoHow: 'Cómo funciona', infoHow1: 'Una persona invita: elige cuántos trozos hay y qué fortunas llevan dentro.', infoHow2: 'Envía el enlace a su familia y amigos. Nadie necesita registrarse.', infoHow3: 'Cada persona escribe su nombre, gira la bandeja y toma un trozo. Los demás ven al momento qué le ha tocado.',
    infoTip: 'Es más divertido en una videollamada, sacando la fortuna por turnos.',
    infoData: 'Cualquiera con el enlace puede ver los nombres y las fortunas reveladas. La banitsa compartida se elimina sola a los 60 días.', infoClose: 'Cerrar',
    who: '¿A quién le toca?', name: 'Nombre', spin: 'Girar', take: 'Tomar el trozo', again: 'Hornear otra',
    spinning: 'Girando…', empty: 'La bandeja está vacía.', yours: 'Este trozo es tuyo.', hint: 'Cada trozo esconde una sorpresa.',
    left: ({ n }) => (n > 1 ? `Quedan ${n} trozos.` : 'Queda 1 trozo.'),
    taken: 'Alguien acaba de tomar ese trozo. ¡Gira otra vez!', needName: 'Primero escribe a quién le toca.',
    sameName: ({ name }) => `${name} ya tiene un trozo. Si es otra persona, añade una inicial.`,
    offline: 'Sin conexión. Inténtalo de nuevo.', failed: 'No ha funcionado. Inténtalo de nuevo.',
    drawn: 'Fortunas reveladas', guests: 'Qué le tocó a cada quien', for: ({ name }) => `Para ${name}`, close: '¡Salud!',
    invite: 'Invita a esta banitsa', inviteText: 'Tomarán su trozo de la misma bandeja que tú. Cualquiera con el enlace puede ver qué le tocó a cada quien.',
    ownTitle: '¿Quieres una para los tuyos?', ownBlurb: 'Crea una nueva, con tus invitados y tus fortunas.', ownMake: 'Crear una banitsa nueva',
    home: 'Página principal de banitsa.app', visit: 'Ir a la página principal', site: 'Comparte el sitio con alguien', siteText: 'Una banitsa de la suerte online, para familias y amigos que no pueden estar en la misma mesa.', siteCopied: '¡Enlace del sitio copiado!',
    link: 'Enlace para invitados', copy: 'Copiar', share: 'Enviar la invitación', shareText: '¡Ven a sacar tu fortuna de nuestra banitsa!', copied: '¡Copiado!', selected: 'Seleccionado, ahora cópialo',
    hostLink: 'Copiar tu enlace de anfitrión', hostText: 'No lo compartas: sirve para gestionar esta banitsa desde otro dispositivo.',
    del: 'Eliminar esta banitsa', delSure: '¿Seguro? Se elimina para todos y para siempre.',
    promo: '¿Lejos en estas fiestas?', promoText: 'Crea una banitsa para tu familia y amigos. Cada persona saca su fortuna desde su móvil.',
    make: 'Crea una banitsa para compartir', makeText: 'Tú invitas: elige cuántos trozos habrá y qué fortunas llevan dentro, y envía el enlace.',
    bname: 'Nombre de la banitsa', optional: 'opcional', example: 'Año Nuevo en casa de los Ivanov', pieces: 'Trozos', range: 'de 2 a 30',
    fortunes: 'Las fortunas',
    fortunesText: 'Deja las filas como están para fortunas al azar, elige un dibujo o escribe tu propio texto. Los trozos se mezclan, así que ni tú sabrás cuál es cuál.',
    random: 'Al azar', ownText: 'Tu propio texto', charmN: ({ n }) => `Dibujo ${n}`, textN: ({ n }) => `Texto ${n}`,
    bake: 'Hornear la banitsa', tooMany: 'Demasiadas banitsas a la vez. Espera un minuto.',
    gone: 'Esta banitsa no existe', goneText: 'El enlace no es correcto o la banitsa se ha eliminado.', solo: 'Jugar por tu cuenta',
    noNet: 'Sin conexión', noNetText: 'Comprueba tu conexión y recarga la página.',
  },
};

const fortunes = {
  bg: [
    ['Здраве', 'Дрянова пръчица: здраве, яко като дрян, през цялата година!'], ['Любов', 'Голяма любов чука на вратата ти.'],
    ['Пари', 'Кесията ти ще е пълна цяла година.'], ['Пътуване', 'Стягай куфара, чака те далечен път.'],
    ['Нов дом', 'Нов дом, нов късмет: ключът е твой.'], ['Бебе', 'Щъркелът вече пита за адреса: ще има бебе в рода!'],
    ['Сватба', 'Тази година ще се вие хоро на сватба.'], ['Успех', 'Голям успех в работата те чака.'],
    ['Щастие', 'Щастието ще върви по петите ти.'], ['Нова кола', 'Нова кола и само зелени светофари.'],
    ['Знание', 'Ще научиш нещо, което ще промени годината ти.'], ['Приятелство', 'Стари приятели и нови наздравици.'],
    ['Късмет', 'Късметът ще те намери, когато най-малко го очакваш.'], ['Приключение', 'Чака те приключение, за което ще разказваш с години.'],
    ['Изненада', 'Приятна изненада идва още преди да се стопи снегът.'], ['Мечта', 'Едно твое съкровено желание ще се сбъдне.'],
  ],
  en: [
    ['Health', 'A dogwood twig: strong as dogwood all year long!'], ['Love', 'A great love is knocking at your door.'],
    ['Money', 'Your purse will stay full all year.'], ['Travel', 'Pack your suitcase, a long journey awaits.'],
    ['A new home', 'New home, new luck: the key is yours.'], ['A baby', 'The stork is asking for your family’s address!'],
    ['A wedding', 'This year you will dance the horo at a wedding.'], ['Success', 'Great success is waiting for you at work.'],
    ['Happiness', 'Happiness will follow close at your heels.'], ['A new car', 'A new car, and nothing but green lights.'],
    ['Knowledge', 'You will learn something that changes your year.'], ['Friendship', 'Old friends and new toasts.'],
    ['Luck', 'Luck will find you when you least expect it.'], ['Adventure', 'An adventure you will be talking about for years.'],
    ['A surprise', 'A happy surprise is coming before the snow melts.'], ['A dream', 'One of your dearest wishes will come true.'],
  ],
  es: [
    ['Salud', 'Una ramita de cornejo: ¡salud de hierro todo el año!'], ['Amor', 'Un gran amor llama a tu puerta.'],
    ['Dinero', 'Tu monedero estará lleno todo el año.'], ['Viaje', 'Prepara la maleta: te espera un largo viaje.'],
    ['Casa nueva', 'Casa nueva, suerte nueva: la llave es tuya.'], ['Un bebé', '¡La cigüeña ya pregunta por la dirección de tu familia!'],
    ['Una boda', 'Este año bailarás el horo en una boda.'], ['Éxito', 'Te espera un gran éxito en el trabajo.'],
    ['Felicidad', 'La felicidad te seguirá de cerca.'], ['Coche nuevo', 'Coche nuevo y todos los semáforos en verde.'],
    ['Conocimiento', 'Aprenderás algo que te cambiará el año.'], ['Amistad', 'Viejas amistades y nuevos brindis.'],
    ['Suerte', 'La suerte te encontrará cuando menos la esperes.'], ['Aventura', 'Una aventura que contarás durante años.'],
    ['Sorpresa', 'Llega una grata sorpresa antes de que se derrita la nieve.'], ['Un sueño', 'Se cumplirá uno de tus deseos más queridos.'],
  ],
};

const KEY = 'lang';
let saved = null;
try { saved = localStorage.getItem(KEY); } catch { /* private mode */ }
// An address like /en decides the language; otherwise the visitor's last choice, then their browser's
const inPath = globalThis.location?.pathname.slice(1).replace(/\/$/, '');
let lang = [inPath, saved, ...(navigator.languages || []).map(l => l.slice(0, 2))].find(l => LANGS.includes(l)) || 'en';

export const current = () => lang;
export const tr = (key, params = {}) => {
  const w = words[lang][key];
  return typeof w === 'function' ? w(params) : w;
};
export const fortuneText = i => fortunes[lang][i];

/** Fill every element marked data-t (text), data-p (placeholder) or data-a (accessible name). */
export function translate() {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = tr(e.dataset.t);
  for (const e of document.querySelectorAll('[data-p]')) e.placeholder = tr(e.dataset.p);
  for (const e of document.querySelectorAll('[data-a]')) e.setAttribute('aria-label', tr(e.dataset.a));
}
export function setLang(l) {
  lang = l;
  try { localStorage.setItem(KEY, l); } catch { /* private mode */ }
}
