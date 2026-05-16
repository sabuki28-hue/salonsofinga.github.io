/* ===========================================================
   Sofinga Beauty Salon — script.js
   Trilingual content + small UX helpers
   =========================================================== */

const I18N = {
  en: {
    "meta.title":        "Sofinga Beauty Salon Batumi | Hair, Nails, Makeup | Gorgiladze 40",
    "meta.description":  "Sofinga is a full-service beauty salon in Batumi, Georgia. Hair styling and coloring, manicure & pedicure, makeup, cosmetology. Gorgiladze Street 40. Call +995 557 20 91 91.",
    "meta.ogTitle":      "Sofinga Beauty Salon – Batumi, Georgia",
    "meta.ogDescription":"Professional hair, nails, makeup & cosmetology in the heart of Batumi. Gorgiladze 40. Book your appointment today.",
    "meta.address":      "Address",
    "meta.hours":        "Hours",
    "meta.rating":       "Rating",

    "logo.sub":          "Beauty Salon · Batumi",

    "nav.about":         "About",
    "nav.services":      "Services",
    "nav.experience":    "Experience",
    "nav.team":          "Why us",
    "nav.visit":         "Visit",
    "nav.contact":       "Contact",

    "cta.call":          "☎ Call",
    "cta.callNow":       "☎ Call +995 557 20 91 91",
    "cta.callNow2":      "☎ Call +995 557 20 91 91",
    "cta.viewServices":  "View services",
    "cta.dm":            "Message us on Instagram",

    "hero.eyebrow":      "Welcome to Sofinga",
    "hero.title":        "Your personal paradise for self-care in Batumi",
    "hero.sub":          "Professional hair, nails, makeup and cosmetology — warm hospitality, fair prices, and a team that treats every guest like family.",
    "hours.summary":     "Mon–Sat 10:00–20:00 · Sun 11:00–18:00",

    "about.eyebrow":     "About Sofinga",
    "about.title":       "A welcoming beauty studio in central Batumi",
    "about.p1":          "Located on Gorgiladze Street, Sofinga has been a favourite neighbourhood salon for years. We combine professional craftsmanship with the comfort of a place that already knows your name.",
    "about.p2":          "Our masters specialise in hair, nails, makeup, and cosmetology — and we work with quality products to keep your look healthy as well as beautiful. Drop in for a coffee, a quick manicure, or a full transformation. We're glad you're here.",

    "services.eyebrow":  "Our Services",
    "services.title":    "Everything you need, under one roof",
    "services.intro":    "From a fresh haircut to a full bridal look — our team brings care and craft to every appointment. Prices vary by length, complexity, and master; please call us for an exact quote.",
    "services.cta":      "Call for pricing →",

    "services.hair.title":  "Hair",
    "services.hair.s1":     "Women's & men's haircuts",
    "services.hair.s2":     "Coloring, highlights, balayage",
    "services.hair.s3":     "Blowdry & styling",
    "services.hair.s4":     "Keratin & repair treatments",
    "services.hair.s5":     "Evening & bridal hairstyles",

    "services.nails.title": "Nails",
    "services.nails.s1":    "Classic & hardware manicure",
    "services.nails.s2":    "Pedicure",
    "services.nails.s3":    "Gel polish & soak-off",
    "services.nails.s4":    "Nail extensions & repair",
    "services.nails.s5":    "Nail art & design",

    "services.makeup.title":"Makeup",
    "services.makeup.s1":   "Daytime & evening makeup",
    "services.makeup.s2":   "Bridal makeup",
    "services.makeup.s3":   "Photoshoot & event looks",
    "services.makeup.s4":   "Lash application",

    "services.cosmo.title": "Cosmetology & Care",
    "services.cosmo.s1":    "Facial cleansing & care",
    "services.cosmo.s2":    "Eyebrow shaping & tinting",
    "services.cosmo.s3":    "Lash lifting & extensions",
    "services.cosmo.s4":    "Waxing & sugaring",
    "services.cosmo.s5":    "Take-home hair care products",

    "why.eyebrow":       "Why Sofinga",
    "why.title":         "Small details, big difference",
    "why.exp.title":     "Experienced masters",
    "why.exp.text":      "A team of stylists, manicurists and cosmetologists who keep their skills sharp and their work consistent.",
    "why.prod.title":    "Quality products",
    "why.prod.text":     "We use trusted professional brands and offer take-home care so your hair and skin keep looking great after you leave.",
    "why.care.title":    "Personal care",
    "why.care.text":     "No conveyor belt — every appointment is tailored to you, your hair, your skin, and the occasion.",
    "why.loc.title":     "Central location",
    "why.loc.text":      "Right on Gorgiladze Street in the heart of Batumi — easy to reach, easy to park, easy to make part of your day.",

    "visit.eyebrow":     "Visit Us",
    "visit.title":       "Find Sofinga in Batumi",
    "visit.addr.title":  "Address",
    "visit.directions":  "Get directions →",
    "visit.hours.title": "Opening hours",
    "visit.hoursNote":   "Hours may vary on public holidays — please call ahead.",
    "visit.contact.title":"Contact",
    "visit.openMap":     "Open in Yandex Maps →",

    "day.monfri":        "Monday – Friday",
    "day.sat":           "Saturday",
    "day.sun":           "Sunday",

    "contact.title":     "Book your appointment",
    "contact.text":      "The fastest way to book is to give us a call — we'll find the right master and the right time for you.",

    "footer.tag":        "Beauty studio in Batumi · since 2020",
    "footer.visit":      "Visit",
    "footer.contact":    "Contact",
    "footer.hours":      "Hours",
    "footer.rights":     "All rights reserved.",

    "exp.eyebrow":       "The Sofinga Experience",
    "exp.title":         "A small ritual of care, every visit",
    "exp.intro":         "From the moment you walk in, every detail is designed so you leave feeling lighter, brighter, and just a little more like yourself.",
    "exp.s1.title":      "A warm welcome",
    "exp.s1.text":       "Coffee or tea, a comfortable seat in our mustard lounge, and a few unhurried minutes to talk about exactly what you want today.",
    "exp.s2.title":      "An honest consultation",
    "exp.s2.text":       "Your master will listen, look at your hair or skin closely, and tell you what will work — and what won't — before anything begins.",
    "exp.s3.title":      "Time with one master",
    "exp.s3.text":       "No conveyor belt. The same specialist sees you through from start to finish, so the result is consistent and exactly yours.",
    "exp.s4.title":      "Care that lasts",
    "exp.s4.text":       "We finish with advice on how to keep your look at home — and offer the same professional products we used, if you'd like them.",
  },

  ka: {
    "meta.title":        "სილამაზის სალონი სოფინგა ბათუმი | თმა, ფრჩხილები, მაკიაჟი | გორგილაძის 40",
    "meta.description":  "სოფინგა — სილამაზის სალონი ბათუმში. თმის შეჭრა და შეღებვა, მანიკიური და პედიკიური, მაკიაჟი, კოსმეტოლოგია. გორგილაძის ქ. 40. დარეკეთ +995 557 20 91 91.",
    "meta.ogTitle":      "სილამაზის სალონი სოფინგა — ბათუმი, საქართველო",
    "meta.ogDescription":"პროფესიონალური თმის, ფრჩხილების, მაკიაჟისა და კოსმეტოლოგიის სერვისები ბათუმის ცენტრში.",
    "meta.address":      "მისამართი",
    "meta.hours":        "სამუშაო საათები",
    "meta.rating":       "შეფასება",

    "logo.sub":          "სილამაზის სალონი · ბათუმი",

    "nav.about":         "ჩვენ შესახებ",
    "nav.services":      "სერვისები",
    "nav.experience":    "გამოცდილება",
    "nav.team":          "რატომ ჩვენ",
    "nav.visit":         "მოგვინახულეთ",
    "nav.contact":       "კონტაქტი",

    "cta.call":          "☎ დარეკვა",
    "cta.callNow":       "☎ დარეკეთ +995 557 20 91 91",
    "cta.callNow2":      "☎ დარეკეთ +995 557 20 91 91",
    "cta.viewServices":  "სერვისების ნახვა",
    "cta.dm":            "მოგვწერეთ Instagram-ზე",

    "hero.eyebrow":      "კეთილი იყოს თქვენი მობრძანება სოფინგაში",
    "hero.title":        "თქვენი პირადი სილამაზის სამყარო ბათუმში",
    "hero.sub":          "პროფესიონალური თმის, ფრჩხილების, მაკიაჟისა და კოსმეტოლოგიის სერვისები — თბილი მომსახურება, ხელმისაწვდომი ფასები და გუნდი, რომელიც ყველა სტუმარს ოჯახივით უვლის.",
    "hours.summary":     "ორშ.–შაბ. 10:00–20:00 · კვ. 11:00–18:00",

    "about.eyebrow":     "ჩვენ შესახებ",
    "about.title":       "მყუდრო სილამაზის სალონი ბათუმის ცენტრში",
    "about.p1":          "გორგილაძის ქუჩაზე მდებარე სოფინგა უკვე წლებია ბათუმის რჩეული სალონია. ჩვენ ვაერთიანებთ პროფესიონალურ ოსტატობას და კომფორტს, რომელიც მხოლოდ ნაცნობ ადგილს შეუძლია მოგცეთ.",
    "about.p2":          "ჩვენი ოსტატები სპეციალიზდებიან თმაში, ფრჩხილებში, მაკიაჟსა და კოსმეტოლოგიაში — ვიყენებთ მხოლოდ ხარისხიან პროდუქტებს, რათა თქვენი იერი ლამაზიც იყოს და ჯანსაღიც. გვეწვიეთ ყავაზე, სწრაფ მანიკიურზე ან სრულ ცვლილებაზე — გელით.",

    "services.eyebrow":  "ჩვენი სერვისები",
    "services.title":    "ყველაფერი, რაც გჭირდებათ — ერთ სივრცეში",
    "services.intro":    "მარტივი შეჭრიდან საქორწინო იერამდე — ჩვენი გუნდი ყურადღებითა და ოსტატობით ეპყრობა ყოველ ვიზიტს. ფასები განსხვავდება სიგრძის, სირთულისა და ოსტატის მიხედვით; ზუსტი ფასისთვის გთხოვთ დაგვირეკოთ.",
    "services.cta":      "დარეკეთ ფასის გასაგებად →",

    "services.hair.title":  "თმა",
    "services.hair.s1":     "ქალის და კაცის შეჭრა",
    "services.hair.s2":     "შეღებვა, ღია ფერი, ბალაიაჟი",
    "services.hair.s3":     "გაშრობა და დალაგება",
    "services.hair.s4":     "კერატინი და აღმდგენი მკურნალობა",
    "services.hair.s5":     "საღამოს და საქორწინო ვარცხნილობა",

    "services.nails.title": "ფრჩხილები",
    "services.nails.s1":    "კლასიკური და აპარატული მანიკიური",
    "services.nails.s2":    "პედიკიური",
    "services.nails.s3":    "გელ-ლაქი და მოხსნა",
    "services.nails.s4":    "ფრჩხილების დანარჩენი და აღდგენა",
    "services.nails.s5":    "ფრჩხილების დიზაინი",

    "services.makeup.title":"მაკიაჟი",
    "services.makeup.s1":   "დღის და საღამოს მაკიაჟი",
    "services.makeup.s2":   "საქორწინო მაკიაჟი",
    "services.makeup.s3":   "ფოტოსესია და ღონისძიება",
    "services.makeup.s4":   "წამწამების მიკრობა",

    "services.cosmo.title": "კოსმეტოლოგია და მოვლა",
    "services.cosmo.s1":    "სახის წმენდა და მოვლა",
    "services.cosmo.s2":    "წარბის კორექცია და შეღებვა",
    "services.cosmo.s3":    "წამწამების ლამინირება და მიკრობა",
    "services.cosmo.s4":    "ეპილაცია (ცვილი / შაქარი)",
    "services.cosmo.s5":    "თმის სახლის მოვლის პროდუქტები",

    "why.eyebrow":       "რატომ სოფინგა",
    "why.title":         "მცირე დეტალები — დიდი განსხვავება",
    "why.exp.title":     "გამოცდილი ოსტატები",
    "why.exp.text":      "სტილისტების, მანიკიურისტებისა და კოსმეტოლოგების გუნდი, რომელიც მუდმივად იხვეწება.",
    "why.prod.title":    "ხარისხიანი პროდუქტები",
    "why.prod.text":     "ვიყენებთ სანდო პროფესიონალურ ბრენდებს და გთავაზობთ სახლის მოვლის პროდუქტებსაც.",
    "why.care.title":    "ინდივიდუალური მიდგომა",
    "why.care.text":     "არანაირი კონვეიერი — ყოველი ვიზიტი თქვენზე და თქვენს იერზე მორგებულია.",
    "why.loc.title":     "ცენტრალური მდებარეობა",
    "why.loc.text":      "გორგილაძის ქუჩაზე, ბათუმის ცენტრში — ადვილად მისადგომი, კომფორტული პარკინგით.",

    "visit.eyebrow":     "მოგვინახულეთ",
    "visit.title":       "სოფინგა ბათუმში",
    "visit.addr.title":  "მისამართი",
    "visit.directions":  "მარშრუტი →",
    "visit.hours.title": "სამუშაო საათები",
    "visit.hoursNote":   "სადღესასწაულო დღეებში საათები შეიძლება შეიცვალოს — გთხოვთ წინასწარ დარეკოთ.",
    "visit.contact.title":"კონტაქტი",
    "visit.openMap":     "Yandex რუკაზე გახსნა →",

    "day.monfri":        "ორშაბათი – პარასკევი",
    "day.sat":           "შაბათი",
    "day.sun":           "კვირა",

    "contact.title":     "დაჯავშნე ვიზიტი",
    "contact.text":      "უმარტივესი გზა ჯავშნისთვის არის ზარი — შევარჩევთ თქვენთვის შესაფერის ოსტატს და დროს.",

    "footer.tag":        "სილამაზის სალონი ბათუმში · 2020 წლიდან",
    "footer.visit":      "მისამართი",
    "footer.contact":    "კონტაქტი",
    "footer.hours":      "საათები",
    "footer.rights":     "ყველა უფლება დაცულია.",

    "exp.eyebrow":       "სოფინგას გამოცდილება",
    "exp.title":         "ზრუნვის პატარა რიტუალი — ყოველი ვიზიტი",
    "exp.intro":         "შენი მოსვლის წამიდან ყოველი დეტალი იმისთვისაა, რომ წახვიდე უფრო მსუბუქი, ბრწყინვალე და უფრო შენი თავი.",
    "exp.s1.title":      "თბილი მისალმება",
    "exp.s1.text":       "ყავა ან ჩაი, კომფორტული ადგილი ხავერდის დივანზე და რამდენიმე უსწრაფო წუთი იმაზე, რაც დღეს გინდა.",
    "exp.s2.title":      "გულახდილი კონსულტაცია",
    "exp.s2.text":       "ოსტატი მოგისმენს, ყურადღებით დააკვირდება შენს თმას ან კანს და გეტყვის, რა გამოვა — და რა არა — სანამ რამე დაიწყება.",
    "exp.s3.title":      "დრო ერთ ოსტატთან",
    "exp.s3.text":       "არანაირი კონვეიერი. ერთი და იგივე სპეციალისტი გყავს თავიდან ბოლომდე — შედეგი თანმიმდევრულია და ზუსტად შენებურია.",
    "exp.s4.title":      "მოვლა, რომელიც ნარჩუნდება",
    "exp.s4.text":       "ვამთავრებთ რჩევებით, თუ როგორ შეინარჩუნო შენი იერი სახლშიც — და გთავაზობთ იმავე პროფესიონალურ პროდუქტებს, თუ ისურვებ.",
  },

  ru: {
    "meta.title":        "Салон красоты Sofinga Батуми | Волосы, ногти, макияж | Горгиладзе 40",
    "meta.description":  "Sofinga — салон красоты в Батуми. Стрижка и окрашивание волос, маникюр и педикюр, макияж, косметология. Ул. Горгиладзе 40. Звоните +995 557 20 91 91.",
    "meta.ogTitle":      "Салон красоты Sofinga — Батуми, Грузия",
    "meta.ogDescription":"Профессиональные услуги: волосы, ногти, макияж и косметология в центре Батуми. Горгиладзе 40.",
    "meta.address":      "Адрес",
    "meta.hours":        "Часы работы",
    "meta.rating":       "Рейтинг",

    "logo.sub":          "Салон красоты · Батуми",

    "nav.about":         "О нас",
    "nav.services":      "Услуги",
    "nav.experience":    "Атмосфера",
    "nav.team":          "Почему мы",
    "nav.visit":         "Как добраться",
    "nav.contact":       "Контакты",

    "cta.call":          "☎ Позвонить",
    "cta.callNow":       "☎ Позвонить +995 557 20 91 91",
    "cta.callNow2":      "☎ Позвонить +995 557 20 91 91",
    "cta.viewServices":  "Смотреть услуги",
    "cta.dm":            "Написать в Instagram",

    "hero.eyebrow":      "Добро пожаловать в Sofinga",
    "hero.title":        "Ваш личный райский уголок красоты в Батуми",
    "hero.sub":          "Профессиональные услуги для волос, ногтей, макияжа и косметологии — тёплая атмосфера, честные цены и команда, которая относится к каждой гостье как к близкой.",
    "hours.summary":     "Пн–Сб 10:00–20:00 · Вс 11:00–18:00",

    "about.eyebrow":     "О салоне Sofinga",
    "about.title":       "Уютная студия красоты в самом центре Батуми",
    "about.p1":          "Sofinga находится на улице Горгиладзе и уже многие годы остаётся одним из любимых салонов в районе. Мы соединяем профессиональное мастерство с уютом места, где вас уже знают по имени.",
    "about.p2":          "Наши мастера специализируются на волосах, ногтях, макияже и косметологии — мы работаем с качественными профессиональными продуктами, чтобы ваш образ был не только красивым, но и здоровым. Загляните на кофе, быстрый маникюр или полное преображение.",

    "services.eyebrow":  "Наши услуги",
    "services.title":    "Всё, что нужно — в одном месте",
    "services.intro":    "От свежей стрижки до полного свадебного образа — наша команда вкладывает заботу и мастерство в каждое посещение. Цены зависят от длины, сложности и мастера; для точной стоимости позвоните нам.",
    "services.cta":      "Уточнить цену →",

    "services.hair.title":  "Волосы",
    "services.hair.s1":     "Женские и мужские стрижки",
    "services.hair.s2":     "Окрашивание, мелирование, балаяж",
    "services.hair.s3":     "Укладка и сушка",
    "services.hair.s4":     "Кератин и восстановление",
    "services.hair.s5":     "Вечерние и свадебные причёски",

    "services.nails.title": "Ногти",
    "services.nails.s1":    "Классический и аппаратный маникюр",
    "services.nails.s2":    "Педикюр",
    "services.nails.s3":    "Гель-лак и снятие",
    "services.nails.s4":    "Наращивание и ремонт ногтей",
    "services.nails.s5":    "Дизайн и нейл-арт",

    "services.makeup.title":"Макияж",
    "services.makeup.s1":   "Дневной и вечерний макияж",
    "services.makeup.s2":   "Свадебный макияж",
    "services.makeup.s3":   "Фотосессии и события",
    "services.makeup.s4":   "Наращивание ресниц",

    "services.cosmo.title": "Косметология и уход",
    "services.cosmo.s1":    "Чистка и уход за лицом",
    "services.cosmo.s2":    "Коррекция и окрашивание бровей",
    "services.cosmo.s3":    "Ламинирование и наращивание ресниц",
    "services.cosmo.s4":    "Депиляция (воск / шугаринг)",
    "services.cosmo.s5":    "Продукты для домашнего ухода",

    "why.eyebrow":       "Почему Sofinga",
    "why.title":         "Мелочи, которые делают разницу",
    "why.exp.title":     "Опытные мастера",
    "why.exp.text":      "Команда стилистов, мастеров маникюра и косметологов, которые постоянно повышают квалификацию.",
    "why.prod.title":    "Качественные продукты",
    "why.prod.text":     "Мы работаем с проверенными профессиональными брендами и предлагаем средства для домашнего ухода.",
    "why.care.title":    "Индивидуальный подход",
    "why.care.text":     "Никакого конвейера — каждое посещение подбирается под вас, ваши волосы, кожу и повод.",
    "why.loc.title":     "Центральное расположение",
    "why.loc.text":      "На улице Горгиладзе в самом сердце Батуми — легко добраться и припарковаться.",

    "visit.eyebrow":     "Как нас найти",
    "visit.title":       "Sofinga в Батуми",
    "visit.addr.title":  "Адрес",
    "visit.directions":  "Построить маршрут →",
    "visit.hours.title": "Часы работы",
    "visit.hoursNote":   "В праздничные дни часы могут отличаться — позвоните заранее.",
    "visit.contact.title":"Контакты",
    "visit.openMap":     "Открыть в Яндекс.Картах →",

    "day.monfri":        "Понедельник – Пятница",
    "day.sat":           "Суббота",
    "day.sun":           "Воскресенье",

    "contact.title":     "Запишитесь на приём",
    "contact.text":      "Самый быстрый способ записаться — позвонить. Мы подберём для вас удобное время и подходящего мастера.",

    "footer.tag":        "Салон красоты в Батуми · с 2020 года",
    "footer.visit":      "Адрес",
    "footer.contact":    "Контакты",
    "footer.hours":      "Часы",
    "footer.rights":     "Все права защищены.",

    "exp.eyebrow":       "Атмосфера Sofinga",
    "exp.title":         "Маленький ритуал заботы — каждый визит",
    "exp.intro":         "С первой минуты всё продумано так, чтобы вы ушли отсюда легче, ярче и чуть больше похожей на саму себя.",
    "exp.s1.title":      "Тёплый приём",
    "exp.s1.text":       "Кофе или чай, удобное место на горчичном диване и пара неторопливых минут — чтобы поговорить о том, чего вы хотите именно сегодня.",
    "exp.s2.title":      "Честная консультация",
    "exp.s2.text":       "Мастер выслушает вас, внимательно посмотрит на ваши волосы или кожу и скажет, что получится — а что нет — ещё до начала работы.",
    "exp.s3.title":      "Время с одним мастером",
    "exp.s3.text":       "Никакого конвейера. От начала и до конца с вами один и тот же специалист — результат предсказуем и именно ваш.",
    "exp.s4.title":      "Уход, который остаётся",
    "exp.s4.text":       "В конце — советы, как сохранить образ дома, и возможность купить те же профессиональные средства, которыми мы работали.",
  },
};

const HTML_LANG_MAP = { en: "en", ka: "ka", ru: "ru" };

function applyLang(lang) {
  if (!I18N[lang]) lang = "en";
  const dict = I18N[lang];

  // text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in dict)) return;
    const val = dict[key];

    // Meta tags use `content`, title uses .textContent
    if (el.tagName === "META") {
      el.setAttribute("content", val);
    } else if (el.tagName === "TITLE") {
      el.textContent = val;
      document.title = val;
    } else {
      el.textContent = val;
    }
  });

  // html lang attribute
  document.documentElement.setAttribute("lang", HTML_LANG_MAP[lang] || "en");
  document.documentElement.setAttribute("data-lang", lang);

  // update active button
  document.querySelectorAll("[data-lang-btn]").forEach((b) => {
    b.classList.toggle("is-active", b.getAttribute("data-lang-btn") === lang);
  });

  // remember choice
  try { localStorage.setItem("sofinga.lang", lang); } catch (_) {}

  // update URL ?lang= (without scroll/reload, helps SEO bots see canonical too)
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  } catch (_) {}
}

function detectInitialLang() {
  // 1) ?lang= query param
  try {
    const url = new URL(window.location.href);
    const q = (url.searchParams.get("lang") || "").toLowerCase();
    if (I18N[q]) return q;
  } catch (_) {}
  // 2) localStorage
  try {
    const stored = localStorage.getItem("sofinga.lang");
    if (stored && I18N[stored]) return stored;
  } catch (_) {}
  // 3) browser language
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (I18N[nav]) return nav;
  return "en";
}

document.addEventListener("DOMContentLoaded", () => {
  // year in footer
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // wire up language buttons
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      applyLang(lang);
    });
  });

  applyLang(detectInitialLang());
});
