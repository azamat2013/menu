const defaultDishes = [
    // ==========================================
    // 1. O'ZBEK TAOMLARI (21 TA)
    // ==========================================
    {
        name: "Samarqand Osh",
        category: "uzbek",
        tag: "HIT",
        price: "45 000 UZS",
        rating: "★★★★★",
        desc: "Lazer guruch, yumshoq qo'y go'shti, sariq sabzi, no'xat va mayizli bayramona osh.",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Toshkent To'y Oshi",
        category: "uzbek",
        tag: "TOP",
        price: "42 000 UZS",
        rating: "★★★★★",
        desc: "Qazi, bedana tuxumi, no'xat va mayiz bilan bezatilgan an'anaviy Toshkent oshi.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Xorazm Tuxum Barak",
        category: "uzbek",
        tag: "XORAZM",
        price: "34 000 UZS",
        rating: "★★★★★",
        desc: "Yupqa xamir ichiga tuxum, sut va sariyog' quyib qaynatilgan Xorazm milliy taomi.",
        image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qozon Kabob",
        category: "uzbek",
        tag: "MILLIY",
        price: "52 000 UZS",
        rating: "★★★★★",
        desc: "Qozonda qizartirib pishirilgan barra qo'y go'shti va qarsildoq kartoshka.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tandir Somsa",
        category: "uzbek",
        tag: "ISSIQ",
        price: "14 000 UZS",
        rating: "★★★★☆",
        desc: "Tandir cho'g'ida qizargan qatlama xamir, ichi shirador go'sht va piyozli somsa.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Olot Somsa",
        category: "uzbek",
        tag: "MAXSUS",
        price: "12 000 UZS",
        rating: "★★★★★",
        desc: "Yupqa xamirli, ichi mayda to'g'ralgan go'sht, pomidor va ziravorli Buxorocha somsa.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Ko'mir Shashlik (Jaz)",
        category: "uzbek",
        tag: "KO'MIR",
        price: "20 000 UZS",
        rating: "★★★★★",
        desc: "Ziravorlarda marinadlangan mol go'shti va dumba yog'li xushbo'y bo'lakli kabob.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qiyma Shashlik",
        category: "uzbek",
        tag: "YUMSHOQ",
        price: "16 000 UZS",
        rating: "★★★★☆",
        desc: "Maxsus retsept asosida maydalangan mol va qo'y go'shtidan tayyorlangan shashlik.",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Uyg'ur Lag'mon",
        category: "uzbek",
        tag: "QO'LDA",
        price: "36 000 UZS",
        rating: "★★★★★",
        desc: "Qo'lda cho'zilgan uzun xamir, sabzavotlar va mol go'shtli quyuq qayla.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qovurma Lag'mon",
        category: "uzbek",
        tag: "QOVURMA",
        price: "38 000 UZS",
        rating: "★★★★★",
        desc: "Baland olovda sabzavotlar, tuxum va go'sht bilan qovurilgan mazali lag'mon.",
        image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Manti (Go'shtli)",
        category: "uzbek",
        tag: "5 DONA",
        price: "32 000 UZS",
        rating: "★★★★★",
        desc: "Bug'da pishirilgan, to'g'ralgan mol go'shti va piyozli yirik mantilar, smetana bilan.",
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qovoqli Manti",
        category: "uzbek",
        tag: "PARHEZ",
        price: "28 000 UZS",
        rating: "★★★★☆",
        desc: "Shirin qovoq, piyoz va sariyog' bilan bug'da pishirilgan mayin manti.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Chuchvara Sho'rva",
        category: "uzbek",
        tag: "ISSIQ",
        price: "29 000 UZS",
        rating: "★★★★★",
        desc: "Xushbo'y go'shtli bulyon ichida mayda tugilgan chuchvaralar va ko'katlar.",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Norin",
        category: "uzbek",
        tag: "DELIKATES",
        price: "40 000 UZS",
        rating: "★★★★★",
        desc: "Yupqa kesilgan xamir, qazi va ot go'shtidan tayyorlangan an'anaviy taom.",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Mastava",
        category: "uzbek",
        tag: "QUYUQ",
        price: "27 000 UZS",
        rating: "★★★★☆",
        desc: "Guruch, mayda to'g'ralgan go'sht, sabzi va qatiq bilan tortiladigan issiq sho'rva.",
        image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Ko'za Sho'rva",
        category: "uzbek",
        tag: "KO'ZADA",
        price: "38 000 UZS",
        rating: "★★★★★",
        desc: "Sopol ko'zada sekin dimlab pishirilgan qo'y go'shti, no'xat va sabzavotli sho'rva.",
        image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Dimlama",
        category: "uzbek",
        tag: "SABZAVOTLI",
        price: "44 000 UZS",
        rating: "★★★★★",
        desc: "O'z sharbatida dimlangan go'sht, kartoshka, karam, bulg'or qalampiri va sarimsoq.",
        image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Jiz-Biz (Qo'y go'shti)",
        category: "uzbek",
        tag: "QOVURMA",
        price: "58 000 UZS",
        rating: "★★★★★",
        desc: "Qozonda qizartirib qovurilgan yumshoq qo'y go'shti va piyoz halqalari.",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Moshkichiri",
        category: "uzbek",
        tag: "AN'ANAVIY",
        price: "28 000 UZS",
        rating: "★★★★☆",
        desc: "Mosh, guruch va go'shtli qayla bilan tayyorlangan to'yimli milliy taom.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Xonim (Go'shtli)",
        category: "uzbek",
        tag: "BUG'DA",
        price: "26 000 UZS",
        rating: "★★★★☆",
        desc: "Yupqa xamirga o'ralgan go'sht, kartoshka va piyozli rulet, pomidor sousi bilan.",
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tandir Go'sht",
        category: "uzbek",
        tag: "TANDIR",
        price: "65 000 UZS",
        rating: "★★★★★",
        desc: "Archa shoxlari hidiga to'yingan, tandirda yumshoq pishgan qo'y go'shti.",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80"
    },

    // ==========================================
    // 2. KOREYS TAOMLARI (21 TA)
    // ==========================================
    {
        name: "Korean Shin Ramen",
        category: "korean",
        tag: "ACHCHIQ",
        price: "42 000 UZS",
        rating: "★★★★★",
        desc: "Maxsus koreys lag'moni, mol go'shti, qaynatilgan tuxum va achchiq bulyon.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Cheese Ramen",
        category: "korean",
        tag: "PISHLOQLI",
        price: "45 000 UZS",
        rating: "★★★★★",
        desc: "Eritilgan cheddar pishlog'i qo'shilgan mayin va achchiq koreys rameni.",
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tteokbokki (Klassik)",
        category: "korean",
        tag: "HIT",
        price: "35 000 UZS",
        rating: "★★★★★",
        desc: "Shirin-achchiq gochujang sousida pishirilgan koreys guruch tayoqchalari.",
        image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Rose Tteokbokki",
        category: "korean",
        tag: "QAYMOQLI",
        price: "39 000 UZS",
        rating: "★★★★★",
        desc: "Qaymoq va gochujang sousi uyg'unligidagi kremli koreys guruch tayoqchalari.",
        image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Dolsot Bibimbap",
        category: "korean",
        tag: "ISSIG'",
        price: "44 000 UZS",
        rating: "★★★★★",
        desc: "Issiq tosh idishda guruch, sabzavotlar assortisi, mol go'shti va qovurilgan tuxum.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kimbap (Mol go'shtli)",
        category: "korean",
        tag: "10 DONA",
        price: "32 000 UZS",
        rating: "★★★★☆",
        desc: "Nori bargiga o'ralgan kunjut yog'li guruch, sabzi, bodring va bulgogi go'shti.",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tuna Mayo Kimbap",
        category: "korean",
        tag: "BALIQLI",
        price: "34 000 UZS",
        rating: "★★★★★",
        desc: "Tuna balig'i, mayonez, perilla bargi va sabzavotlar solingan mazali kimbap.",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Yangnyeom Chicken",
        category: "korean",
        tag: "TOP",
        price: "48 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq koreyscha tovuq bo'laklari maxsus achchiq-shirin sous va kunjut bilan.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Honey Garlic Chicken",
        category: "korean",
        tag: "ASALLI",
        price: "49 000 UZS",
        rating: "★★★★★",
        desc: "Asal va sarimsoqli oltinrang sousga botirilgan qarsildoq koreys tovug'i.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Bulgogi (Mol go'shtli)",
        category: "korean",
        tag: "SHIRIN-SHO'R",
        price: "52 000 UZS",
        rating: "★★★★★",
        desc: "Nok sharbati va soya sousida marinadlanib qovurilgan yupqa mol go'shti.",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kimchi Jjigae",
        category: "korean",
        tag: "SHO'RVA",
        price: "38 000 UZS",
        rating: "★★★★★",
        desc: "Achitilgan kimchi karami, yumshoq tofu va go'shtdan tayyorlangan achchiq sho'rva.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Sundubu Jjigae",
        category: "korean",
        tag: "TOFULI",
        price: "37 000 UZS",
        rating: "★★★★☆",
        desc: "Mayin ipak tofu, dengiz mahsulotlari, tuxum va achchiq bulyonli issiq taom.",
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Jjajangmyeon",
        category: "korean",
        tag: "QORA SOUS",
        price: "40 000 UZS",
        rating: "★★★★★",
        desc: "Qora loviya sousi, to'g'ralgan go'sht va sabzavotlar bilan tortiladigan lag'mon.",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Japchae (Shisha lag'mon)",
        category: "korean",
        tag: "BAYRAMONA",
        price: "41 000 UZS",
        rating: "★★★★★",
        desc: "Shirin kartoshka kraxmalidan tayyorlangan shaffof lag'mon, qo'ziqorin va mol go'shti.",
        image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kimchi Bokkeumbap",
        category: "korean",
        tag: "QOVURMA",
        price: "36 000 UZS",
        rating: "★★★★☆",
        desc: "Kimchi va go'sht bilan qovurilgan guruch, ustida qovurilgan tuxum va nori.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Korean Corn Dog",
        category: "korean",
        tag: "STREET FOOD",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Cho'ziluvchan motsarella pishlog'i va sosiskali qarsildoq koreys korn-dogi.",
        image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Mandu (Koreys chuchvara)",
        category: "korean",
        tag: "6 DONA",
        price: "30 000 UZS",
        rating: "★★★★☆",
        desc: "Qovurilgan yoki bug'da pishirilgan go'sht va sabzavotli koreys mandulari.",
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Samgyetang (Tovuq sho'rva)",
        category: "korean",
        tag: "FOYDALI",
        price: "54 000 UZS",
        rating: "★★★★★",
        desc: "Jenshen, sarimsoq va yopishqoq guruch bilan qaynatilgan butun yosh jo'ja.",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Pajeon (Ko'k piyozli quymoq)",
        category: "korean",
        tag: "GAZAK",
        price: "29 000 UZS",
        rating: "★★★★☆",
        desc: "Ko'k piyoz va dengiz mahsulotlari bilan qovurilgan qarsildoq koreys quymog'i.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Galbi (Qovurg'a kabob)",
        category: "korean",
        tag: "PREMIUM",
        price: "68 000 UZS",
        rating: "★★★★★",
        desc: "Maxsus koreys sousida marinadlanib grilda pishirilgan mol qovurg'alari.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Rabokki (Ramen + Tteok)",
        category: "korean",
        tag: "KOMBO",
        price: "43 000 UZS",
        rating: "★★★★★",
        desc: "Ramen lag'moni va guruch tayoqchalari achchiq-shirin sousda birgalikda pishirilgan.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },

    // ==========================================
    // 3. FAST FOOD (21 TA)
    // ==========================================
    {
        name: "Double Cheeseburger",
        category: "fastfood",
        tag: "BEST",
        price: "38 000 UZS",
        rating: "★★★★★",
        desc: "Ikki qavat suvli mol go'shti kotleti, eritilgan cheddar pishlog'i va fri kartoshka.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Pepperoni Pitsa",
        category: "fastfood",
        tag: "32 SM",
        price: "68 000 UZS",
        rating: "★★★★★",
        desc: "Cho'ziluvchan motsarella pishlog'i va achchiq pepperoni kolbasali issiq pitsa.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Crispy Chicken Fri",
        category: "fastfood",
        tag: "QARSILDOQ",
        price: "34 000 UZS",
        rating: "★★★★☆",
        desc: "Oltinrang qobiqli tovuq stripslari, kartoshka fri va maxsus sarimsoqli sous.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Margarita Pitsa",
        category: "fastfood",
        tag: "KLASSIK",
        price: "56 000 UZS",
        rating: "★★★★☆",
        desc: "Yangi pomidor sousi, motsarella pishlog'i va rayhon barglari bilan italyan pitsasi.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Club Sendvich",
        category: "fastfood",
        tag: "TO'YIMLI",
        price: "32 000 UZS",
        rating: "★★★★★",
        desc: "Qovurilgan tost noni, gril tovuq, pishloq, pomidor va kartoshka fri bilan.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tovuqli Lavash",
        category: "fastfood",
        tag: "HIT",
        price: "30 000 UZS",
        rating: "★★★★★",
        desc: "Grilda pishgan tovuq go'shti, qarsildoq chipslar, bodring va maxsus sous.",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "BBQ Bacon Burger",
        category: "fastfood",
        tag: "TUTUNLI",
        price: "42 000 UZS",
        rating: "★★★★★",
        desc: "Gril mol go'shti kotleti, barbekyu sousi, qarsildoq piyoz halqalari va pishloq.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "To'rt Pishloqli Pitsa",
        category: "fastfood",
        tag: "4 CHEESE",
        price: "72 000 UZS",
        rating: "★★★★★",
        desc: "Motsarella, cheddar, parmezan va dorblu pishloqlari uyg'unligidagi maxsus pitsa.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qirollik Xot-Dog",
        category: "fastfood",
        tag: "KATTA",
        price: "24 000 UZS",
        rating: "★★★★☆",
        desc: "Yumshoq bulochka ichida dudlangan sosiska, eritilgan pishloq, xantal va ketchup.",
        image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tovuq Qanotchalari (Buffalo)",
        category: "fastfood",
        tag: "ACHCHIQ",
        price: "36 000 UZS",
        rating: "★★★★★",
        desc: "Achchiq-nordon Buffalo sousiga botirilgan qarsildoq tovuq qanotchalari (8 dona).",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tovuq Naggetslar",
        category: "fastfood",
        tag: "9 DONA",
        price: "25 000 UZS",
        rating: "★★★★☆",
        desc: "Oltinrang suxarida qovurilgan mayin tovuq filesi bo'laklari va pishloqli sous.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Pishloqli Fri",
        category: "fastfood",
        tag: "CHEESE",
        price: "20 000 UZS",
        rating: "★★★★★",
        desc: "Issiq qarsildoq kartoshka fri ustida eritilgan cheddar pishlog'i va xalapenyu.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Meksikancha Tako",
        category: "fastfood",
        tag: "3 DONA",
        price: "35 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq makkajo'xori noni ichida qiyma go'sht, salsa sousi, avakado va pishloq.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Mol Go'shtli Burrito",
        category: "fastfood",
        tag: "KATTA",
        price: "39 000 UZS",
        rating: "★★★★★",
        desc: "Tortilya ichiga o'ralgan mol go'shti, loviya, guruch, pishloq va qaymoqli sous.",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tovuqli Kesadilya",
        category: "fastfood",
        tag: "PISHLOQLI",
        price: "34 000 UZS",
        rating: "★★★★☆",
        desc: "Tovada qizartirilgan tortilya ichida tovuq go'shti, bulg'or qalampiri va motsarella.",
        image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kichik Shaurma",
        category: "fastfood",
        tag: "ISSIQ",
        price: "26 000 UZS",
        rating: "★★★★☆",
        desc: "Grilda pishirilgan go'sht, yangi sabzavotlar, tuzlangan bodring va sarimsoqli sous.",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Chicken Burger",
        category: "fastfood",
        tag: "YENGIL",
        price: "29 000 UZS",
        rating: "★★★★☆",
        desc: "Qarsildoq tovuq kotleti, aysberg salati, pomidor va mayin mayonez sousi.",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Go'shtli Pitsa (Meat Lovers)",
        category: "fastfood",
        tag: "GO'SHTLI",
        price: "76 000 UZS",
        rating: "★★★★★",
        desc: "Mol go'shti, tovuq filesi, kolbasa, motsarella pishlog'i va barbekyu sousli pitsa.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Piyoz Halqalari (Onion Rings)",
        category: "fastfood",
        tag: "GAZAK",
        price: "19 000 UZS",
        rating: "★★★★☆",
        desc: "Oltinrang qarsildoq xamirda qovurilgan shirin piyoz halqalari, tar-tar sousi bilan.",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Korn-Dog Klassik",
        category: "fastfood",
        tag: "TEZKOR",
        price: "18 000 UZS",
        rating: "★★★★☆",
        desc: "Makkajo'xori xamirida qovurilgan mazali sosiska, xantal va ketchup bilan.",
        image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Mega Boksmaster",
        category: "fastfood",
        tag: "TO'YIMLI",
        price: "37 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq tovuq filesi, xashbraun kartoshka, pishloq, pomidor va maxsus sous.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    },

    // ==========================================
    // 4. SUSHI & ROLL (21 TA)
    // ==========================================
    {
        name: "Filadelfiya Klassik",
        category: "sushi",
        tag: "8 DONA",
        price: "56 000 UZS",
        rating: "★★★★★",
        desc: "Yangi Norvegiya lososi, mayin krem-pishloq va bodringli mashhur sushi roll.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kaliforniya Krab",
        category: "sushi",
        tag: "8 DONA",
        price: "49 000 UZS",
        rating: "★★★★☆",
        desc: "Qisqichbaqa go'shti, avakado, bodring va qizil tobiko ikrasi bilan bezatilgan.",
        image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Oltin Ajdar (Gold Dragon)",
        category: "sushi",
        tag: "PREMIUM",
        price: "66 000 UZS",
        rating: "★★★★★",
        desc: "Dudlangan ilonbalig'i (unagi), krem-pishloq, avakado, unagi sousi va kunjut.",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tempura Losos Roll",
        category: "sushi",
        tag: "ISSIQ",
        price: "54 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq tempura qobig'ida qovurilgan losos, krem-pishloq va yashil piyoz.",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Pishirilgan Krab Roll",
        category: "sushi",
        tag: "PECHDA",
        price: "52 000 UZS",
        rating: "★★★★★",
        desc: "Pechda pishirilgan pishloqli qalpoqcha ostidagi qisqichbaqa va guruchli roll.",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Losos Nigiri (2 dona)",
        category: "sushi",
        tag: "KLASSIK",
        price: "28 000 UZS",
        rating: "★★★★★",
        desc: "Maxsus sirkali yapon guruchi ustida yangi kesilgan Norvegiya lososi bo'lagi.",
        image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Unagi Nigiri (2 dona)",
        category: "sushi",
        tag: "ILONBALIQ",
        price: "32 000 UZS",
        rating: "★★★★★",
        desc: "Shirin unagi sousida qovurilgan ilonbalig'i va qovurilgan oq kunjut.",
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Krevetkali Tempura Roll",
        category: "sushi",
        tag: "EBI",
        price: "58 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq qirollik krevetkasi, avakado, spaysi sous va tobiko ikrasi.",
        image: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Spaysi Tuna Roll",
        category: "sushi",
        tag: "ACHCHIQ",
        price: "51 000 UZS",
        rating: "★★★★☆",
        desc: "Yangi tunes balig'i, achchiq spaysi sous, bodring va ko'k piyozli roll.",
        image: "https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Filadelfiya Lyuks (Krev.)",
        category: "sushi",
        tag: "LYUKS",
        price: "62 000 UZS",
        rating: "★★★★★",
        desc: "Ichida qirollik krevetkasi va pishloq, ustida esa qalin losos qatlami.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kappa Maki (Bodringli)",
        category: "sushi",
        tag: "YENGIL",
        price: "22 000 UZS",
        rating: "★★★★☆",
        desc: "Nori bargiga o'ralgan qarsildoq bodring va kunjutli an'anaviy maki roll.",
        image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Sake Maki (Lososli)",
        category: "sushi",
        tag: "6 DONA",
        price: "30 000 UZS",
        rating: "★★★★★",
        desc: "Yangi losos balig'i va guruchdan iborat ixcham klassik yapon maki rolli.",
        image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Yashil Ajdar (Green Dragon)",
        category: "sushi",
        tag: "AVAKADO",
        price: "59 000 UZS",
        rating: "★★★★★",
        desc: "Mayin avakado bo'laklari bilan qoplangan, ichi krevetka va pishloqli roll.",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Sezar Roll (Tovuqli)",
        category: "sushi",
        tag: "TOVUQLI",
        price: "42 000 UZS",
        rating: "★★★★☆",
        desc: "Qovurilgan tovuq filesi, aysberg salati, parmezan pishlog'i va sezar sousi.",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Vulkan Issiq Roll",
        category: "sushi",
        tag: "VULKAN",
        price: "55 000 UZS",
        rating: "★★★★★",
        desc: "Pechda qizartirilgan dengiz mahsulotlari, tobiko ikrasi va spaysi sousli roll.",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Bonito Roll",
        category: "sushi",
        tag: "TUNETS",
        price: "47 000 UZS",
        rating: "★★★★☆",
        desc: "Dudlangan tunets qirindilari bilan qoplangan losos va krem-pishloqli roll.",
        image: "https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Losos Sashimi (5 bo'lak)",
        category: "sushi",
        tag: "SASHIMI",
        price: "58 000 UZS",
        rating: "★★★★★",
        desc: "Eng sarxil yangi losos balig'ining yupqa kesilgan bo'laklari, daykon va vasabi bilan.",
        image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Gunkan Ikura (2 dona)",
        category: "sushi",
        tag: "IKRA",
        price: "38 000 UZS",
        rating: "★★★★★",
        desc: "Nori savatchasida guruch va qizil losos ikrasi bilan tayyorlangan gunkan sushi.",
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kani Spaysi Gunkan",
        category: "sushi",
        tag: "2 DONA",
        price: "26 000 UZS",
        rating: "★★★★☆",
        desc: "Qisqichbaqa go'shti va achchiq yapon mayonezi solingan gunkan sushi.",
        image: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kanada Roll",
        category: "sushi",
        tag: "UNAGI",
        price: "60 000 UZS",
        rating: "★★★★★",
        desc: "Ichida losos va bodring, ustida dudlangan ilonbalig'i va shirin unagi sousi.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Samuray Set (24 dona)",
        category: "sushi",
        tag: "KATTA SET",
        price: "145 000 UZS",
        rating: "★★★★★",
        desc: "Filadelfiya, Kaliforniya va Issiq Tempura rollaridan iborat oilaviy to'plam.",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80"
    },

    // ==========================================
    // 5. SHIRINLIKLAR (21 TA)
    // ==========================================
    {
        name: "Fruit Platter (Meva Assorti)",
        category: "dessert",
        tag: "YANGI",
        price: "32 000 UZS",
        rating: "★★★★★",
        desc: "Qulupnay, mango, kivi, malina va rezavor mevalardan tayyorlangan shirin assorti.",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Shokoladli Chizkeyk",
        category: "dessert",
        tag: "SHIRIN",
        price: "28 000 UZS",
        rating: "★★★★★",
        desc: "Belgiya shokoladi va mayin tvorogli kremdan tayyorlangan shirin desert.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Tiramisu Klassik",
        category: "dessert",
        tag: "ITALYAN",
        price: "30 000 UZS",
        rating: "★★★★★",
        desc: "Maskarpone pishlog'i, espresso qahvasi va kakao kukunli mayin italyan deserti.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qulupnayli Belgiya Vaflisi",
        category: "dessert",
        tag: "ISSIQ",
        price: "29 000 UZS",
        rating: "★★★★★",
        desc: "Issiq belgiya vaflisi, yangi qulupnay, muzqaymoq sharigi va shokoladli sous.",
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Shokoladli Vulkan (Fondan)",
        category: "dessert",
        tag: "HIT",
        price: "31 000 UZS",
        rating: "★★★★★",
        desc: "Ichi suyuq issiq shokoladli keks va bir sharik vanilli plombir muzqaymoq.",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Nyu-York Chizkeyk",
        category: "dessert",
        tag: "KLASSIK",
        price: "27 000 UZS",
        rating: "★★★★★",
        desc: "Qarsildoq pechenye asosida pishirilgan qaymoqli pishloq va qulupnay jemi.",
        image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "San-Sebastyan Chizkeyk",
        category: "dessert",
        tag: "ISPANCHA",
        price: "34 000 UZS",
        rating: "★★★★★",
        desc: "Usti karamellangan, ichi o'ta mayin va eruvchan ispan chizkeyki, shokolad sousi bilan.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qizil Baxmal (Red Velvet)",
        category: "dessert",
        tag: "MAYN",
        price: "26 000 UZS",
        rating: "★★★★★",
        desc: "Yorqin qizil biskvit qatlamlari va qaymoqli krem-chiz bilan bezatilgan tort.",
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Medovik (Asalli Tort)",
        category: "dessert",
        tag: "ASALLI",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Tabiiy tog' asali va smetanali krem singdirilgan ko'p qatlamli yumshoq tort.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Napoleon Torti",
        category: "dessert",
        tag: "QATLAMA",
        price: "25 000 UZS",
        rating: "★★★★☆",
        desc: "Yupqa qarsildoq qatlama xamir va vanilli qaynatma kremdan tayyorlangan shirinlik.",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Fransuz Makaronlari (5 dona)",
        category: "dessert",
        tag: "RANG-BARANG",
        price: "28 000 UZS",
        rating: "★★★★★",
        desc: "Bodom unidan tayyorlangan pista, malina, shokolad va vanil ta'mli makaronlar.",
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Shokoladli Kruassan",
        category: "dessert",
        tag: "YANGI",
        price: "19 000 UZS",
        rating: "★★★★☆",
        desc: "Sariyog'li qatlama xamir ichida eritilgan qora shokoladli issiq kruassan.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Muzqaymoq Assorti (3 sharik)",
        category: "dessert",
        tag: "MUZDEK",
        price: "20 000 UZS",
        rating: "★★★★★",
        desc: "Shokoladli, qulupnayli va vanilli tabiiy qaymoqli muzqaymoq to'plami.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Bananli Pankeyklar",
        category: "dessert",
        tag: "NONUSHTA",
        price: "25 000 UZS",
        rating: "★★★★☆",
        desc: "Yumshoq pankeyklar, yangi banan bo'laklari, chinor siropi va yong'oqlar.",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Donatlar To'plami (3 dona)",
        category: "dessert",
        tag: "GLAZURLI",
        price: "22 000 UZS",
        rating: "★★★★☆",
        desc: "Qulupnayli, shokoladli va karamelli glazur bilan qoplangan yumshoq ponchiklar.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Turkcha Pahlava",
        category: "dessert",
        tag: "SHARQONA",
        price: "26 000 UZS",
        rating: "★★★★★",
        desc: "Xandon pista, yong'oq va asal siropiga to'yingan qarsildoq sharq shirinligi.",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Brauni Yong'oqli",
        category: "dessert",
        tag: "SHOKOLAD",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Qora shokolad va qovurilgan grek yong'og'idan tayyorlangan nam va to'yimli pirojniy.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Panna Kotta (Malinali)",
        category: "dessert",
        tag: "YENGIL",
        price: "23 000 UZS",
        rating: "★★★★☆",
        desc: "Vanilli qaymoqli italyan pudingi va yangi malina sousi.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Ekler (Shokolad va Vanil)",
        category: "dessert",
        tag: "2 DONA",
        price: "21 000 UZS",
        rating: "★★★★☆",
        desc: "Ichi mayin qaymoqli krem bilan to'ldirilgan fransuzcha qaynatma xamirli ekler.",
        image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Koreys Bingsu (Qulupnayli)",
        category: "dessert",
        tag: "KOREYA",
        price: "33 000 UZS",
        rating: "★★★★★",
        desc: "Qordek mayin sutli muz, yangi qulupnay, quyultirilgan sut va muzqaymoq.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Olma Shtrudeli",
        category: "dessert",
        tag: "DOLCHINLI",
        price: "25 000 UZS",
        rating: "★★★★☆",
        desc: "Dolchin, mayiz va karamellangan olmali issiq rulet, vanil sousi bilan.",
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
    },

    // ==========================================
    // 6. ICHIMLIKLAR (21 TA)
    // ==========================================
    {
        name: "Mojito Cocktail (Klassik)",
        category: "drinks",
        tag: "SALQIN",
        price: "22 000 UZS",
        rating: "★★★★★",
        desc: "Yangi yalpiz barglari, laym bo'laklari, muz va gazlangan tetiklantiruvchi ichimlik.",
        image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qulupnayli Mojito",
        category: "drinks",
        tag: "MEVALI",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Barra qulupnay pyuresi, yalpiz, laym va muzdek gazlangan suv uyg'unligi.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Muzli Latte (Iced Latte)",
        category: "drinks",
        tag: "KOFE",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Tabiiy espresso qahvasi, sovuq sut va muz kubiklari bilan tayyorlangan ichimlik.",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Qulupnayli Smuzi",
        category: "drinks",
        tag: "TABIIY",
        price: "25 000 UZS",
        rating: "★★★★★",
        desc: "Barra qulupnay, banan va muzqaymoqdan tayyorlangan vitaminlarga boy smuzi.",
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Limonli Ko'k Choy",
        category: "drinks",
        tag: "ISSIQ",
        price: "12 000 UZS",
        rating: "★★★★★",
        desc: "Choynakda damlangan xushbo'y ko'k choy, limon bo'laklari va yalpiz bilan.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kapuchino",
        category: "drinks",
        tag: "ISSIQ KOFE",
        price: "20 000 UZS",
        rating: "★★★★★",
        desc: "100% Arabika donlaridan tayyorlangan espresso va mayin baxmal sut ko'pigi.",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Amerikano",
        category: "drinks",
        tag: "KLASSIK",
        price: "16 000 UZS",
        rating: "★★★★☆",
        desc: "Qaynoq suv bilan yumshatilgan to'yingan va xushbo'y qora espresso qahvasi.",
        image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Karamelli Frappuchino",
        category: "drinks",
        tag: "SHIRIN KOFE",
        price: "27 000 UZS",
        rating: "★★★★★",
        desc: "Maydalangan muz, qahva, sut, ko'pirtirilgan qaymoq va karamel siropi.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Yangi Siqilgan Apelsin Sharbati",
        category: "drinks",
        tag: "100% FRESH",
        price: "24 000 UZS",
        rating: "★★★★★",
        desc: "Shakar va qo'shimchalarsiz, hozirgina siqilgan tabiiy apelsin sharbati.",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Mango-Marakuyya Limonad",
        category: "drinks",
        tag: "TROPIK",
        price: "23 000 UZS",
        rating: "★★★★★",
        desc: "Tropik mango, marakuyya mevasi, limon sharbati va muzdek gazlangan suv.",
        image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Shokoladli Milkshake",
        category: "drinks",
        tag: "QAYMOQLI",
        price: "25 000 UZS",
        rating: "★★★★★",
        desc: "Belgiya shokoladi, plombir muzqaymoq va sutdan tayyorlangan quyuq kokteyl.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Oreo Milkshake",
        category: "drinks",
        tag: "TOP",
        price: "26 000 UZS",
        rating: "★★★★★",
        desc: "Oreo pechenyesi bo'laklari, vanilli muzqaymoq va qaymoq bilan bezatilgan kokteyl.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Matcha Latte (Yapon choyi)",
        category: "drinks",
        tag: "MATCHA",
        price: "26 000 UZS",
        rating: "★★★★☆",
        desc: "Yaponiyaning ko'k matcha choyi kukuni va mayin ko'pirtirilgan sut.",
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Issiq Shokolad (Kakao)",
        category: "drinks",
        tag: "ISSIQ",
        price: "21 000 UZS",
        rating: "★★★★★",
        desc: "Eritilgan haqiqiy shokolad, issiq sut va mayda zefirchalar (marshmallow) bilan.",
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Rezavor Mevali Choy",
        category: "drinks",
        tag: "VITAMIN",
        price: "18 000 UZS",
        rating: "★★★★★",
        desc: "Malina, qorag'at, na'matak, asal va apelsin bo'laklari bilan damlangan choy.",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Muzli Choy (Ice Tea Shaftoli)",
        category: "drinks",
        tag: "SALQIN",
        price: "17 000 UZS",
        rating: "★★★★☆",
        desc: "Sovutilgan qora choy, shirin shaftoli siropi, limon va muz kubiklari.",
        image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Blue Lagoon Kokteyli",
        category: "drinks",
        tag: "MOVIY",
        price: "23 000 UZS",
        rating: "★★★★★",
        desc: "Yorqin moviy kyurasao siropi, limon sharbati, muz va sitrusli gazlangan ichimlik.",
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Banan-Kivi Smuzi",
        category: "drinks",
        tag: "YASHIL",
        price: "24 000 UZS",
        rating: "★★★★☆",
        desc: "Yangi kivi, pishgan banan, olma sharbati va asaldan tayyorlangan foydali smuzi.",
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Bubble Tea (Taro / Sutli)",
        category: "drinks",
        tag: "KOREYA",
        price: "28 000 UZS",
        rating: "★★★★★",
        desc: "Qora sutli choy va chaynashga yoqimli tapioka marvaridlari bilan osiyocha ichimlik.",
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Anor Sharbati (Tabiiy)",
        category: "drinks",
        tag: "FOYDALI",
        price: "26 000 UZS",
        rating: "★★★★★",
        desc: "Qizil anor donalaridan siqib olingan tabiiy va quvvatbaxsh sharbat.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Coca-Cola Muzdek (0.5 L)",
        category: "drinks",
        tag: "GAZLI",
        price: "11 000 UZS",
        rating: "★★★★★",
        desc: "Limon bo'lagi va muz kubiklari solingan bokalda tortiladigan salqin Coca-Cola.",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
    }
];

const ADMIN_PASS = "1234567890";

let dishes = [...defaultDishes];
let cart = [];
let selectedCategory = "all";
let completedOrdersCount = 0;
let totalRevenue = 0;

// DOM elementlar
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const bottomButtons = document.querySelectorAll(".cat-pill");
const topLinks = document.querySelectorAll(".top-link");
const sectionTitle = document.getElementById("sectionTitle");
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const totalItemsCountEl = document.getElementById("totalItemsCount");
const serviceFeeAmountEl = document.getElementById("serviceFeeAmount");
const grandTotalAmountEl = document.getElementById("grandTotalAmount");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const orderMessageEl = document.getElementById("orderMessage");
const scrollCartBtn = document.getElementById("scrollCartBtn");

// Admin elementlar
const openAdminBtn = document.getElementById("openAdminBtn");
const passwordModal = document.getElementById("passwordModal");
const closePassModal = document.getElementById("closePassModal");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const loginAdminBtn = document.getElementById("loginAdminBtn");
const passError = document.getElementById("passError");

const adminPanelModal = document.getElementById("adminPanelModal");
const closeAdminPanel = document.getElementById("closeAdminPanel");
const adminStats = document.getElementById("adminStats");
const addDishForm = document.getElementById("addDishForm");
const adminDishList = document.getElementById("adminDishList");

function parsePrice(priceStr) {
    const digits = String(priceStr).replace(/[^\d]/g, "");
    return Number(digits) || 0;
}

function formatMoney(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
}

function renderDishes(list) {
    menuGrid.innerHTML = "";

    if (list.length === 0) {
        menuGrid.innerHTML = `<div class="empty-msg">😔 Bunday taom topilmadi. Boshqa nom yozib ko'ring.</div>`;
        return;
    }

    list.forEach(item => {
        const unitPrice = parsePrice(item.price);
        const card = document.createElement("div");
        card.className = "dish-card";

        card.innerHTML = `
            <div class="dish-img-box">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="dish-body">
                <div>
                    <div class="dish-title-row">
                        <h3 class="dish-name">${item.name}</h3>
                        <span class="dish-badge">${item.tag}</span>
                    </div>
                    <p class="dish-desc">${item.desc}</p>
                </div>
                <div class="dish-footer">
                    <div>
                        <div class="dish-price">${item.price}</div>
                        <div class="dish-stars">${item.rating}</div>
                    </div>
                    <button class="add-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${unitPrice})">+ Qo'shish</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function addToCart(name, unitPrice) {
    orderMessageEl.textContent = "";
    const existing = cart.find(c => c.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, unitPrice, qty: 1 });
    }
    renderCart();
}

function changeQty(name, delta) {
    const item = cart.find(c => c.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.name !== name);
    }
    renderCart();
}

function renderCart() {
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<div class="cart-empty">Savat hozircha bo'sh. Taom qo'shing!</div>`;
    } else {
        cart.forEach(item => {
            const lineTotal = item.unitPrice * item.qty;
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div class="cart-item-top">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-sub">${formatMoney(item.unitPrice)}</span>
                </div>
                <div class="cart-item-bottom">
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
                    </div>
                    <span class="cart-item-total">${formatMoney(lineTotal)}</span>
                </div>
            `;
            cartItemsEl.appendChild(div);
        });
    }

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const serviceFee = Math.round(subtotal * 0.1);
    const grandTotal = subtotal + serviceFee;

    cartCountEl.textContent = totalQty;
    totalItemsCountEl.textContent = `${totalQty} ta`;
    serviceFeeAmountEl.textContent = formatMoney(serviceFee);
    grandTotalAmountEl.textContent = formatMoney(grandTotal);
}

clearCartBtn.addEventListener("click", () => {
    cart = [];
    orderMessageEl.textContent = "";
    renderCart();
});

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        orderMessageEl.style.color = "#ff6b6b";
        orderMessageEl.textContent = "Avval kamida bitta taom tanlang!";
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const serviceFee = Math.round(subtotal * 0.1);
    const grandTotal = subtotal + serviceFee;

    completedOrdersCount++;
    totalRevenue += grandTotal;
    cart = [];
    renderCart();

    orderMessageEl.style.color = "#2ecc71";
    orderMessageEl.textContent = `✅ Buyurtma qabul qilindi! (${formatMoney(grandTotal)})`;
});

scrollCartBtn.addEventListener("click", () => {
    document.getElementById("billingPanel").scrollIntoView({ behavior: "smooth" });
});

function updateMenu() {
    const query = searchInput.value.toLowerCase().trim();

    const filtered = dishes.filter(dish => {
        const matchCat = selectedCategory === "all" || dish.category === selectedCategory;
        const matchText = dish.name.toLowerCase().includes(query) || dish.desc.toLowerCase().includes(query);
        return matchCat && matchText;
    });

    sectionTitle.textContent = `${getCategoryTitle()} (${filtered.length} ta taom)`;
    renderDishes(filtered);
}

function getCategoryTitle() {
    const activeBtn = document.querySelector(".cat-pill.active");
    return activeBtn ? activeBtn.textContent : "BESTSELLERS";
}

bottomButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        bottomButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedCategory = btn.getAttribute("data-category");
        updateMenu();
    });
});

topLinks.forEach(link => {
    link.addEventListener("click", () => {
        topLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        selectedCategory = link.getAttribute("data-filter");

        bottomButtons.forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-category") === selectedCategory);
        });

        updateMenu();
    });
});

searchInput.addEventListener("input", updateMenu);

// ADMIN PANEL (PAROL: 1234567890)
openAdminBtn.addEventListener("click", () => {
    adminPasswordInput.value = "";
    passError.textContent = "";
    passwordModal.classList.add("active");
    adminPasswordInput.focus();
});

closePassModal.addEventListener("click", () => {
    passwordModal.classList.remove("active");
});

function checkAdminPassword() {
    const entered = adminPasswordInput.value.trim();
    if (entered === ADMIN_PASS) {
        passwordModal.classList.remove("active");
        openAdminDashboard();
    } else {
        passError.textContent = "❌ Parol noto'g'ri! Qayta urinib ko'ring.";
    }
}

loginAdminBtn.addEventListener("click", checkAdminPassword);

adminPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkAdminPassword();
    }
});

closeAdminPanel.addEventListener("click", () => {
    adminPanelModal.classList.remove("active");
});

function openAdminDashboard() {
    renderAdminStats();
    renderAdminDishList();
    adminPanelModal.classList.add("active");
}

function renderAdminStats() {
    adminStats.innerHTML = `
        <div class="stat-card">
            <span>Jami taomlar</span>
            <strong>${dishes.length} ta</strong>
        </div>
        <div class="stat-card">
            <span>Buyurtmalar</span>
            <strong>${completedOrdersCount} ta</strong>
        </div>
        <div class="stat-card">
            <span>Tushum (10% xizmat bilan)</span>
            <strong>${formatMoney(totalRevenue)}</strong>
        </div>
    `;
}

function renderAdminDishList() {
    adminDishList.innerHTML = "";
    dishes.forEach((dish, idx) => {
        const row = document.createElement("div");
        row.className = "admin-dish-row";
        row.innerHTML = `
            <div>
                <strong>${dish.name}</strong> — <span style="color:#e0a449">${dish.price}</span>
                <small style="color:#9ba1a6"> (${dish.category})</small>
            </div>
            <button class="delete-dish-btn" onclick="deleteDish(${idx})">O'chirish</button>
        `;
        adminDishList.appendChild(row);
    });
}

function deleteDish(index) {
    dishes.splice(index, 1);
    renderAdminStats();
    renderAdminDishList();
    updateMenu();
}

addDishForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("newDishName").value.trim();
    const category = document.getElementById("newDishCategory").value;
    const rawPrice = Number(document.getElementById("newDishPrice").value);
    const tag = document.getElementById("newDishTag").value.trim().toUpperCase() || "YANGI";
    const image = document.getElementById("newDishImage").value.trim();
    const desc = document.getElementById("newDishDesc").value.trim();

    if (!name || !rawPrice || !image || !desc) return;

    dishes.unshift({
        name,
        category,
        tag,
        price: formatMoney(rawPrice),
        rating: "★★★★★",
        desc,
        image
    });

    addDishForm.reset();
    renderAdminStats();
    renderAdminDishList();
    updateMenu();
});

sectionTitle.textContent = `BESTSELLERS (${dishes.length} ta taom)`;
renderDishes(dishes);
renderCart();