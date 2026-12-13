// ===== ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ =====
document.addEventListener('DOMContentLoaded', function() {
    // Создаём кнопку переключения темы
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.id = 'themeToggle';
    themeToggle.setAttribute('aria-label', 'Переключить тему');
    
    // Проверяем сохранённую тему
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
    
    // Вставляем кнопку в начало body
    document.body.insertBefore(themeToggle, document.body.firstChild);
    
    // Обработчик клика
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
});

// ===== СТРАНА ДНЯ =====
const countriesOfDay = [
    { name: 'Россия', flag: 'https://flagcdn.com/w320/ru.png', fact: 'Самая большая страна в мире — её площадь больше, чем поверхность планеты Плутон!', link: 'russia.html' },
    { name: 'Япония', flag: 'https://flagcdn.com/w320/jp.png', fact: 'В Японии более 6800 островов, и каждый год появляется новый благодаря вулканической активности.', link: 'japan.html' },
    { name: 'Бразилия', flag: 'https://flagcdn.com/w320/br.png', fact: 'В Бразилии находится самая большая тропическая лесная экосистема — Амазония, «лёгкие планеты».', link: 'brazil.html' },
    { name: 'Египет', flag: 'https://flagcdn.com/w320/eg.png', fact: 'В Египте более 100 пирамид — больше, чем в любой другой стране мира!', link: 'egypt.html' },
    { name: 'Исландия', flag: 'https://flagcdn.com/w320/is.png', fact: 'В Исландии нет комаров и mosquitoes — уникальный феномен, который учёные до сих пор изучают.', link: 'iceland.html' },
    { name: 'Австралия', flag: 'https://flagcdn.com/w320/au.png', fact: 'Большой Барьерный риф Австралии — крупнейшая живая структура на Земле, видимая из космоса.', link: 'australia.html' },
    { name: 'Италия', flag: 'https://flagcdn.com/w320/it.png', fact: 'В Италии более 50 объектов Всемирного наследия ЮНЕСКО — больше, чем в любой другой стране.', link: 'italy.html' },
    { name: 'Индия', flag: 'https://flagcdn.com/w320/in.png', fact: 'Индия — родина шахмат, цифры «ноль» и самой крупной в мире киноиндустрии (Болливуд).', link: 'india.html' },
    { name: 'Канада', flag: 'https://flagcdn.com/w320/ca.png', fact: 'В Канаде более 2 миллионов озёр — больше, чем во всех остальных странах мира вместе взятых.', link: 'canada.html' },
    { name: 'Франция', flag: 'https://flagcdn.com/w320/fr.png', fact: 'Франция — самая посещаемая страна в мире: её ежегодно посещают около 90 миллионов туристов.', link: 'france.html' },
    { name: 'Мексика', flag: 'https://flagcdn.com/w320/mx.png', fact: 'Мексика подарила миру шоколад, кукурузу, помидоры и авокадо — все эти культуры были одомашнены здесь.', link: 'mexico.html' },
    { name: 'Китай', flag: 'https://flagcdn.com/w320/cn.png', fact: 'Великая Китайская стена — самое длинное сооружение в мире: более 21 000 километров!', link: 'china.html' },
    { name: 'Перу', flag: 'https://flagcdn.com/w320/pe.png', fact: 'Мачу-Пикчу в Перу — «затерянный город инков», одно из новых семи чудес света.', link: 'peru.html' },
    { name: 'Норвегия', flag: 'https://flagcdn.com/w320/no.png', fact: 'В Норвегии есть тоннель для велосипедистов — первый в мире крытый велотоннель длиной 6 км.', link: 'norway.html' },
    { name: 'Швейцария', flag: 'https://flagcdn.com/w320/ch.png', fact: 'В Швейцарии 4 официальных языка: немецкий, французский, итальянский и ретороманский.', link: 'switzerland.html' },
    { name: 'Турция', flag: 'https://flagcdn.com/w320/tr.png', fact: 'Стамбул — единственный город в мире, расположенный на двух континентах: Европе и Азии.', link: 'turkey.html' },
    { name: 'Греция', flag: 'https://flagcdn.com/w320/gr.png', fact: 'В Греции более 6000 островов, но обитаемы только около 200 из них.', link: 'greece.html' },
    { name: 'Испания', flag: 'https://flagcdn.com/w320/es.png', fact: 'Испания — вторая по количеству горных цепей страна в мире после Китая.', link: 'spain.html' },
    { name: 'Германия', flag: 'https://flagcdn.com/w320/de.png', fact: 'В Германии более 1500 сортов пива и 300 видов хлеба — настоящая рай для гурманов!', link: 'germany.html' },
    { name: 'Великобритания', flag: 'https://flagcdn.com/w320/gb.png', fact: 'Биг-Бен — это не название башни, а название самого большого колокола внутри неё.', link: 'uk.html' },
    { name: 'США', flag: 'https://flagcdn.com/w320/us.png', fact: 'В США находится Гранд-Каньон — одно из самых впечатляющих геологических образований на Земле.', link: 'usa.html' },
    { name: 'Аргентина', flag: 'https://flagcdn.com/w320/ar.png', fact: 'Аргентина названа в честь серебра (лат. «argentum») — первые колонисты искали здесь серебряные горы.', link: 'argentina.html' },
    { name: 'ЮАР', flag: 'https://flagcdn.com/w320/za.png', fact: 'В ЮАР 11 официальных языков — больше, чем в любой другой стране мира.', link: 'south-africa.html' },
    { name: 'Таиланд', flag: 'https://flagcdn.com/w320/th.png', fact: 'Таиланд — единственная страна Юго-Восточной Азии, которая никогда не была колонизирована.', link: 'thailand.html' },
    { name: 'Индонезия', flag: 'https://flagcdn.com/w320/id.png', fact: 'Индонезия — крупнейший архипелаг в мире: более 17 000 островов!', link: 'indonesia.html' },
    { name: 'Марокко', flag: 'https://flagcdn.com/w320/ma.png', fact: 'В Марокко находится старейший университет в мире — Аль-Карауин (основан в 859 году).', link: 'morocco.html' },
    { name: 'Новая Зеландия', flag: 'https://flagcdn.com/w320/nz.png', fact: 'В Новой Зеландии овец в 15 раз больше, чем людей!', link: 'new-zealand.html' },
    { name: 'Ирландия', flag: 'https://flagcdn.com/w320/ie.png', fact: 'В Ирландии нет ни одной змеи — по легенде, их изгнал Святой Патрик.', link: 'ireland.html' },
    { name: 'Финляндия', flag: 'https://flagcdn.com/w320/fi.png', fact: 'В Финляндии более 188 000 озёр — страна буквально покрыта водой.', link: 'finland.html' },
    { name: 'Португалия', flag: 'https://flagcdn.com/w320/pt.png', fact: 'Португалия — старейшее государство в Европе с неизменными границами с 1139 года.', link: 'portugal.html' },
    { name: 'Нидерланды', flag: 'https://flagcdn.com/w320/nl.png', fact: 'Около трети территории Нидерландов находится ниже уровня моря — страна буквально отвоевана у океана.', link: 'netherlands.html' },
    { name: 'Швеция', flag: 'https://flagcdn.com/w320/se.png', fact: 'В Швеции есть отель изо льда, который строится каждую зиму и тает весной.', link: 'sweden.html' },
    { name: 'Дания', flag: 'https://flagcdn.com/w320/dk.png', fact: 'Дания — родина Лего, сказок Андерсена и концепции «хюгге» (уюта).', link: 'denmark.html' },
    { name: 'Казахстан', flag: 'https://flagcdn.com/w320/kz.png', fact: 'Казахстан — самая большая страна в мире, не имеющая выхода к Мировому океану.', link: 'kazakhstan.html' },
    { name: 'ОАЭ', flag: 'https://flagcdn.com/w320/ae.png', fact: 'В ОАЭ находится Бурдж-Халифа — самое высокое здание в мире (828 метров).', link: 'uae.html' },
    { name: 'Саудовская Аравия', flag: 'https://flagcdn.com/w320/sa.png', fact: 'В Саудовской Аравии нет ни одной реки — это единственная такая страна в мире.', link: 'saudi-arabia.html' },
    { name: 'Израиль', flag: 'https://flagcdn.com/w320/il.png', fact: 'Мёртвое море в Израиле — самое солёное озеро в мире, в 10 раз солонее океана.', link: 'israel.html' },
    { name: 'Вьетнам', flag: 'https://flagcdn.com/w320/vn.png', fact: 'Во Вьетнаме находится самая большая пещера в мире — Шондонг (высота 200 метров).', link: 'vietnam.html' },
    { name: 'Куба', flag: 'https://flagcdn.com/w320/cu.png', fact: 'По улицам Гаваны до сих пор ездят американские автомобили 1950-х годов — из-за эмбарго.', link: 'cuba.html' },
    { name: 'Ямайка', flag: 'https://flagcdn.com/w320/jm.png', fact: 'Ямайка — родина регги, Боба Марли и самого быстрого человека в истории — Усэйна Болта.', link: 'jamaica.html' },
    { name: 'Мадагаскар', flag: 'https://flagcdn.com/w320/mg.png', fact: '90% дикой природы Мадагаскара не встречается больше нигде на Земле, включая лемуров.', link: 'madagascar.html' },
    { name: 'Кения', flag: 'https://flagcdn.com/w320/ke.png', fact: 'Кения — родина сафари. Здесь находится знаменитый национальный парк Масаи-Мара.', link: 'kenya.html' },
    { name: 'Эфиопия', flag: 'https://flagcdn.com/w320/et.png', fact: 'Эфиопия — родина кофе. По легенде, пастух обнаружил бодрящие свойства кофейных зёрен здесь.', link: 'ethiopia.html' },
    { name: 'Чили', flag: 'https://flagcdn.com/w320/cl.png', fact: 'Чили — самая длинная страна в мире: 4300 км в длину и всего 180 км в ширину.', link: 'chile.html' },
    { name: 'Бутан', flag: 'https://flagcdn.com/w320/bt.png', fact: 'Бутан — единственная страна, измеряющая «Валовое национальное счастье» вместо ВВП.', link: 'bhutan.html' },
    { name: 'Мальдивы', flag: 'https://flagcdn.com/w320/mv.png', fact: 'Мальдивы — самая низкая страна в мире: средняя высота всего 1.5 метра над уровнем моря.', link: 'maldives.html' },
    { name: 'Фиджи', flag: 'https://flagcdn.com/w320/fj.png', fact: 'Фиджи — архипелаг из более чем 330 островов, но населены только около 100 из них.', link: 'fiji.html' },
    { name: 'Иордания', flag: 'https://flagcdn.com/w320/jo.png', fact: 'В Иордании находится Петра — древний город, высеченный в розовой скале, одно из 7 чудес света.', link: 'jordan.html' },
    { name: 'Катар', flag: 'https://flagcdn.com/w320/qa.png', fact: 'Катар — одна из самых богатых стран мира по ВВП на душу населения (более $80 000).', link: 'qatar.html' },
    { name: 'Люксембург', flag: 'https://flagcdn.com/w320/lu.png', fact: 'Люксембург — единственное в мире великое герцогство с одним из самых высоких ВВП на душу.', link: 'luxembourg.html' },
    { name: 'Ватикан', flag: 'https://flagcdn.com/w320/va.png', fact: 'Ватикан — самое маленькое государство в мире (0.44 км²) с населением всего 800 человек.', link: 'vatican.html' },
    { name: 'Монако', flag: 'https://flagcdn.com/w320/mc.png', fact: 'В Монако больше миллионеров и суперкаров на квадратный километр, чем в любой другой стране.', link: 'monaco.html' },
    { name: 'Сингапур', flag: 'https://flagcdn.com/w320/sg.png', fact: 'Сингапур — единственная страна-город в мире с одним из самых высоких ВВП на душу населения.', link: 'singapore.html' },
    { name: 'Непал', flag: 'https://flagcdn.com/w320/np.png', fact: 'В Непале находится Эверест — самая высокая гора в мире (8848 метров).', link: 'nepal.html' },
    { name: 'Монголия', flag: 'https://flagcdn.com/w320/mn.png', fact: 'Монголия — самая малонаселённая страна в мире по плотности: всего 2 человека на км².', link: 'mongolia.html' },
    { name: 'Грузия', flag: 'https://flagcdn.com/w320/ge.png', fact: 'Грузия — родина вина: здесь найдены древнейшие следы виноделия возрастом 8000 лет.', link: 'georgia.html' },
    { name: 'Узбекистан', flag: 'https://flagcdn.com/w320/uz.png', fact: 'Самарканд в Узбекистане — один из древнейших городов мира (2750 лет).', link: 'uzbekistan.html' },
    { name: 'Колумбия', flag: 'https://flagcdn.com/w320/co.png', fact: 'Колумбия — единственная страна Южной Америки с выходом к двум океанам.', link: 'colombia.html' },
    { name: 'Венесуэла', flag: 'https://flagcdn.com/w320/ve.png', fact: 'В Венесуэле находится водопад Анхель — самый высокий в мире (979 метров).', link: 'venezuela.html' },
    { name: 'Панама', flag: 'https://flagcdn.com/w320/pa.png', fact: 'Панамский канал сокращает путь между океанами на 15 000 км!', link: 'panama.html' },
    { name: 'Коста-Рика', flag: 'https://flagcdn.com/w320/cr.png', fact: 'В Коста-Рике нет армии с 1948 года — средства идут на образование и экологию.', link: 'costa-rica.html' },
    { name: 'Иран', flag: 'https://flagcdn.com/w320/ir.png', fact: 'Иран — одна из древнейших цивилизаций мира с историей более 7000 лет.', link: 'iran.html' },
    { name: 'Пакистан', flag: 'https://flagcdn.com/w320/pk.png', fact: 'В Пакистане находится вторая по высоте гора в мире — К2 (8611 метров).', link: 'pakistan.html' },
    { name: 'Афганистан', flag: 'https://flagcdn.com/w320/af.png', fact: 'Афганистан называют «кладбищем империй» — здесь проиграли все крупные завоеватели.', link: 'afghanistan.html' },
    { name: 'Руанда', flag: 'https://flagcdn.com/w320/rw.png', fact: 'Руанда — «страна тысячи холмов» с самой высокой долей женщин в парламенте мира (более 60%).', link: 'rwanda.html' },
    { name: 'Танзания', flag: 'https://flagcdn.com/w320/tz.png', fact: 'В Танзании находится Килиманджаро — самая высокая гора Африки (5895 метров).', link: 'tanzania.html' },
    { name: 'Нигерия', flag: 'https://flagcdn.com/w320/ng.png', fact: 'Нигерия — самая населённая страна Африки с более чем 220 миллионами жителей.', link: 'nigeria.html' },
    { name: 'Марокко', flag: 'https://flagcdn.com/w320/ma.png', fact: 'В Марокко находится древнейший университет в мире — Аль-Карауин (859 год).', link: 'morocco.html' }
];

// ===== ЛОГИКА СТРАНЫ ДНЯ =====
function getCountryOfDay() {
    // Используем дату как seed, чтобы страна менялась раз в день
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today - startOfYear;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Добавляем год для большей случайности между годами
    const seed = dayOfYear + today.getFullYear() * 365;
    const index = seed % countriesOfDay.length;
    
    return countriesOfDay[index];
}

// ===== РЕНДЕР СТРАНЫ ДНЯ =====
function renderCountryOfDay() {
    const container = document.getElementById('country-of-day-container');
    if (!container) return;
    
    const country = getCountryOfDay();
    
    container.innerHTML = `
        <div class="country-of-day">
            <img src="${country.flag}" alt="Флаг ${country.name}" class="country-of-day-flag">
            <div class="country-of-day-content">
                <span class="country-of-day-label">🌟 Страна дня</span>
                <h2 class="country-of-day-name">${country.name}</h2>
                <p class="country-of-day-fact">${country.fact}</p>
                <a href="${country.link}" class="country-of-day-link">📖 Узнать больше</a>
            </div>
        </div>
    `;
}

// Запускаем при загрузке страницы
document.addEventListener('DOMContentLoaded', renderCountryOfDay);
