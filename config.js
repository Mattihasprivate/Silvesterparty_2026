// Automatisch generiert vom Silvester Escape Studio (21.12.2026, 21:15:04)// Automatisch generiert vom Silvester Escape Studio (23.12.2026, 12:59:33)
window.ESCAPE_DEFAULT_ROOM_SWITCHES = [
    {
        "id": "room_eingang",
        "icon": "🚪",
        "name": "Eingangsbereich",
        "riddle": "Hier beginnt jeder Besuch und endet jede Party: Jacken hängen brav in Reih und Glied, Schuhe machen Feierabend – und wer draussen klingelt, hofft, dass genau hier die Tür aufgeht. Auf zu eurem nächsten Einsatzort!",
        "arrivalNote": "Versammelt euch kurz im Eingangsbereich und tippt auf Weiter!",
        "enabled": true
    },
    {
        "id": "room_cheminee",
        "icon": "🔥",
        "name": "Cheminéezimmer",
        "riddle": "Wo Holz leise knistert, wohlig-warme Stimmung in der Luft liegt und Flammen ganz sicher hinter Glas oder Stein tanzen – genau dort wartet eure nächste Silvester-Mission!",
        "arrivalNote": "Macht es euch im Cheminéezimmer kurz gemütlich und startet die nächste Station!",
        "enabled": true
    },
    {
        "id": "room_wohnzimmer",
        "icon": "🛋️",
        "name": "Wohnzimmer",
        "riddle": "Kein grosser Esstisch, kein Bett zum Schlafen – dafür weiche Polster zum Zurücklehnen, Plaudern und gemütlich Zusammenhocken. Macht euch auf den Weg in den gemütlichsten Raum des Hauses!",
        "arrivalNote": "Angekommen im Wohnzimmer – auf zur nächsten Etappe!",
        "enabled": true
    },
    {
        "id": "room_esszimmer",
        "icon": "🍽️",
        "name": "Esszimmer",
        "riddle": "Messer rechts, Gabel links, Gläser bereit zum Anstossen: Hier versammeln sich alle rund um eine grosse Tafel, sobald Teller klappern und feiner Duft durchs Haus zieht. Ab zum nächsten Rätsel!",
        "arrivalNote": "Versammelt euch rund ums Esszimmer und macht weiter!",
        "enabled": true
    },
    {
        "id": "room_badezimmer",
        "icon": "🚿",
        "name": "Eines der zwei Badezimmer",
        "riddle": "Spiegel an der Wand, Seife am Becken, Handtuch griffbereit – und zum Glück gibt es diesen Ort im Haus gleich DOPPELT! Sucht euch einfach das freie der beiden Zimmer aus (oder versammelt euch kurz vor der Tür).",
        "arrivalNote": "💡 Anti-Stau-Tipp: Ihr dürft frei zwischen beiden Badezimmern wählen!",
        "enabled": true
    },
    {
        "id": "room_partyzelt",
        "icon": "⛺",
        "name": "Partyzelt auf der Terrasse",
        "riddle": "Raus aus den festen Hauswänden, doch trotzdem geschützt unter einem Dach an der frischen Silvesterluft! Wo draussen gefeiert wird und der Nachthimmel zum Greifen nah ist, geht eure Mission weiter!",
        "arrivalNote": "Frische Silvesterluft im Partyzelt auf der Terrasse – los geht's!",
        "enabled": true
    },
    {
        "id": "room_fonduestuebli",
        "icon": "🧀",
        "name": "Fonduestübli",
        "riddle": "Hier dreht sich alles ums gemütliche Rühren, um lange Gabeln und den unwiderstehlichen Duft von geschmolzenem Schweizer Käse. Folgt der Nase in euer legendäres Schweizer Lieblings-Stübli!",
        "arrivalNote": "Willkommen im Fonduestübli – weiter geht's mit der Mission!",
        "enabled": true
    },
    {
        "id": "room_wintergarten",
        "icon": "🌿",
        "name": "Wintergarten",
        "riddle": "Drinnen warm und gemütlich, und doch von Glas umgeben, als sässe man mitten in der Natur – selbst wenn draussen die Dezembernacht friert. Spaziert ins helle Glashaus für eure nächste Etappe!",
        "arrivalNote": "Im hellen Wintergarten angekommen – startet die nächste Aufgabe!",
        "enabled": true
    }
];

window.ESCAPE_POOL_PRESETS = {
    "silvester2027": {
        "label": "🎆 Silvester 2026 ➔ 2027 (39 Stationen: 24 aktiv inkl. 7 Bewegung+Foto & 8 Haus-Ortswechsel)",
        "selectedIds": [
            "ny_k_emoji_kino",
            "ny_ch_baschi_baby",
            "ny_p_prost_selfie",
            "ny_sport_olympia26",
            "ny_m_flamingo",
            "ny_klatsch_dicaprio",
            "ny_k_mario_2026",
            "ny_m_bauch_kopf",
            "ny_kult_esc2026",
            "ny_p_kinder_grimasse",
            "ny_ch_jugendwort26",
            "ny_m_nase_ohr",
            "ny_klatsch_beckham",
            "ny_m_seiltanz",
            "ny_sport_wm2026",
            "ny_k_code_stern",
            "ny_m_fuss_sechs",
            "ny_sport_hockey26",
            "ny_2027_crans",
            "ny_m_uhr_spiegel",
            "ny_2027_finsternis",
            "ny_m_daumen_peace",
            "ny_k_handtuch",
            "ny_p_vorsatz_selfie"
        ],
        "tasks": [
            {
                "id": "ny_k_emoji_kino",
                "type": "riddle",
                "kidsSolo": true,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🦁 Emoji-Kino für die Kinder",
                "question": "Schaut euch diese 4 Emojis genau an:\n\n🦁   👑   🌅   🎶\n\nEin kleiner Löwenjunge namens Simba wächst auf und wird am Ende der stolze Herrscher über die Savanne.\n\nWie heisst dieser berühmte Film?",
                "inputPlaceholder": "Filmtitel eintippen...",
                "acceptedAnswers": [
                    "der könig der löwen",
                    "könig der löwen",
                    "der koenig der loewen",
                    "koenig der loewen",
                    "löwenkönig",
                    "loewenkoenig",
                    "lion king",
                    "the lion king"
                ],
                "praise": "BÄM! «Der König der Löwen» – super gemacht von den Kindern!",
                "correction": "Der gesuchte Film war natürlich «Der König der Löwen»!",
                "points": 15
            },
            {
                "id": "ny_ch_baschi_baby",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🍼 Schweizer Promi-Babyglück 2026",
                "question": "Im Schweizer Showbiz gab es 2026 gleich mehrfach Nachwuchs! Welcher berühmte Schweizer Mundart-Sänger wurde im April 2026 zusammen mit Alana Netzer Vater von Sohn Lennon Ron – und widmete ihm sofort den Song «Neus Läbe»?",
                "options": [
                    "Baschi",
                    "Bligg",
                    "Gölä",
                    "Luca Hänni"
                ],
                "correctAnswer": 0,
                "praise": "Volltreffer! Baschi feierte im April 2026 Babyglück und sang seinem Sohn gleich «Neus Läbe»!",
                "correction": "Es war Mundart-Star Baschi mit seinem Song «Neus Läbe»!",
                "points": 15
            },
            {
                "id": "ny_p_prost_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🤳 Selfie 1: Das Generationen-Prost auf 2027!",
                "question": "Schnappt euch Gläser, Becher oder Kinder-Rimuss, quetscht ALLE Teammitglieder auf EIN gemeinsames Frontkamera-Selfie und zeigt euer strahlendstes «Prost auf 2027!»-Lächeln!",
                "photoPrompt": "Alle im Team müssen aufs Selfie – tippt noch euren Silvester-Trinkspruch dazu!",
                "requireCaption": true,
                "praise": "Prost! Ein geniales Team-Selfie – direkt auf der Live-Silvester-Fotowand gespeichert!",
                "points": 20
            },
            {
                "id": "ny_sport_olympia26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "⛷️ Schweizer Olympia-Rekord in Milano Cortina 2026",
                "question": "Im Februar 2026 holte die Schweiz bei den Olympischen Winterspielen in Milano Cortina sagenhafte 23 Medaillen – neuer Schweizer Winterspiele-Rekord! Welcher junge Schweizer Ski-Abfahrer strahlte dort gleich mehrfach mit Olympiagold?",
                "options": [
                    "Franjo von Allmen",
                    "Beat Feuz",
                    "Didier Cuche",
                    "Carlo Janka"
                ],
                "correctAnswer": 0,
                "praise": "Goldrichtig! Franjo von Allmen war einer der ganz grossen Schweizer Helden von Milano Cortina 2026!",
                "correction": "Der junge Schweizer Gold-Abräumer in Milano Cortina 2026 war Franjo von Allmen!",
                "points": 15
            },
            {
                "id": "ny_k_mario_2026",
                "type": "quiz",
                "kidsSolo": true,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🌟 Kinder-Kinohit 2026 im Weltall",
                "question": "2026 stürmten Familien und Kinder die Kinos für einen riesigen Animations-Abenteuerfilm im Weltraum: Welcher weltberühmte Videospiel-Held mit roter Mütze und Schnauz flog im «... Galaxy Film» durchs All?",
                "options": [
                    "Super Mario",
                    "SpongeBob Schwammkopf",
                    "Sonic der Igel",
                    "Pikachu"
                ],
                "correctAnswer": 0,
                "praise": "Yahoo! «Der Super Mario Galaxy Film» war einer der grössten Kinder- und Familienhits 2026!",
                "correction": "Es war natürlich Super Mario im «Super Mario Galaxy Film»!",
                "points": 15
            },
            {
                "id": "ny_klatsch_dicaprio",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🥸 Virales Oscar-Meme 2026",
                "question": "Bei der 98. Oscar-Verleihung im März 2026 in Los Angeles sorgte Hollywood-Star Leonardo DiCaprio im Publikum plötzlich mit einem neuen Look für unzählige witzige Memes im Internet. Was trug er?",
                "options": [
                    "Einen auffälligen neuen Schnauzer",
                    "Eine knallpinke Skibrille auf dem roten Teppich",
                    "Eine goldene Ritterrüstung statt Smoking",
                    "Eine leuchtende grüne Neon-Perücke"
                ],
                "correctAnswer": 0,
                "praise": "Haha, genau! DiCaprios neuer Schnauzer ging bei den Oscars 2026 sofort viral!",
                "correction": "Leonardo DiCaprio sorgte 2026 mit einem markanten neuen Schnauzer für die Meme-Welle des Abends!",
                "points": 15
            },
            {
                "id": "ny_kult_esc2026",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🎤 70. Eurovision Song Contest 2026 in Wien",
                "question": "Im Mai 2026 stieg in Wien das grosse 70. ESC-Jubiläum. Welches Land überraschte ganz Europa mit Sängerin Dara und dem Song «Bangaranga» – und feierte damit den allerersten ESC-Sieg seiner Geschichte?",
                "options": [
                    "Bulgarien",
                    "Schweden",
                    "Italien",
                    "Irland"
                ],
                "correctAnswer": 0,
                "praise": "Richtig! Dara holte für Bulgarien mit 516 Punkten den historischen ersten ESC-Titel!",
                "correction": "Bulgarien gewann 2026 in Wien mit Dara und «Bangaranga» zum allerersten Mal den ESC!",
                "points": 15
            },
            {
                "id": "ny_p_kinder_grimasse",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": true,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "😜 Kinder-Regie-Selfie 2: Die Mega-Grimasse!",
                "question": "Jetzt übernehmen die Kinder das Kommando über die Handykamera! Alle Jugendlichen und Erwachsenen im Team müssen auf Kommando der Kinder ihre absolut verrückteste Silvester-Grimasse ziehen – und die Kinder schiessen das gemeinsame Selfie!",
                "photoPrompt": "Alle Zungen raus, Augen schielen oder Backen aufblasen – Klick!",
                "requireCaption": true,
                "praise": "Legendär! Dieses Grimassen-Selfie wird das Highlight auf der Silvester-Fotowand!",
                "points": 20
            },
            {
                "id": "ny_ch_jugendwort26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🗣️ Schweizer Jugendwort des Jahres 2026",
                "question": "Perfekt für Jugendliche & Erwachsene zum Diskutieren: Welcher trockene Mundart-Spruch wurde 2026 in der Deutschschweiz zum offiziellen Jugendwort des Jahres gewählt – als kurze Antwort im Sinne von «Das würde mich nerven»?",
                "options": [
                    "«würd mi»",
                    "«mega gschmeidig»",
                    "«voll uf Zack»",
                    "«super locker»"
                ],
                "correctAnswer": 0,
                "praise": "Peak! «würd mi» holte 2026 den Titel vor «nöd so deep» und «peak»!",
                "correction": "Das offizielle Deutschschweizer Jugendwort 2026 lautete ganz kurz und trocken: «würd mi»!",
                "points": 15
            },
            {
                "id": "ny_klatsch_beckham",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "📰 Promi-Klatsch & Familien-Drama 2026",
                "question": "In den Klatschspalten rund um die Welt gab es 2026 ein riesiges Boulevard-Thema: Welche berühmte britische Promi-Familie sorgte wochenlang für Schlagzeilen wegen eines öffentlichen Familienstreits rund um den ältesten Sohn Brooklyn?",
                "options": [
                    "Familie Beckham",
                    "Familie Clooney",
                    "Familie Bieber",
                    "Familie Federer"
                ],
                "correctAnswer": 0,
                "praise": "Klatsch-Profis! Der Familienzwist im Hause Beckham rund um Sohn Brooklyn füllte 2026 alle Magazine!",
                "correction": "Es ging 2026 um die weltberühmte Familie Beckham und Sohn Brooklyn!",
                "points": 15
            },
            {
                "id": "ny_kult_spotify26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🎧 Spotify-Jahrescharts Schweiz 2026",
                "question": "Welcher lateinamerikanische Weltstar dominierte 2026 die Schweizer Spotify-Charts nach Belieben und schnappte sich mit dem Hit «DtMF» Platz 1 der meistgestreamten Songs der Schweiz?",
                "options": [
                    "Bad Bunny",
                    "Ed Sheeran",
                    "Robbie Williams",
                    "Helene Fischer"
                ],
                "correctAnswer": 0,
                "praise": "Musik-Kenner! Bad Bunny holte sich 2026 sowohl Song #1 («DtMF») als auch Album #1 in der Schweiz!",
                "correction": "Bad Bunny war 2026 mit «DtMF» die klare Nummer 1 der Schweizer Spotify-Jahrescharts!",
                "points": 15
            },
            {
                "id": "ny_p_klatsch_cover",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "📸 Foto 3: Euer Promi-Klatsch-Cover 2027!",
                "question": "Stellt als Team ein dramatisches Schweizer Promi-Magazin-Titelbild nach: Schock-Blick, Paparazzi-Pose, rote-Teppich-Glamour oder heimliches Getuschel!\n\nSchreibt eure lustigste erfundene Klatsch-Schlagzeile für 2027 in die Bildunterschrift!",
                "photoPrompt": "Drückt auf den Auslöser & erfindet eine legendäre Boulevard-Schlagzeile!",
                "requireCaption": true,
                "praise": "Exklusiv-Story im Kasten! Die Paparazzi auf der Fotowand rasten aus!",
                "points": 20
            },
            {
                "id": "ny_sport_wm2026",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "⚽ Fussball-WM 2026 in USA, Kanada & Mexiko",
                "question": "Die erste Fussball-WM mit 48 Teams brachte der Schweizer Nati einen starken Viertelfinal-Einzug! Doch wer gewann das dramatische Finale in New York gegen Titelverteidiger Argentinien mit 1:0 nach Verlängerung?",
                "options": [
                    "Spanien",
                    "Brasilien",
                    "Frankreich",
                    "England"
                ],
                "correctAnswer": 0,
                "praise": "Olé! Spanien holte sich im Juli 2026 gegen Argentinien seinen zweiten Weltmeistertitel!",
                "correction": "Spanien besiegte Argentinien nach Verlängerung und wurde Fussball-Weltmeister 2026!",
                "points": 15
            },
            {
                "id": "ny_k_code_stern",
                "type": "riddle",
                "kidsSolo": true,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "⭐ Kinder-Geheimcode aus 5 Wörtern",
                "question": "Nehmt von jeder Antwort immer nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein 5-Buchstaben-Wort:\n\n1. Tier ohne Beine, das «Ssssss» zischt\n2. Grosse orange-schwarz gestreifte Raubkatze\n3. Riesiges graues Landtier mit langem Rüssel\n4. Bunter Bogen am Himmel nach Sonne und Regen\n5. Grosses graues Tier mit Horn auf der Nase\n\nWelches leuchtende Wort entsteht?",
                "inputPlaceholder": "Lösungswort eintippen...",
                "acceptedAnswers": [
                    "stern",
                    "der stern",
                    "ein stern"
                ],
                "praise": "Super gelöst! Schlange – Tiger – Elefant – Regenbogen – Nashorn ergibt STERN!",
                "correction": "Die Anfangsbuchstaben von Schlange, Tiger, Elefant, Regenbogen und Nashorn ergeben STERN!",
                "points": 20
            },
            {
                "id": "ny_sport_hockey26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🏒 Heim-Eishockey-WM 2026 in Zürich & Fribourg",
                "question": "Im Mai 2026 bebten die Stadien in Zürich und Fribourg: Die Schweizer Eishockey-Nati gewann bei ihrer Heim-WM nach einem Krimi gegen Finnland Silber – und schaffte direkt danach trotzdem eine historische Premiere. Welche?",
                "options": [
                    "Die Schweiz übernahm erstmals in ihrer Geschichte Platz 1 der Eishockey-Weltrangliste",
                    "Das Turnier wurde als erstes Spiel überhaupt auf echtem See-Eis beendet",
                    "Die Nati erhielt automatisch ein Freilos direkt für den WM-Final 2027",
                    "Der Spielpuck wurde nach dem Finale im Zürcher Zoo ausgestellt"
                ],
                "correctAnswer": 0,
                "praise": "Hopp Schwiiz! Dank drei WM-Finals in Folge kletterte die Schweiz 2026 erstmals auf Weltranglisten-Platz 1!",
                "correction": "Trotz knapper Final-Niederlage übernahm die Schweiz nach der Heim-WM erstmals Platz 1 der IIHF-Weltrangliste!",
                "points": 15
            },
            {
                "id": "ny_p_olympia_jubel",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🏅 Foto 4: Goldmedaillen-Siegerehrung!",
                "question": "Jetzt wird gejubelt wie bei den 23 Schweizer Olympia-Medaillen 2026! Eine Person aus eurem Team stellt sich aufs «Gold-Podest» – zum Beispiel ein Kissen, Hocker oder eine Treppenstufe – und beisst in eine imaginäre Medaille, während alle anderen wie Fans im Zielraum toben!",
                "photoPrompt": "Kissen oder Stufe suchen, Gold-Pose einnehmen und Jubel-Foto knipsen!",
                "requireCaption": true,
                "praise": "Goldmedaille in der B-Note! Direkt auf eure Live-Silvester-Fotowand hochgeladen!",
                "points": 20
            },
            {
                "id": "ny_ch_hochzeit_ski",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "💍 Schweizer Ski-Traumhochzeit 2026",
                "question": "Nach ihrem Rücktritt vom Spitzensport feierte eine bekannte Schweizer Ski-Abfahrerin im Oktober 2026 ihre Traumhochzeit vor herrlicher Bergkulisse – mit zahlreichen Ski-Kolleginnen wie Michelle Gisin unter den Gästen. Wer gab das Ja-Wort?",
                "options": [
                    "Joana Hählen",
                    "Wendy Holdener",
                    "Corinne Suter",
                    "Camille Rast"
                ],
                "correctAnswer": 0,
                "praise": "Romantisch & gewusst! Joana Hählen feierte im Oktober 2026 ihre Berg-Traumhochzeit!",
                "correction": "Es war die ehemalige Schweizer Ski-Abfahrerin Joana Hählen!",
                "points": 15
            },
            {
                "id": "ny_r_code_prost",
                "type": "riddle",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🔐 Der 5-Buchstaben-Jahresrückblick-Code",
                "question": "Kombiniert gemeinsam aus allen Generationen! Nehmt jeweils nur den ALLERERSTEN Buchstaben jeder Antwort:\n\n1. US-Rocksängerin, die 2026 überraschend ihre Trennung von Carey Hart bekannt gab\n2. Steigt an Silvester um Mitternacht bunt leuchtend in den Nachthimmel\n3. Berühmte goldene Film-Trophäe, die im März 2026 zum 98. Mal verliehen wurde\n4. Land, das im Juli 2026 die Fussball-Weltmeisterschaft gewann\n5. Kurzvideo-App für vertikale Handy-Clips mit schwarzem Musiknoten-Logo\n\nWelcher klassische Silvester-Ruf entsteht?",
                "inputPlaceholder": "5-Buchstaben-Ruf eingeben...",
                "acceptedAnswers": [
                    "prost",
                    "prost!"
                ],
                "praise": "PROST! Pink – Rakete – Oscar – Spanien – TikTok! Perfekt kombiniert!",
                "correction": "Die Anfangsbuchstaben von Pink, Rakete, Oscar, Spanien und TikTok ergeben PROST!",
                "points": 20
            },
            {
                "id": "ny_2027_crans",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🎿 Schweizer Sport-Megahighlight im Februar 2027",
                "question": "Schon in wenigen Wochen wartet das grösste Winter-Heimfest des Jahres 2027! Genau 40 Jahre nach dem legendären Skifest von 1987 kehren die Alpinen Ski-Weltmeisterschaften im Februar 2027 ins Wallis zurück. In welchem Ort steigen die Rennen?",
                "options": [
                    "Crans-Montana",
                    "St. Moritz",
                    "Wengen",
                    "Adelboden"
                ],
                "correctAnswer": 0,
                "praise": "Heimspiel! Vom 1. bis 14. Februar 2027 wird Crans-Montana zum Mittelpunkt der Skiwelt!",
                "correction": "Die Alpine Ski-WM 2027 findet im Februar im Walliser Ferienort Crans-Montana statt!",
                "points": 15
            },
            {
                "id": "ny_p_kinder_rakete",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": true,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🚀 Kinder-Regie-Foto 5: Die menschliche Silvester-Rakete!",
                "question": "Noch einmal Kinder-Power! Die Kinder im Team dirigieren alle Jugendlichen & Erwachsenen so, dass euer ganzes Team zusammen wie eine startende Silvester-Rakete oder ein explodierendes Feuerwerk aussieht – alle Arme hoch in die Luft und Foto schiessen!",
                "photoPrompt": "3 – 2 – 1 – Zündung! Knipst eure menschliche Silvester-Rakete!",
                "requireCaption": true,
                "praise": "WOOOSH! Was für ein Feuerwerk – ab auf die Silvester-Fotowand damit!",
                "points": 20
            },
            {
                "id": "ny_2027_sternzeichen",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🏮 Chinesisches Horoskop für 2027",
                "question": "Am 6. Februar 2027 endet im chinesischen Kalender das rasante Jahr des Feuer-Pferdes. Welches Tier prägt laut chinesischem Tierkreis das neue Jahr 2027 – und steht für Kreativität, Harmonie und Zusammenhalt?",
                "options": [
                    "Die Feuer-Ziege (auch Schaf genannt)",
                    "Der Wasser-Drache",
                    "Der Gold-Tiger",
                    "Der Metall-Hase"
                ],
                "correctAnswer": 0,
                "praise": "Stark! 2027 ist das chinesische Jahr der Feuer-Ziege – beste Aussichten für Zusammenhalt!",
                "correction": "Ab dem 6. Februar 2027 beginnt im chinesischen Kalender das Jahr der Feuer-Ziege!",
                "points": 15
            },
            {
                "id": "ny_2027_finsternis",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🌑 Jahrhundert-Spektakel am Himmel im August 2027",
                "question": "Rot im Kalender für den 2. August 2027 anstreichen! Auf welches aussergewöhnliche Naturschauspiel freuen sich Sternenfans, das Südspanien und Ägypten für über 6 Minuten verdunkelt und auch in der Schweiz partiell sichtbar ist?",
                "options": [
                    "Eine spektakuläre totale Sonnenfinsternis",
                    "Ein rosafarbener Vollmond, der drei ganze Tage nicht untergeht",
                    "Die Rückkehr des Halleyschen Kometen dicht über den Alpen",
                    "Ein weltweiter Schneesturm mitten im Hochsommer"
                ],
                "correctAnswer": 0,
                "praise": "Astronomie-Profis! Am 2. August 2027 erwartet uns eine der längsten Sonnenfinsternisse dieses Jahrhunderts!",
                "correction": "Am 2. August 2027 findet eine beeindruckende Sonnenfinsternis statt!",
                "points": 15
            },
            {
                "id": "ny_k_handtuch",
                "type": "brainteaser",
                "answerMode": "choice",
                "kidsSolo": true,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🛁 Kinder-Scherzrätsel ohne Hilfe",
                "question": "Ein geniales Rätsel, bei dem Kinder oft viel schneller schalten als die Erwachsenen:\n\nWas wird immer nasser, je mehr es trocknet?",
                "options": [
                    "Ein Handtuch",
                    "Ein Regenschirm",
                    "Ein Goldfisch",
                    "Eine Regenwolke"
                ],
                "correctAnswer": 0,
                "praise": "Haha, genau! Je mehr ein Handtuch abtrocknet, desto nasser wird es selbst!",
                "correction": "Ganz klar: Ein Handtuch wird umso nasser, je mehr es abtrocknet!",
                "points": 15
            },
            {
                "id": "ny_p_vorsatz_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🤳 Selfie 6: Euer Neujahrs-Vorsatz für 2027!",
                "question": "Finale Selfie-Mission vor der Zeitkapsel! Schnappt euch einen witzigen Gegenstand aus der Party-Umgebung, macht ein letztes strahlendes Team-Selfie damit und verratet in der Bildunterschrift euren ehrlichsten oder lustigsten Neujahrs-Vorsatz für 2027!",
                "photoPrompt": "Alle Köpfe zusammenstecken, Gegenstand hochhalten & Vorsatz eintippen!",
                "requireCaption": true,
                "praise": "Unvergesslich! Alle 6 Foto- & Selfie-Erinnerungen sind gesichert – jetzt ab zur Zeitkapsel 2027!",
                "points": 20
            },
            {
                "id": "ny_r_anagramm_feuerwerk",
                "type": "riddle",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🎆 Verdrehter Mitternachts-Code",
                "question": "Ein Silvester-Zauber hat alle Buchstaben dieses klassischen Neujahrs-Wortes wild durcheinandergewürfelt:\n\nK  –  U  –  R  –  E  –  W  –  E  –  F  –  R  –  E\n\nSetzt alle Buchstaben wieder richtig zusammen – welches Wort erleuchtet die Nacht?",
                "inputPlaceholder": "Lösungswort eingeben...",
                "acceptedAnswers": [
                    "feuerwerk",
                    "das feuerwerk",
                    "ein feuerwerk"
                ],
                "praise": "BOOM! FEUERWERK blitzschnell entwirrt!",
                "correction": "Alle Buchstaben richtig geordnet ergeben: FEUERWERK!",
                "points": 20
            },
            {
                "id": "ny_k_wombat",
                "type": "quiz",
                "kidsSolo": true,
                "stage": "Bonus-Silvester-Deck",
                "title": "🐾 Verrückter Kinder-Tier-Funfact",
                "question": "Unglaublich, aber 100 % echt: Welches knuffige Tier in Australien macht tatsächlich würfelförmige Häufchen, damit sie nicht den Hügel hinunterrollen?",
                "options": [
                    "Der Wombat",
                    "Der Pinguin",
                    "Das Känguru",
                    "Der Koala"
                ],
                "correctAnswer": 0,
                "praise": "Haha, stimmt wirklich! Der Wombat ist das einzige bekannte Tier mit Würfel-Häufchen!",
                "correction": "Kein Scherz: Der australische Wombat macht wirklich würfelförmige Häufchen!",
                "points": 15
            },
            {
                "id": "ny_2027_esc2027",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🎶 ESC 2027 am Schwarzen Meer",
                "question": "Nach Bulgariens Überraschungssieg 2026 findet der ESC im Mai 2027 am Schwarzen Meer statt – aber NICHT in der Hauptstadt Sofia! Welche bulgarische Hafenstadt erhielt den Zuschlag?",
                "options": [
                    "Burgas",
                    "Varna",
                    "Plovdiv",
                    "Dubrovnik"
                ],
                "correctAnswer": 0,
                "praise": "Top informiert! Im Mai 2027 steigt das ESC-Finale in der Arena Burgas!",
                "correction": "Die Hafenstadt Burgas am Schwarzen Meer richtet den ESC 2027 aus!",
                "points": 15
            },
            {
                "id": "ny_2027_bundespraes",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🇨🇭 Neuer Schweizer Bundespräsident 2027",
                "question": "Neben den National- und Ständeratswahlen im Oktober 2027 gibt es ab dem 1. Januar 2027 auch einen neuen Schweizer Bundespräsidenten unter dem Motto «Brücken bauen». Wer übernimmt das Amt?",
                "options": [
                    "Ignazio Cassis",
                    "Albert Rösti",
                    "Guy Parmelin",
                    "Beat Jans"
                ],
                "correctAnswer": 0,
                "praise": "Politik-Ass! Bundesrat Ignazio Cassis ist 2027 Schweizer Bundespräsident!",
                "correction": "Ignazio Cassis übernimmt ab dem 1. Januar 2027 das Bundespräsidium!",
                "points": 15
            },
            {
                "id": "ny_sport_awards26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🏆 Schweizer Sports Awards am 3. Januar 2027",
                "question": "Schon in wenigen Tagen am 3. Januar 2027 werden auf SRF die «Sports Awards 2026» verliehen! Welcher überraschende Schweizer Fussballclub ist neben der Fussball- und der Eishockey-Nati als «Team des Jahres» nominiert?",
                "options": [
                    "FC Thun",
                    "FC Aarau",
                    "FC Vaduz",
                    "FC Schaffhausen"
                ],
                "correctAnswer": 0,
                "praise": "Volltreffer! Der FC Thun steht neben den beiden Nationalteams zur Wahl!",
                "correction": "Der FC Thun wurde als «Team des Jahres 2026» nominiert!",
                "points": 15
            },
            {
                "id": "ny_kult_spiderman26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕷️ Kino-Kassenmagnet Nr. 1 im Jahr 2026",
                "question": "Welcher Superheld schwang sich 2026 mit seinem neuen Kinofilm «Brand New Day» weltweit unangefochten auf Platz 1 der Kino-Jahrescharts?",
                "options": [
                    "Spider-Man",
                    "Batman",
                    "Superman",
                    "Iron Man"
                ],
                "correctAnswer": 0,
                "praise": "Bingo! «Spider-Man: Brand New Day» war der erfolgreichste Blockbuster 2026!",
                "correction": "Spider-Man landete 2026 mit «Brand New Day» auf Platz 1 der weltweiten Kinocharts!",
                "points": 15
            },
            {
                "id": "ny_p_vip_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕶️ Bonus-Selfie 7: Das VIP-Nachbarteam-Selfie!",
                "question": "Schnappt euch kurz die Gastgeberin, den Gastgeber oder zwei Leute aus einem ANDEREN Team und macht ein gemeinsames Silvester-Friedens-Selfie!",
                "photoPrompt": "Kurz die Konkurrenz schnappen & gemeinsam lächeln!",
                "requireCaption": true,
                "praise": "Fairplay & Mega-Selfie für die Fotowand!",
                "points": 20
            },
            {
                "id": "ny_p_dance_freeze",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕺 Bonus-Foto 8: Eingefrorene Tanzfläche!",
                "question": "Alle in eurem Team frieren gleichzeitig mitten in ihrem wildesten Silvester-Dance-Move ein – je verrückter die Pose, desto besser fürs Foto!",
                "photoPrompt": "Alle gleichzeitig einfrieren – und Klick!",
                "requireCaption": true,
                "praise": "Reif für die Silvester-Disco-Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_flamingo",
                "type": "movement",
                "cameraMode": "environment",
                "timerSeconds": 10,
                "movementFocus": "Gleichgewicht",
                "kidsSolo": true,
                "stage": "Bewegung & Balance: Gleichgewicht",
                "title": "🦩 Bewegung 1: Der Silvester-Flamingo",
                "question": "Alle im Team stellen sich gleichzeitig auf EIN Bein, strecken die Arme zur Seite aus und schliessen für 10 Sekunden die Augen! Zählt gemeinsam laut wie beim Silvester-Countdown rückwärts von 10 bis 0 (wer wackelt, darf kurz antippen und gleich weiterbalancieren).\n\n📸 Bestätigt euren Flamingo-Stand mit einem gemeinsamen Beweisfoto für die Live-Fotowand!",
                "photoPrompt": "Alle auf einem Bein – Beweisfoto knipsen & hochladen!",
                "requireCaption": false,
                "defaultCaption": "🦩 Silvester-Flamingo 10 Sekunden gehalten!",
                "praise": "Spitzen-Balance! Euer Flamingo-Beweisfoto landet sofort live auf der Silvester-Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_bauch_kopf",
                "type": "movement",
                "cameraMode": "user",
                "timerSeconds": 15,
                "movementFocus": "Koordination",
                "kidsSolo": false,
                "stage": "Bewegung & Balance: Koordination",
                "title": "✋ Bewegung 2: Bauch reiben, Kopf klopfen – WECHSEL!",
                "question": "Der ultimative Gehirn-Knoten für alle Generationen: Alle kreisen mit der RECHTEN Hand sanft über den Bauch und klopfen gleichzeitig mit der LINKEN Hand locker auf den Kopf. Nach 5 Sekunden ruft jemand «WECHSEL!» – jetzt kreist die linke Hand am Bauch und die rechte klopft am Kopf!\n\n🤳 Knipst während eurer Bauch-Kopf-Pose ein witziges Beweis-Selfie!",
                "photoPrompt": "Eine Hand am Bauch, eine Hand am Kopf – Klick fürs Beweisfoto!",
                "requireCaption": false,
                "defaultCaption": "✋ Bauch reiben & Kopf klopfen gemeistert!",
                "praise": "Gehirn-Sync bestanden! Euer Bauch-Kopf-Beweisfoto ist auf der Live-Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_nase_ohr",
                "type": "movement",
                "cameraMode": "user",
                "timerSeconds": 20,
                "movementFocus": "Überkreuz-Koordination",
                "kidsSolo": true,
                "stage": "Bewegung & Balance: Kinder-Power",
                "title": "👃👂 Bewegung 3: Der Blitz-Nasen-Ohr-Wechsel",
                "question": "Hier schlagen Kinder oft die Erwachsenen! Die RECHTE Hand fasst an die Nasenspitze, die LINKE Hand greift überkreuz ans rechte Ohrläppchen. Auf «KLATSCH!» klatschen alle einmal und wechseln blitzschnell auf die Gegenseite (links Nase, rechts linkes Ohr). Schafft euer Team 5 saubere Wechsel?\n\n🤳 Haltet am Schluss alle die Überkreuz-Nasen-Ohr-Pose für euer Beweis-Selfie!",
                "photoPrompt": "Alle Finger überkreuz an Nase & Ohr – lächeln & Beweisfoto hochladen!",
                "requireCaption": false,
                "defaultCaption": "👃👂 5 Blitz-Nasen-Ohr-Wechsel geschafft!",
                "praise": "Blitzschnelle Koordination! Euer Nasen-Ohr-Beweisfoto ist live auf der Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_seiltanz",
                "type": "movement",
                "cameraMode": "environment",
                "timerSeconds": 20,
                "movementFocus": "Dynamisches Gleichgewicht",
                "kidsSolo": false,
                "stage": "Bewegung & Balance: Zirkus-Linie",
                "title": "🎪 Bewegung 4: Der Seiltanz ins Jahr 2027",
                "question": "Stellt euch eine kerzengerade, unsichtbare Seiltänzer-Linie am Boden vor. Jedes Teammitglied balanciert 8 Schritte vorwärts – immer die Ferse genau direkt vor die Zehenspitzen des anderen Fusses setzen – und hält am Ende 3 Sekunden lang die stolze Zirkus-Schluss-Pose! (Profis wagen noch 3 Schritte rückwärts.)\n\n📸 Haltet eure Seiltänzer-Balance als Beweisfoto fest!",
                "photoPrompt": "Ferse vor Zehenspitze, Arme ausgebreitet – Beweisfoto knipsen!",
                "requireCaption": false,
                "defaultCaption": "🎪 Seiltanz ins Jahr 2027 ohne Absturz!",
                "praise": "Applaus in der Manege! Euer Seiltanz-Beweisfoto ist live auf der Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_fuss_sechs",
                "type": "movement",
                "cameraMode": "environment",
                "timerSeconds": 15,
                "movementFocus": "Hand-Fuss-Koordination",
                "kidsSolo": false,
                "stage": "Bewegung & Balance: Gehirn-Trick",
                "title": "🌀 Bewegung 5: Der unmögliche Fuss-&-Finger-Trick",
                "question": "Probiert diesen legendären Koordinations-Streich: Hebt im Stehen (leichtes Abstützen erlaubt) oder Sitzen den RECHTEN Fuss leicht an und malt damit Kreise im Uhrzeigersinn in die Luft. Zeichnet jetzt gleichzeitig mit dem RECHTEN Zeigefinger eine grosse «6» in die Luft! Probiert es alle 15 Sekunden lang – schafft es jemand ohne Richtungswechsel?\n\n📸 Macht ein witziges Beweisfoto in voller Fuss-&-Finger-Aktion!",
                "photoPrompt": "Rechten Fuss leicht anheben, Finger in die Luft – Beweisfoto knipsen!",
                "requireCaption": false,
                "defaultCaption": "🌀 Fuss-Kreis & Finger-6 getestet!",
                "praise": "Haha, genialer Gehirn-Knoten! Euer Aktions-Beweisfoto ist auf der Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_uhr_spiegel",
                "type": "movement",
                "cameraMode": "environment",
                "timerSeconds": 15,
                "movementFocus": "Team-Balance & Spiegelung",
                "kidsSolo": false,
                "stage": "Bewegung & Balance: Team-Sync",
                "title": "🕰️ Bewegung 6: Die menschliche Mitternachts-Uhr",
                "question": "Stellt euch im Team gegenüber auf Zehenspitzen (oder in leicht versetztem Stand). Eine Person führt 15 Sekunden lang langsame, grosse «Uhrzeiger-Bewegungen» mit beiden Armen vor (12 Uhr, Viertel vor, grosse Kreise) – alle anderen spiegeln jede Bewegung möglichst exakt und zeitgleich ohne umzukippen!\n\n📸 Friert am Ende gemeinsam auf «5 vor 12» für euer Beweisfoto ein!",
                "photoPrompt": "Alle Arme als synchrone Uhrzeiger auf Zehenspitzen – Klick!",
                "requireCaption": false,
                "defaultCaption": "🕰️ Synchrone Mitternachts-Uhr auf Zehenspitzen!",
                "praise": "Auf die Sekunde synchron! Euer Uhrzeiger-Beweisfoto glänzt auf der Fotowand!",
                "points": 20
            },
            {
                "id": "ny_m_daumen_peace",
                "type": "movement",
                "cameraMode": "user",
                "timerSeconds": 15,
                "movementFocus": "Fein-Koordination",
                "kidsSolo": false,
                "stage": "Bewegung & Balance: Finger-Sync",
                "title": "👍✌️ Bewegung 7: Daumen-Peace-Fingerwechsel",
                "question": "Beide Hände vor den Körper: Die LINKE Hand zeigt «Daumen hoch» 👍, die RECHTE Hand zeigt das «Peace-Zeichen» ✌️. Zählt im ruhigen Takt «1 – 2 – WECHSEL!» und tauscht beide Handzeichen blitzschnell gleichzeitig (links ✌️, rechts 👍). Schafft euer Team gemeinsam 6 saubere Wechsel im Takt?\n\n🤳 Zeigt danach alle gleichzeitig Daumen & Peace in die Kamera für euer Beweis-Selfie!",
                "photoPrompt": "Eine Hand Daumen hoch 👍, eine Hand Peace ✌️ – Beweis-Selfie knipsen!",
                "requireCaption": false,
                "defaultCaption": "👍✌️ 6 Daumen-Peace-Wechsel im Takt geschafft!",
                "praise": "Finger-Profis! Alle 7 Bewegungs-Challenges gemeistert – Beweisfoto ist live!",
                "points": 20
            }
        ]
    }
};

window.ESCAPE_DEFAULT_CONFIG = {
    "configUpdatedAt": 1798027173014,
    "silvesterV2Applied": true,
    "activePoolPreset": "silvester2027",
    "gameTitle": "Operation Countdown 2027",
    "gameSubtitle": "Willkommen zur Silvesterparty 2026 ➔ 2027!\nUnsere Neujahrs-Zeitkapsel hat sich verriegelt: Knackt im Team in max. 45 Minuten 24 Stationen rund um den Jahresrückblick 2026, den Ausblick auf 2027, witzige Selfies & spezielle Kinder-Missionen!",
    "youngerGuestsNote": "🌟 Hinweis für Familien & Kinder: Im Spiel warten 6 speziell markierte «KINDER-MISSIONEN» – gebt dort unbedingt das Handy den Kindern, sie lösen diese ganz ohne Hilfe! Bei den 2026/2027-Fragen kombiniert ihr alle Generationen zusammen.",
    "birthdayName": "Silvester-Crew",
    "birthdayAge": 2027,
    "maxTimeMinutes": 45,
    "minGroupSize": 2,
    "maxGroupSize": 5,
    "passingPercentage": 70,
    "allowSkipAfterTries": 4,
    "supabaseUrl": "https://jxosfkupujlselogascj.supabase.co",
    "supabaseAnonKey": "sb_publishable_Hdmn0Prg5AO66K-Dys8k8A_M02FeDNm",
    "supabaseBucket": "silvester-photos",
    "supabaseConfigId": "silvester-2026-2027",
    "ntfyTopic": "silvester-countdown-2027",
    "ntfyEnabled": false,
    "treasure": {
        "style": "vault",
        "vaultCode": "2027",
        "title": "🎆 Zeitkapsel 2027 erfolgreich geknackt!",
        "storyMessage": "Grandiose Teamleistung, «{team}»! Ob Kinder, Jugendliche oder Erwachsene – ihr habt 2026 gemeinsam gemeistert, geniale Silvester-Selfies für die Fotowand geliefert und das Tor ins Jahr 2027 aufgestossen!",
        "imageUrl": "",
        "imageCaption": "Offizielle Silvester-Helden 2026 ➔ 2027!"
    },
    "reward": {
        "badgeText": "🥂 OFFIZIELLER SILVESTER-GEWINNERPASS 2027",
        "title": "🎁 Eure Team-Belohnung: Mitternachts-Schatzbox & Kinder-Überraschung!",
        "description": "Zeigt diesen freigeschalteten Bildschirm als komplettes Team beim Gastgeber vor!\n\nAuf euer Team warten:\n• 🥂 Neujahrs-Anstossen & sofortiger Musikwunsch für die Party-Playlist\n• 🎇 Für alle Kinder im Team: Griff in die Silvester-Überraschungsbox & Wunderkerzen\n• 📸 Eure besten Selfies gleich gross auf der Live-Fotowand!",
        "redeemCode": "PROST-2027-CREW",
        "pickupHint": "📍 Einlöse-Ort: Meldet euch gemeinsam beim Gastgeber mit dem Codewort «Happy 2027!»",
        "imageUrl": "",
        "imageCaption": "",
        "consolationTitle": "✨ Stark durchs Jahr 2026 gerätselt!",
        "consolationText": "Für alle 4 Zeitkapsel-Ziffern hat es ganz knapp nicht gereicht – aber eure genialen Silvester-Selfies auf der Fotowand sind unbezahlbar! Holt euch trotzdem eine kleine Überraschung beim Gastgeber ab."
    },
    "selectedTaskIds": [
        "ny_k_emoji_kino",
        "ny_ch_baschi_baby",
        "ny_p_prost_selfie",
        "ny_sport_olympia26",
        "ny_k_mario_2026",
        "ny_klatsch_dicaprio",
        "ny_kult_esc2026",
        "ny_p_kinder_grimasse",
        "ny_ch_jugendwort26",
        "ny_klatsch_beckham",
        "ny_kult_spotify26",
        "ny_p_klatsch_cover",
        "ny_sport_wm2026",
        "ny_k_code_stern",
        "ny_sport_hockey26",
        "ny_p_olympia_jubel",
        "ny_ch_hochzeit_ski",
        "ny_r_code_prost",
        "ny_2027_crans",
        "ny_p_kinder_rakete",
        "ny_2027_sternzeichen",
        "ny_2027_finsternis",
        "ny_k_handtuch",
        "ny_p_vorsatz_selfie"
    ],
    "roomSwitches": {
        "enabled": true,
        "randomizeOrderPerTeam": true,
        "rooms": [
            {
                "id": "room_eingang",
                "icon": "🚪",
                "name": "Eingangsbereich",
                "riddle": "Hier beginnt jeder Besuch und endet jede Party: Jacken hängen brav in Reih und Glied, Schuhe machen Feierabend – und wer draussen klingelt, hofft, dass genau hier die Tür aufgeht. Auf zu eurem nächsten Einsatzort!",
                "arrivalNote": "Versammelt euch kurz im Eingangsbereich und tippt auf Weiter!",
                "enabled": true
            },
            {
                "id": "room_cheminee",
                "icon": "🔥",
                "name": "Cheminéezimmer",
                "riddle": "Wo Holz leise knistert, wohlig-warme Stimmung in der Luft liegt und Flammen ganz sicher hinter Glas oder Stein tanzen – genau dort wartet eure nächste Silvester-Mission!",
                "arrivalNote": "Macht es euch im Cheminéezimmer kurz gemütlich und startet die nächste Station!",
                "enabled": true
            },
            {
                "id": "room_wohnzimmer",
                "icon": "🛋️",
                "name": "Wohnzimmer",
                "riddle": "Kein grosser Esstisch, kein Bett zum Schlafen – dafür weiche Polster zum Zurücklehnen, Plaudern und gemütlich Zusammenhocken. Macht euch auf den Weg in den gemütlichsten Raum des Hauses!",
                "arrivalNote": "Angekommen im Wohnzimmer – auf zur nächsten Etappe!",
                "enabled": true
            },
            {
                "id": "room_esszimmer",
                "icon": "🍽️",
                "name": "Esszimmer",
                "riddle": "Messer rechts, Gabel links, Gläser bereit zum Anstossen: Hier versammeln sich alle rund um eine grosse Tafel, sobald Teller klappern und feiner Duft durchs Haus zieht. Ab zum nächsten Rätsel!",
                "arrivalNote": "Versammelt euch rund ums Esszimmer und macht weiter!",
                "enabled": true
            },
            {
                "id": "room_badezimmer",
                "icon": "🚿",
                "name": "Eines der zwei Badezimmer",
                "riddle": "Spiegel an der Wand, Seife am Becken, Handtuch griffbereit – und zum Glück gibt es diesen Ort im Haus gleich DOPPELT! Sucht euch einfach das freie der beiden Zimmer aus (oder versammelt euch kurz vor der Tür).",
                "arrivalNote": "💡 Anti-Stau-Tipp: Ihr dürft frei zwischen beiden Badezimmern wählen!",
                "enabled": true
            },
            {
                "id": "room_partyzelt",
                "icon": "⛺",
                "name": "Partyzelt auf der Terrasse",
                "riddle": "Raus aus den festen Hauswänden, doch trotzdem geschützt unter einem Dach an der frischen Silvesterluft! Wo draussen gefeiert wird und der Nachthimmel zum Greifen nah ist, geht eure Mission weiter!",
                "arrivalNote": "Frische Silvesterluft im Partyzelt auf der Terrasse – los geht's!",
                "enabled": true
            },
            {
                "id": "room_fonduestuebli",
                "icon": "🧀",
                "name": "Fonduestübli",
                "riddle": "Hier dreht sich alles ums gemütliche Rühren, um lange Gabeln und den unwiderstehlichen Duft von geschmolzenem Schweizer Käse. Folgt der Nase in euer legendäres Schweizer Lieblings-Stübli!",
                "arrivalNote": "Willkommen im Fonduestübli – weiter geht's mit der Mission!",
                "enabled": true
            },
            {
                "id": "room_wintergarten",
                "icon": "🌿",
                "name": "Wintergarten",
                "riddle": "Drinnen warm und gemütlich, und doch von Glas umgeben, als sässe man mitten in der Natur – selbst wenn draussen die Dezembernacht friert. Spaziert ins helle Glashaus für eure nächste Etappe!",
                "arrivalNote": "Im hellen Wintergarten angekommen – startet die nächste Aufgabe!",
                "enabled": true
            }
        ]
    },
    "testMode": {
        "testOnlyLock": true,
        "testVaultCode": "4826",
        "testMaxTimeMinutes": 15,
        "testTitle": "🧪 Testlauf: Silvester Escape Game",
        "testSubtitle": "Willkommen zum geheimen Technik- & Schwierigkeits-Test!\nHier prüft ihr in 8 komplett ANDEREN Test-Stationen das Niveau der Fragen, Kinder-Aufgaben, Foto-/Selfie-Uploads und die Pause-Funktion – ohne ein einziges echtes Silvester-Rätsel zu verraten!"
    },
    "githubPagesUrl": "https://mattihasprivate.github.io/Silvesterparty_2026/"
};

window.ESCAPE_TASK_POOL = [
    {
        "id": "ny_k_emoji_kino",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🦁 Emoji-Kino für die Kinder",
        "question": "Schaut euch diese 4 Emojis genau an:\n\n🦁   👑   🌅   🎶\n\nEin kleiner Löwenjunge namens Simba wächst auf und wird am Ende der stolze Herrscher über die Savanne.\n\nWie heisst dieser berühmte Film?",
        "inputPlaceholder": "Filmtitel eintippen...",
        "acceptedAnswers": [
            "der könig der löwen",
            "könig der löwen",
            "der koenig der loewen",
            "koenig der loewen",
            "löwenkönig",
            "loewenkoenig",
            "lion king",
            "the lion king"
        ],
        "praise": "BÄM! «Der König der Löwen» – super gemacht von den Kindern!",
        "correction": "Der gesuchte Film war natürlich «Der König der Löwen»!",
        "points": 15
    },
    {
        "id": "ny_ch_baschi_baby",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🍼 Schweizer Promi-Babyglück 2026",
        "question": "Im Schweizer Showbiz gab es 2026 gleich mehrfach Nachwuchs! Welcher berühmte Schweizer Mundart-Sänger wurde im April 2026 zusammen mit Alana Netzer Vater von Sohn Lennon Ron – und widmete ihm sofort den Song «Neus Läbe»?",
        "options": [
            "Baschi",
            "Bligg",
            "Gölä",
            "Luca Hänni"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Baschi feierte im April 2026 Babyglück und sang seinem Sohn gleich «Neus Läbe»!",
        "correction": "Es war Mundart-Star Baschi mit seinem Song «Neus Läbe»!",
        "points": 15
    },
    {
        "id": "ny_p_prost_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🤳 Selfie 1: Das Generationen-Prost auf 2027!",
        "question": "Schnappt euch Gläser, Becher oder Kinder-Rimuss, quetscht ALLE Teammitglieder auf EIN gemeinsames Frontkamera-Selfie und zeigt euer strahlendstes «Prost auf 2027!»-Lächeln!",
        "photoPrompt": "Alle im Team müssen aufs Selfie – tippt noch euren Silvester-Trinkspruch dazu!",
        "requireCaption": true,
        "praise": "Prost! Ein geniales Team-Selfie – direkt auf der Live-Silvester-Fotowand gespeichert!",
        "points": 20
    },
    {
        "id": "ny_sport_olympia26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "⛷️ Schweizer Olympia-Rekord in Milano Cortina 2026",
        "question": "Im Februar 2026 holte die Schweiz bei den Olympischen Winterspielen in Milano Cortina sagenhafte 23 Medaillen – neuer Schweizer Winterspiele-Rekord! Welcher junge Schweizer Ski-Abfahrer strahlte dort gleich mehrfach mit Olympiagold?",
        "options": [
            "Franjo von Allmen",
            "Beat Feuz",
            "Didier Cuche",
            "Carlo Janka"
        ],
        "correctAnswer": 0,
        "praise": "Goldrichtig! Franjo von Allmen war einer der ganz grossen Schweizer Helden von Milano Cortina 2026!",
        "correction": "Der junge Schweizer Gold-Abräumer in Milano Cortina 2026 war Franjo von Allmen!",
        "points": 15
    },
    {
        "id": "ny_k_mario_2026",
        "type": "quiz",
        "kidsSolo": true,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🌟 Kinder-Kinohit 2026 im Weltall",
        "question": "2026 stürmten Familien und Kinder die Kinos für einen riesigen Animations-Abenteuerfilm im Weltraum: Welcher weltberühmte Videospiel-Held mit roter Mütze und Schnauz flog im «... Galaxy Film» durchs All?",
        "options": [
            "Super Mario",
            "SpongeBob Schwammkopf",
            "Sonic der Igel",
            "Pikachu"
        ],
        "correctAnswer": 0,
        "praise": "Yahoo! «Der Super Mario Galaxy Film» war einer der grössten Kinder- und Familienhits 2026!",
        "correction": "Es war natürlich Super Mario im «Super Mario Galaxy Film»!",
        "points": 15
    },
    {
        "id": "ny_klatsch_dicaprio",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🥸 Virales Oscar-Meme 2026",
        "question": "Bei der 98. Oscar-Verleihung im März 2026 in Los Angeles sorgte Hollywood-Star Leonardo DiCaprio im Publikum plötzlich mit einem neuen Look für unzählige witzige Memes im Internet. Was trug er?",
        "options": [
            "Einen auffälligen neuen Schnauzer",
            "Eine knallpinke Skibrille auf dem roten Teppich",
            "Eine goldene Ritterrüstung statt Smoking",
            "Eine leuchtende grüne Neon-Perücke"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! DiCaprios neuer Schnauzer ging bei den Oscars 2026 sofort viral!",
        "correction": "Leonardo DiCaprio sorgte 2026 mit einem markanten neuen Schnauzer für die Meme-Welle des Abends!",
        "points": 15
    },
    {
        "id": "ny_kult_esc2026",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🎤 70. Eurovision Song Contest 2026 in Wien",
        "question": "Im Mai 2026 stieg in Wien das grosse 70. ESC-Jubiläum. Welches Land überraschte ganz Europa mit Sängerin Dara und dem Song «Bangaranga» – und feierte damit den allerersten ESC-Sieg seiner Geschichte?",
        "options": [
            "Bulgarien",
            "Schweden",
            "Italien",
            "Irland"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! Dara holte für Bulgarien mit 516 Punkten den historischen ersten ESC-Titel!",
        "correction": "Bulgarien gewann 2026 in Wien mit Dara und «Bangaranga» zum allerersten Mal den ESC!",
        "points": 15
    },
    {
        "id": "ny_p_kinder_grimasse",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": true,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "😜 Kinder-Regie-Selfie 2: Die Mega-Grimasse!",
        "question": "Jetzt übernehmen die Kinder das Kommando über die Handykamera! Alle Jugendlichen und Erwachsenen im Team müssen auf Kommando der Kinder ihre absolut verrückteste Silvester-Grimasse ziehen – und die Kinder schiessen das gemeinsame Selfie!",
        "photoPrompt": "Alle Zungen raus, Augen schielen oder Backen aufblasen – Klick!",
        "requireCaption": true,
        "praise": "Legendär! Dieses Grimassen-Selfie wird das Highlight auf der Silvester-Fotowand!",
        "points": 20
    },
    {
        "id": "ny_ch_jugendwort26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🗣️ Schweizer Jugendwort des Jahres 2026",
        "question": "Perfekt für Jugendliche & Erwachsene zum Diskutieren: Welcher trockene Mundart-Spruch wurde 2026 in der Deutschschweiz zum offiziellen Jugendwort des Jahres gewählt – als kurze Antwort im Sinne von «Das würde mich nerven»?",
        "options": [
            "«würd mi»",
            "«mega gschmeidig»",
            "«voll uf Zack»",
            "«super locker»"
        ],
        "correctAnswer": 0,
        "praise": "Peak! «würd mi» holte 2026 den Titel vor «nöd so deep» und «peak»!",
        "correction": "Das offizielle Deutschschweizer Jugendwort 2026 lautete ganz kurz und trocken: «würd mi»!",
        "points": 15
    },
    {
        "id": "ny_klatsch_beckham",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "📰 Promi-Klatsch & Familien-Drama 2026",
        "question": "In den Klatschspalten rund um die Welt gab es 2026 ein riesiges Boulevard-Thema: Welche berühmte britische Promi-Familie sorgte wochenlang für Schlagzeilen wegen eines öffentlichen Familienstreits rund um den ältesten Sohn Brooklyn?",
        "options": [
            "Familie Beckham",
            "Familie Clooney",
            "Familie Bieber",
            "Familie Federer"
        ],
        "correctAnswer": 0,
        "praise": "Klatsch-Profis! Der Familienzwist im Hause Beckham rund um Sohn Brooklyn füllte 2026 alle Magazine!",
        "correction": "Es ging 2026 um die weltberühmte Familie Beckham und Sohn Brooklyn!",
        "points": 15
    },
    {
        "id": "ny_kult_spotify26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🎧 Spotify-Jahrescharts Schweiz 2026",
        "question": "Welcher lateinamerikanische Weltstar dominierte 2026 die Schweizer Spotify-Charts nach Belieben und schnappte sich mit dem Hit «DtMF» Platz 1 der meistgestreamten Songs der Schweiz?",
        "options": [
            "Bad Bunny",
            "Ed Sheeran",
            "Robbie Williams",
            "Helene Fischer"
        ],
        "correctAnswer": 0,
        "praise": "Musik-Kenner! Bad Bunny holte sich 2026 sowohl Song #1 («DtMF») als auch Album #1 in der Schweiz!",
        "correction": "Bad Bunny war 2026 mit «DtMF» die klare Nummer 1 der Schweizer Spotify-Jahrescharts!",
        "points": 15
    },
    {
        "id": "ny_p_klatsch_cover",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "📸 Foto 3: Euer Promi-Klatsch-Cover 2027!",
        "question": "Stellt als Team ein dramatisches Schweizer Promi-Magazin-Titelbild nach: Schock-Blick, Paparazzi-Pose, rote-Teppich-Glamour oder heimliches Getuschel!\n\nSchreibt eure lustigste erfundene Klatsch-Schlagzeile für 2027 in die Bildunterschrift!",
        "photoPrompt": "Drückt auf den Auslöser & erfindet eine legendäre Boulevard-Schlagzeile!",
        "requireCaption": true,
        "praise": "Exklusiv-Story im Kasten! Die Paparazzi auf der Fotowand rasten aus!",
        "points": 20
    },
    {
        "id": "ny_sport_wm2026",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "⚽ Fussball-WM 2026 in USA, Kanada & Mexiko",
        "question": "Die erste Fussball-WM mit 48 Teams brachte der Schweizer Nati einen starken Viertelfinal-Einzug! Doch wer gewann das dramatische Finale in New York gegen Titelverteidiger Argentinien mit 1:0 nach Verlängerung?",
        "options": [
            "Spanien",
            "Brasilien",
            "Frankreich",
            "England"
        ],
        "correctAnswer": 0,
        "praise": "Olé! Spanien holte sich im Juli 2026 gegen Argentinien seinen zweiten Weltmeistertitel!",
        "correction": "Spanien besiegte Argentinien nach Verlängerung und wurde Fussball-Weltmeister 2026!",
        "points": 15
    },
    {
        "id": "ny_k_code_stern",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "⭐ Kinder-Geheimcode aus 5 Wörtern",
        "question": "Nehmt von jeder Antwort immer nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein 5-Buchstaben-Wort:\n\n1. Tier ohne Beine, das «Ssssss» zischt\n2. Grosse orange-schwarz gestreifte Raubkatze\n3. Riesiges graues Landtier mit langem Rüssel\n4. Bunter Bogen am Himmel nach Sonne und Regen\n5. Grosses graues Tier mit Horn auf der Nase\n\nWelches leuchtende Wort entsteht?",
        "inputPlaceholder": "Lösungswort eintippen...",
        "acceptedAnswers": [
            "stern",
            "der stern",
            "ein stern"
        ],
        "praise": "Super gelöst! Schlange – Tiger – Elefant – Regenbogen – Nashorn ergibt STERN!",
        "correction": "Die Anfangsbuchstaben von Schlange, Tiger, Elefant, Regenbogen und Nashorn ergeben STERN!",
        "points": 20
    },
    {
        "id": "ny_sport_hockey26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🏒 Heim-Eishockey-WM 2026 in Zürich & Fribourg",
        "question": "Im Mai 2026 bebten die Stadien in Zürich und Fribourg: Die Schweizer Eishockey-Nati gewann bei ihrer Heim-WM nach einem Krimi gegen Finnland Silber – und schaffte direkt danach trotzdem eine historische Premiere. Welche?",
        "options": [
            "Die Schweiz übernahm erstmals in ihrer Geschichte Platz 1 der Eishockey-Weltrangliste",
            "Das Turnier wurde als erstes Spiel überhaupt auf echtem See-Eis beendet",
            "Die Nati erhielt automatisch ein Freilos direkt für den WM-Final 2027",
            "Der Spielpuck wurde nach dem Finale im Zürcher Zoo ausgestellt"
        ],
        "correctAnswer": 0,
        "praise": "Hopp Schwiiz! Dank drei WM-Finals in Folge kletterte die Schweiz 2026 erstmals auf Weltranglisten-Platz 1!",
        "correction": "Trotz knapper Final-Niederlage übernahm die Schweiz nach der Heim-WM erstmals Platz 1 der IIHF-Weltrangliste!",
        "points": 15
    },
    {
        "id": "ny_p_olympia_jubel",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🏅 Foto 4: Goldmedaillen-Siegerehrung!",
        "question": "Jetzt wird gejubelt wie bei den 23 Schweizer Olympia-Medaillen 2026! Eine Person aus eurem Team stellt sich aufs «Gold-Podest» – zum Beispiel ein Kissen, Hocker oder eine Treppenstufe – und beisst in eine imaginäre Medaille, während alle anderen wie Fans im Zielraum toben!",
        "photoPrompt": "Kissen oder Stufe suchen, Gold-Pose einnehmen und Jubel-Foto knipsen!",
        "requireCaption": true,
        "praise": "Goldmedaille in der B-Note! Direkt auf eure Live-Silvester-Fotowand hochgeladen!",
        "points": 20
    },
    {
        "id": "ny_ch_hochzeit_ski",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "💍 Schweizer Ski-Traumhochzeit 2026",
        "question": "Nach ihrem Rücktritt vom Spitzensport feierte eine bekannte Schweizer Ski-Abfahrerin im Oktober 2026 ihre Traumhochzeit vor herrlicher Bergkulisse – mit zahlreichen Ski-Kolleginnen wie Michelle Gisin unter den Gästen. Wer gab das Ja-Wort?",
        "options": [
            "Joana Hählen",
            "Wendy Holdener",
            "Corinne Suter",
            "Camille Rast"
        ],
        "correctAnswer": 0,
        "praise": "Romantisch & gewusst! Joana Hählen feierte im Oktober 2026 ihre Berg-Traumhochzeit!",
        "correction": "Es war die ehemalige Schweizer Ski-Abfahrerin Joana Hählen!",
        "points": 15
    },
    {
        "id": "ny_r_code_prost",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🔐 Der 5-Buchstaben-Jahresrückblick-Code",
        "question": "Kombiniert gemeinsam aus allen Generationen! Nehmt jeweils nur den ALLERERSTEN Buchstaben jeder Antwort:\n\n1. US-Rocksängerin, die 2026 überraschend ihre Trennung von Carey Hart bekannt gab\n2. Steigt an Silvester um Mitternacht bunt leuchtend in den Nachthimmel\n3. Berühmte goldene Film-Trophäe, die im März 2026 zum 98. Mal verliehen wurde\n4. Land, das im Juli 2026 die Fussball-Weltmeisterschaft gewann\n5. Kurzvideo-App für vertikale Handy-Clips mit schwarzem Musiknoten-Logo\n\nWelcher klassische Silvester-Ruf entsteht?",
        "inputPlaceholder": "5-Buchstaben-Ruf eingeben...",
        "acceptedAnswers": [
            "prost",
            "prost!"
        ],
        "praise": "PROST! Pink – Rakete – Oscar – Spanien – TikTok! Perfekt kombiniert!",
        "correction": "Die Anfangsbuchstaben von Pink, Rakete, Oscar, Spanien und TikTok ergeben PROST!",
        "points": 20
    },
    {
        "id": "ny_2027_crans",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🎿 Schweizer Sport-Megahighlight im Februar 2027",
        "question": "Schon in wenigen Wochen wartet das grösste Winter-Heimfest des Jahres 2027! Genau 40 Jahre nach dem legendären Skifest von 1987 kehren die Alpinen Ski-Weltmeisterschaften im Februar 2027 ins Wallis zurück. In welchem Ort steigen die Rennen?",
        "options": [
            "Crans-Montana",
            "St. Moritz",
            "Wengen",
            "Adelboden"
        ],
        "correctAnswer": 0,
        "praise": "Heimspiel! Vom 1. bis 14. Februar 2027 wird Crans-Montana zum Mittelpunkt der Skiwelt!",
        "correction": "Die Alpine Ski-WM 2027 findet im Februar im Walliser Ferienort Crans-Montana statt!",
        "points": 15
    },
    {
        "id": "ny_p_kinder_rakete",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": true,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🚀 Kinder-Regie-Foto 5: Die menschliche Silvester-Rakete!",
        "question": "Noch einmal Kinder-Power! Die Kinder im Team dirigieren alle Jugendlichen & Erwachsenen so, dass euer ganzes Team zusammen wie eine startende Silvester-Rakete oder ein explodierendes Feuerwerk aussieht – alle Arme hoch in die Luft und Foto schiessen!",
        "photoPrompt": "3 – 2 – 1 – Zündung! Knipst eure menschliche Silvester-Rakete!",
        "requireCaption": true,
        "praise": "WOOOSH! Was für ein Feuerwerk – ab auf die Silvester-Fotowand damit!",
        "points": 20
    },
    {
        "id": "ny_2027_sternzeichen",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🏮 Chinesisches Horoskop für 2027",
        "question": "Am 6. Februar 2027 endet im chinesischen Kalender das rasante Jahr des Feuer-Pferdes. Welches Tier prägt laut chinesischem Tierkreis das neue Jahr 2027 – und steht für Kreativität, Harmonie und Zusammenhalt?",
        "options": [
            "Die Feuer-Ziege (auch Schaf genannt)",
            "Der Wasser-Drache",
            "Der Gold-Tiger",
            "Der Metall-Hase"
        ],
        "correctAnswer": 0,
        "praise": "Stark! 2027 ist das chinesische Jahr der Feuer-Ziege – beste Aussichten für Zusammenhalt!",
        "correction": "Ab dem 6. Februar 2027 beginnt im chinesischen Kalender das Jahr der Feuer-Ziege!",
        "points": 15
    },
    {
        "id": "ny_2027_finsternis",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🌑 Jahrhundert-Spektakel am Himmel im August 2027",
        "question": "Rot im Kalender für den 2. August 2027 anstreichen! Auf welches aussergewöhnliche Naturschauspiel freuen sich Sternenfans, das Südspanien und Ägypten für über 6 Minuten verdunkelt und auch in der Schweiz partiell sichtbar ist?",
        "options": [
            "Eine spektakuläre totale Sonnenfinsternis",
            "Ein rosafarbener Vollmond, der drei ganze Tage nicht untergeht",
            "Die Rückkehr des Halleyschen Kometen dicht über den Alpen",
            "Ein weltweiter Schneesturm mitten im Hochsommer"
        ],
        "correctAnswer": 0,
        "praise": "Astronomie-Profis! Am 2. August 2027 erwartet uns eine der längsten Sonnenfinsternisse dieses Jahrhunderts!",
        "correction": "Am 2. August 2027 findet eine beeindruckende Sonnenfinsternis statt!",
        "points": 15
    },
    {
        "id": "ny_k_handtuch",
        "type": "brainteaser",
        "answerMode": "choice",
        "kidsSolo": true,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🛁 Kinder-Scherzrätsel ohne Hilfe",
        "question": "Ein geniales Rätsel, bei dem Kinder oft viel schneller schalten als die Erwachsenen:\n\nWas wird immer nasser, je mehr es trocknet?",
        "options": [
            "Ein Handtuch",
            "Ein Regenschirm",
            "Ein Goldfisch",
            "Eine Regenwolke"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! Je mehr ein Handtuch abtrocknet, desto nasser wird es selbst!",
        "correction": "Ganz klar: Ein Handtuch wird umso nasser, je mehr es abtrocknet!",
        "points": 15
    },
    {
        "id": "ny_p_vorsatz_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🤳 Selfie 6: Euer Neujahrs-Vorsatz für 2027!",
        "question": "Finale Selfie-Mission vor der Zeitkapsel! Schnappt euch einen witzigen Gegenstand aus der Party-Umgebung, macht ein letztes strahlendes Team-Selfie damit und verratet in der Bildunterschrift euren ehrlichsten oder lustigsten Neujahrs-Vorsatz für 2027!",
        "photoPrompt": "Alle Köpfe zusammenstecken, Gegenstand hochhalten & Vorsatz eintippen!",
        "requireCaption": true,
        "praise": "Unvergesslich! Alle 6 Foto- & Selfie-Erinnerungen sind gesichert – jetzt ab zur Zeitkapsel 2027!",
        "points": 20
    },
    {
        "id": "ny_r_anagramm_feuerwerk",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🎆 Verdrehter Mitternachts-Code",
        "question": "Ein Silvester-Zauber hat alle Buchstaben dieses klassischen Neujahrs-Wortes wild durcheinandergewürfelt:\n\nK  –  U  –  R  –  E  –  W  –  E  –  F  –  R  –  E\n\nSetzt alle Buchstaben wieder richtig zusammen – welches Wort erleuchtet die Nacht?",
        "inputPlaceholder": "Lösungswort eingeben...",
        "acceptedAnswers": [
            "feuerwerk",
            "das feuerwerk",
            "ein feuerwerk"
        ],
        "praise": "BOOM! FEUERWERK blitzschnell entwirrt!",
        "correction": "Alle Buchstaben richtig geordnet ergeben: FEUERWERK!",
        "points": 20
    },
    {
        "id": "ny_k_wombat",
        "type": "quiz",
        "kidsSolo": true,
        "stage": "Bonus-Silvester-Deck",
        "title": "🐾 Verrückter Kinder-Tier-Funfact",
        "question": "Unglaublich, aber 100 % echt: Welches knuffige Tier in Australien macht tatsächlich würfelförmige Häufchen, damit sie nicht den Hügel hinunterrollen?",
        "options": [
            "Der Wombat",
            "Der Pinguin",
            "Das Känguru",
            "Der Koala"
        ],
        "correctAnswer": 0,
        "praise": "Haha, stimmt wirklich! Der Wombat ist das einzige bekannte Tier mit Würfel-Häufchen!",
        "correction": "Kein Scherz: Der australische Wombat macht wirklich würfelförmige Häufchen!",
        "points": 15
    },
    {
        "id": "ny_2027_esc2027",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🎶 ESC 2027 am Schwarzen Meer",
        "question": "Nach Bulgariens Überraschungssieg 2026 findet der ESC im Mai 2027 am Schwarzen Meer statt – aber NICHT in der Hauptstadt Sofia! Welche bulgarische Hafenstadt erhielt den Zuschlag?",
        "options": [
            "Burgas",
            "Varna",
            "Plovdiv",
            "Dubrovnik"
        ],
        "correctAnswer": 0,
        "praise": "Top informiert! Im Mai 2027 steigt das ESC-Finale in der Arena Burgas!",
        "correction": "Die Hafenstadt Burgas am Schwarzen Meer richtet den ESC 2027 aus!",
        "points": 15
    },
    {
        "id": "ny_2027_bundespraes",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🇨🇭 Neuer Schweizer Bundespräsident 2027",
        "question": "Neben den National- und Ständeratswahlen im Oktober 2027 gibt es ab dem 1. Januar 2027 auch einen neuen Schweizer Bundespräsidenten unter dem Motto «Brücken bauen». Wer übernimmt das Amt?",
        "options": [
            "Ignazio Cassis",
            "Albert Rösti",
            "Guy Parmelin",
            "Beat Jans"
        ],
        "correctAnswer": 0,
        "praise": "Politik-Ass! Bundesrat Ignazio Cassis ist 2027 Schweizer Bundespräsident!",
        "correction": "Ignazio Cassis übernimmt ab dem 1. Januar 2027 das Bundespräsidium!",
        "points": 15
    },
    {
        "id": "ny_sport_awards26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🏆 Schweizer Sports Awards am 3. Januar 2027",
        "question": "Schon in wenigen Tagen am 3. Januar 2027 werden auf SRF die «Sports Awards 2026» verliehen! Welcher überraschende Schweizer Fussballclub ist neben der Fussball- und der Eishockey-Nati als «Team des Jahres» nominiert?",
        "options": [
            "FC Thun",
            "FC Aarau",
            "FC Vaduz",
            "FC Schaffhausen"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Der FC Thun steht neben den beiden Nationalteams zur Wahl!",
        "correction": "Der FC Thun wurde als «Team des Jahres 2026» nominiert!",
        "points": 15
    },
    {
        "id": "ny_kult_spiderman26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕷️ Kino-Kassenmagnet Nr. 1 im Jahr 2026",
        "question": "Welcher Superheld schwang sich 2026 mit seinem neuen Kinofilm «Brand New Day» weltweit unangefochten auf Platz 1 der Kino-Jahrescharts?",
        "options": [
            "Spider-Man",
            "Batman",
            "Superman",
            "Iron Man"
        ],
        "correctAnswer": 0,
        "praise": "Bingo! «Spider-Man: Brand New Day» war der erfolgreichste Blockbuster 2026!",
        "correction": "Spider-Man landete 2026 mit «Brand New Day» auf Platz 1 der weltweiten Kinocharts!",
        "points": 15
    },
    {
        "id": "ny_p_vip_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕶️ Bonus-Selfie 7: Das VIP-Nachbarteam-Selfie!",
        "question": "Schnappt euch kurz die Gastgeberin, den Gastgeber oder zwei Leute aus einem ANDEREN Team und macht ein gemeinsames Silvester-Friedens-Selfie!",
        "photoPrompt": "Kurz die Konkurrenz schnappen & gemeinsam lächeln!",
        "requireCaption": true,
        "praise": "Fairplay & Mega-Selfie für die Fotowand!",
        "points": 20
    },
    {
        "id": "ny_p_dance_freeze",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕺 Bonus-Foto 8: Eingefrorene Tanzfläche!",
        "question": "Alle in eurem Team frieren gleichzeitig mitten in ihrem wildesten Silvester-Dance-Move ein – je verrückter die Pose, desto besser fürs Foto!",
        "photoPrompt": "Alle gleichzeitig einfrieren – und Klick!",
        "requireCaption": true,
        "praise": "Reif für die Silvester-Disco-Fotowand!",
        "points": 20
    }
];

window.ESCAPE_TEST_TASKS = [
    {
        "id": "test_k_emoji_eis",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Test-Sektor 1: Kinder-Test",
        "title": "❄️ Kinder-Test: Welcher Film ist das?",
        "question": "Schaut euch diese 4 Emojis genau an:\n\n❄️   👸   ⛄   🎶\n\nZwei Schwestern namens Elsa und Anna erleben ein magisches Winter-Abenteuer mit einem lustigen Schneemann namens Olaf.\n\nWie heisst dieser berühmte Film?",
        "inputPlaceholder": "Filmtitel eintippen...",
        "acceptedAnswers": [
            "die eiskönigin",
            "eiskönigin",
            "die eiskoenigin",
            "eiskoenigin",
            "frozen"
        ],
        "praise": "Super! «Die Eiskönigin» (Frozen) – Test-Station 1 bestanden!",
        "correction": "Der gesuchte Film war «Die Eiskönigin» (Frozen)!",
        "points": 15
    },
    {
        "id": "test_ch_federer_muenze",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 1: Schweizer Promi-Niveau",
        "title": "🪙 Schweizer Star auf echter Silbermünze",
        "question": "Welcher berühmte Schweizer Sport-Superstar erhielt als erster lebender Mensch überhaupt eine offizielle 20-Franken-Silbermünze der Schweizer Münzstätte Swissmint?",
        "options": [
            "Roger Federer",
            "DJ BoBo",
            "Granit Xhaka",
            "Bernhard Russi"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Roger Federer bekam als erster lebender Mensch eine offizielle Swissmint-Gedenkmünze!",
        "correction": "Es war Tennis-Legende Roger Federer!",
        "points": 15
    },
    {
        "id": "test_p_selfie_test",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Test-Sektor 2: Selfie-Upload-Test",
        "title": "🤳 Technik-Test 1: Frontkamera-Selfie!",
        "question": "Testet hier direkt die Selfie-Kamera und den Live-Upload auf die Fotowand: Streckt die Daumen hoch, lächelt in die Kamera und schickt euer Test-Selfie ab!",
        "photoPrompt": "Testet die Selfie-Kamera + Bildunterschrift – das Foto landet als [TEST] auf der Fotowand!",
        "requireCaption": true,
        "praise": "Perfekt! Euer Test-Selfie wurde komprimiert und übertragen!",
        "points": 20
    },
    {
        "id": "test_kult_taylor",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 2: Klatsch- & Kultur-Niveau",
        "title": "🎤 Rekord-Tournee im Zürcher Letzigrund",
        "question": "Welche US-Pop-Ikone sorgte mit ihrer weltweiten Rekord-Stadiontournee «The Eras Tour» und bunten Freundschaftsarmbändern auch im ausverkauften Zürcher Letzigrund für Ausnahmezustand?",
        "options": [
            "Taylor Swift",
            "Shakira",
            "Rihanna",
            "Adele"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! Taylor Swift füllte mit «The Eras Tour» weltweit die Stadien – auch in Zürich!",
        "correction": "Es war Taylor Swift mit ihrer «The Eras Tour»!",
        "points": 15
    },
    {
        "id": "test_sport_lauberhorn",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 3: Sport-Niveau",
        "title": "⛷️ Kult-Sprung «Hundschopf» in den Alpen",
        "question": "Bei welchem weltberühmten Ski-Klassiker im Berner Oberland stürzen sich die Abfahrer über den spektakulären «Hundschopf» und durch das enge «Kernen-S» ins Tal?",
        "options": [
            "Lauberhornrennen in Wengen",
            "Hahnenkammrennen in Kitzbühel",
            "Chuenisbärgli in Adelboden",
            "Corviglia in St. Moritz"
        ],
        "correctAnswer": 0,
        "praise": "Stark! Die Lauberhorn-Abfahrt in Wengen ist die längste Weltcup-Abfahrt der Welt!",
        "correction": "Hundschopf und Kernen-S gehören zum legendären Lauberhornrennen in Wengen!",
        "points": 15
    },
    {
        "id": "test_r_code_musik",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Test-Sektor 3: Wortcode-Niveau",
        "title": "🔐 Test-Wortcode aus 5 Anfangsbuchstaben",
        "question": "Nehmt von jeder der 5 Antworten nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein Wort:\n\n1. Himmelskörper, der nachts leuchtend um die Erde kreist\n2. Zeigt dir am Handgelenk die genaue Zeit an\n3. Das Land mit dem weissen Kreuz auf rotem Grund\n4. Nachbarland in Stiefelform, berühmt für Pizza und Pasta\n5. Dort schaut man neue Filme mit Popcorn auf riesiger Leinwand\n\nWelches 5-Buchstaben-Wort entsteht?",
        "inputPlaceholder": "5-Buchstaben-Wort eintippen...",
        "acceptedAnswers": [
            "musik",
            "die musik"
        ],
        "praise": "BÄM! Mond – Uhr – Schweiz – Italien – Kino ergibt MUSIK!",
        "correction": "Die Anfangsbuchstaben von Mond, Uhr, Schweiz, Italien und Kino ergeben MUSIK!",
        "points": 20
    },
    {
        "id": "test_k_schluessel",
        "type": "brainteaser",
        "answerMode": "choice",
        "kidsSolo": true,
        "stage": "Test-Sektor 4: Kinder-Denksport-Test",
        "title": "🎼 Kinder-Scherzrätsel (Test)",
        "question": "Welcher Schlüssel passt in kein einziges Türschloss, gehört aber trotzdem ganz an den Anfang jedes Notenblattes?",
        "options": [
            "Der Violinschlüssel",
            "Der Hausschlüssel",
            "Der Autoschlüssel",
            "Der Schraubenschlüssel"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! Der Violinschlüssel öffnet nur Musikstücke!",
        "correction": "Gemeint war natürlich der Violinschlüssel!",
        "points": 15
    },
    {
        "id": "test_p_tisch_foto",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Test-Sektor 4: Pause- & Rückkamera-Test",
        "title": "📸 Technik-Test 2: Pause prüfen & Tisch-Foto!",
        "question": "1. Tippt bitte zuerst oben rechts kurz auf «⏸️ Pause» (prüft, ob der Timer stoppt und das Rätsel verdeckt wird) und klickt danach wieder auf «Weiterspielen»!\n\n2. Knipst dann mit der Rückkamera ein schnelles Test-Foto von einem beliebigen Gegenstand auf eurem Tisch (z.B. Tasse, Glas oder Stift)!",
        "photoPrompt": "Kurz Pause testen ➔ Foto knipsen ➔ Feedback in die Bildunterschrift schreiben!",
        "requireCaption": true,
        "praise": "Super getestet! Jetzt geht es weiter zum Test-Tresor (Code erscheint oben in der Leiste)!",
        "points": 20
    }
];

window.ESCAPE_POOL_PRESETS = {
    "silvester2027": {
        "label": "🎆 Silvester 2026 ➔ 2027 (Kinder-Solo, Jahresrückblick & 8 Fotos/Selfies)",
        "selectedIds": [
            "ny_k_emoji_kino",
            "ny_ch_baschi_baby",
            "ny_p_prost_selfie",
            "ny_sport_olympia26",
            "ny_k_mario_2026",
            "ny_klatsch_dicaprio",
            "ny_kult_esc2026",
            "ny_p_kinder_grimasse",
            "ny_ch_jugendwort26",
            "ny_klatsch_beckham",
            "ny_kult_spotify26",
            "ny_p_klatsch_cover",
            "ny_sport_wm2026",
            "ny_k_code_stern",
            "ny_sport_hockey26",
            "ny_p_olympia_jubel",
            "ny_ch_hochzeit_ski",
            "ny_r_code_prost",
            "ny_2027_crans",
            "ny_p_kinder_rakete",
            "ny_2027_sternzeichen",
            "ny_2027_finsternis",
            "ny_k_handtuch",
            "ny_p_vorsatz_selfie"
        ],
        "tasks": [
            {
                "id": "ny_k_emoji_kino",
                "type": "riddle",
                "kidsSolo": true,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🦁 Emoji-Kino für die Kinder",
                "question": "Schaut euch diese 4 Emojis genau an:\n\n🦁   👑   🌅   🎶\n\nEin kleiner Löwenjunge namens Simba wächst auf und wird am Ende der stolze Herrscher über die Savanne.\n\nWie heisst dieser berühmte Film?",
                "inputPlaceholder": "Filmtitel eintippen...",
                "acceptedAnswers": [
                    "der könig der löwen",
                    "könig der löwen",
                    "der koenig der loewen",
                    "koenig der loewen",
                    "löwenkönig",
                    "loewenkoenig",
                    "lion king",
                    "the lion king"
                ],
                "praise": "BÄM! «Der König der Löwen» – super gemacht von den Kindern!",
                "correction": "Der gesuchte Film war natürlich «Der König der Löwen»!",
                "points": 15
            },
            {
                "id": "ny_ch_baschi_baby",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🍼 Schweizer Promi-Babyglück 2026",
                "question": "Im Schweizer Showbiz gab es 2026 gleich mehrfach Nachwuchs! Welcher berühmte Schweizer Mundart-Sänger wurde im April 2026 zusammen mit Alana Netzer Vater von Sohn Lennon Ron – und widmete ihm sofort den Song «Neus Läbe»?",
                "options": [
                    "Baschi",
                    "Bligg",
                    "Gölä",
                    "Luca Hänni"
                ],
                "correctAnswer": 0,
                "praise": "Volltreffer! Baschi feierte im April 2026 Babyglück und sang seinem Sohn gleich «Neus Läbe»!",
                "correction": "Es war Mundart-Star Baschi mit seinem Song «Neus Läbe»!",
                "points": 15
            },
            {
                "id": "ny_p_prost_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🤳 Selfie 1: Das Generationen-Prost auf 2027!",
                "question": "Schnappt euch Gläser, Becher oder Kinder-Rimuss, quetscht ALLE Teammitglieder auf EIN gemeinsames Frontkamera-Selfie und zeigt euer strahlendstes «Prost auf 2027!»-Lächeln!",
                "photoPrompt": "Alle im Team müssen aufs Selfie – tippt noch euren Silvester-Trinkspruch dazu!",
                "requireCaption": true,
                "praise": "Prost! Ein geniales Team-Selfie – direkt auf der Live-Silvester-Fotowand gespeichert!",
                "points": 20
            },
            {
                "id": "ny_sport_olympia26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "⛷️ Schweizer Olympia-Rekord in Milano Cortina 2026",
                "question": "Im Februar 2026 holte die Schweiz bei den Olympischen Winterspielen in Milano Cortina sagenhafte 23 Medaillen – neuer Schweizer Winterspiele-Rekord! Welcher junge Schweizer Ski-Abfahrer strahlte dort gleich mehrfach mit Olympiagold?",
                "options": [
                    "Franjo von Allmen",
                    "Beat Feuz",
                    "Didier Cuche",
                    "Carlo Janka"
                ],
                "correctAnswer": 0,
                "praise": "Goldrichtig! Franjo von Allmen war einer der ganz grossen Schweizer Helden von Milano Cortina 2026!",
                "correction": "Der junge Schweizer Gold-Abräumer in Milano Cortina 2026 war Franjo von Allmen!",
                "points": 15
            },
            {
                "id": "ny_k_mario_2026",
                "type": "quiz",
                "kidsSolo": true,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🌟 Kinder-Kinohit 2026 im Weltall",
                "question": "2026 stürmten Familien und Kinder die Kinos für einen riesigen Animations-Abenteuerfilm im Weltraum: Welcher weltberühmte Videospiel-Held mit roter Mütze und Schnauz flog im «... Galaxy Film» durchs All?",
                "options": [
                    "Super Mario",
                    "SpongeBob Schwammkopf",
                    "Sonic der Igel",
                    "Pikachu"
                ],
                "correctAnswer": 0,
                "praise": "Yahoo! «Der Super Mario Galaxy Film» war einer der grössten Kinder- und Familienhits 2026!",
                "correction": "Es war natürlich Super Mario im «Super Mario Galaxy Film»!",
                "points": 15
            },
            {
                "id": "ny_klatsch_dicaprio",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
                "title": "🥸 Virales Oscar-Meme 2026",
                "question": "Bei der 98. Oscar-Verleihung im März 2026 in Los Angeles sorgte Hollywood-Star Leonardo DiCaprio im Publikum plötzlich mit einem neuen Look für unzählige witzige Memes im Internet. Was trug er?",
                "options": [
                    "Einen auffälligen neuen Schnauzer",
                    "Eine knallpinke Skibrille auf dem roten Teppich",
                    "Eine goldene Ritterrüstung statt Smoking",
                    "Eine leuchtende grüne Neon-Perücke"
                ],
                "correctAnswer": 0,
                "praise": "Haha, genau! DiCaprios neuer Schnauzer ging bei den Oscars 2026 sofort viral!",
                "correction": "Leonardo DiCaprio sorgte 2026 mit einem markanten neuen Schnauzer für die Meme-Welle des Abends!",
                "points": 15
            },
            {
                "id": "ny_kult_esc2026",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🎤 70. Eurovision Song Contest 2026 in Wien",
                "question": "Im Mai 2026 stieg in Wien das grosse 70. ESC-Jubiläum. Welches Land überraschte ganz Europa mit Sängerin Dara und dem Song «Bangaranga» – und feierte damit den allerersten ESC-Sieg seiner Geschichte?",
                "options": [
                    "Bulgarien",
                    "Schweden",
                    "Italien",
                    "Irland"
                ],
                "correctAnswer": 0,
                "praise": "Richtig! Dara holte für Bulgarien mit 516 Punkten den historischen ersten ESC-Titel!",
                "correction": "Bulgarien gewann 2026 in Wien mit Dara und «Bangaranga» zum allerersten Mal den ESC!",
                "points": 15
            },
            {
                "id": "ny_p_kinder_grimasse",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": true,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "😜 Kinder-Regie-Selfie 2: Die Mega-Grimasse!",
                "question": "Jetzt übernehmen die Kinder das Kommando über die Handykamera! Alle Jugendlichen und Erwachsenen im Team müssen auf Kommando der Kinder ihre absolut verrückteste Silvester-Grimasse ziehen – und die Kinder schiessen das gemeinsame Selfie!",
                "photoPrompt": "Alle Zungen raus, Augen schielen oder Backen aufblasen – Klick!",
                "requireCaption": true,
                "praise": "Legendär! Dieses Grimassen-Selfie wird das Highlight auf der Silvester-Fotowand!",
                "points": 20
            },
            {
                "id": "ny_ch_jugendwort26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🗣️ Schweizer Jugendwort des Jahres 2026",
                "question": "Perfekt für Jugendliche & Erwachsene zum Diskutieren: Welcher trockene Mundart-Spruch wurde 2026 in der Deutschschweiz zum offiziellen Jugendwort des Jahres gewählt – als kurze Antwort im Sinne von «Das würde mich nerven»?",
                "options": [
                    "«würd mi»",
                    "«mega gschmeidig»",
                    "«voll uf Zack»",
                    "«super locker»"
                ],
                "correctAnswer": 0,
                "praise": "Peak! «würd mi» holte 2026 den Titel vor «nöd so deep» und «peak»!",
                "correction": "Das offizielle Deutschschweizer Jugendwort 2026 lautete ganz kurz und trocken: «würd mi»!",
                "points": 15
            },
            {
                "id": "ny_klatsch_beckham",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "📰 Promi-Klatsch & Familien-Drama 2026",
                "question": "In den Klatschspalten rund um die Welt gab es 2026 ein riesiges Boulevard-Thema: Welche berühmte britische Promi-Familie sorgte wochenlang für Schlagzeilen wegen eines öffentlichen Familienstreits rund um den ältesten Sohn Brooklyn?",
                "options": [
                    "Familie Beckham",
                    "Familie Clooney",
                    "Familie Bieber",
                    "Familie Federer"
                ],
                "correctAnswer": 0,
                "praise": "Klatsch-Profis! Der Familienzwist im Hause Beckham rund um Sohn Brooklyn füllte 2026 alle Magazine!",
                "correction": "Es ging 2026 um die weltberühmte Familie Beckham und Sohn Brooklyn!",
                "points": 15
            },
            {
                "id": "ny_kult_spotify26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "🎧 Spotify-Jahrescharts Schweiz 2026",
                "question": "Welcher lateinamerikanische Weltstar dominierte 2026 die Schweizer Spotify-Charts nach Belieben und schnappte sich mit dem Hit «DtMF» Platz 1 der meistgestreamten Songs der Schweiz?",
                "options": [
                    "Bad Bunny",
                    "Ed Sheeran",
                    "Robbie Williams",
                    "Helene Fischer"
                ],
                "correctAnswer": 0,
                "praise": "Musik-Kenner! Bad Bunny holte sich 2026 sowohl Song #1 («DtMF») als auch Album #1 in der Schweiz!",
                "correction": "Bad Bunny war 2026 mit «DtMF» die klare Nummer 1 der Schweizer Spotify-Jahrescharts!",
                "points": 15
            },
            {
                "id": "ny_p_klatsch_cover",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
                "title": "📸 Foto 3: Euer Promi-Klatsch-Cover 2027!",
                "question": "Stellt als Team ein dramatisches Schweizer Promi-Magazin-Titelbild nach: Schock-Blick, Paparazzi-Pose, rote-Teppich-Glamour oder heimliches Getuschel!\n\nSchreibt eure lustigste erfundene Klatsch-Schlagzeile für 2027 in die Bildunterschrift!",
                "photoPrompt": "Drückt auf den Auslöser & erfindet eine legendäre Boulevard-Schlagzeile!",
                "requireCaption": true,
                "praise": "Exklusiv-Story im Kasten! Die Paparazzi auf der Fotowand rasten aus!",
                "points": 20
            },
            {
                "id": "ny_sport_wm2026",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "⚽ Fussball-WM 2026 in USA, Kanada & Mexiko",
                "question": "Die erste Fussball-WM mit 48 Teams brachte der Schweizer Nati einen starken Viertelfinal-Einzug! Doch wer gewann das dramatische Finale in New York gegen Titelverteidiger Argentinien mit 1:0 nach Verlängerung?",
                "options": [
                    "Spanien",
                    "Brasilien",
                    "Frankreich",
                    "England"
                ],
                "correctAnswer": 0,
                "praise": "Olé! Spanien holte sich im Juli 2026 gegen Argentinien seinen zweiten Weltmeistertitel!",
                "correction": "Spanien besiegte Argentinien nach Verlängerung und wurde Fussball-Weltmeister 2026!",
                "points": 15
            },
            {
                "id": "ny_k_code_stern",
                "type": "riddle",
                "kidsSolo": true,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "⭐ Kinder-Geheimcode aus 5 Wörtern",
                "question": "Nehmt von jeder Antwort immer nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein 5-Buchstaben-Wort:\n\n1. Tier ohne Beine, das «Ssssss» zischt\n2. Grosse orange-schwarz gestreifte Raubkatze\n3. Riesiges graues Landtier mit langem Rüssel\n4. Bunter Bogen am Himmel nach Sonne und Regen\n5. Grosses graues Tier mit Horn auf der Nase\n\nWelches leuchtende Wort entsteht?",
                "inputPlaceholder": "Lösungswort eintippen...",
                "acceptedAnswers": [
                    "stern",
                    "der stern",
                    "ein stern"
                ],
                "praise": "Super gelöst! Schlange – Tiger – Elefant – Regenbogen – Nashorn ergibt STERN!",
                "correction": "Die Anfangsbuchstaben von Schlange, Tiger, Elefant, Regenbogen und Nashorn ergeben STERN!",
                "points": 20
            },
            {
                "id": "ny_sport_hockey26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🏒 Heim-Eishockey-WM 2026 in Zürich & Fribourg",
                "question": "Im Mai 2026 bebten die Stadien in Zürich und Fribourg: Die Schweizer Eishockey-Nati gewann bei ihrer Heim-WM nach einem Krimi gegen Finnland Silber – und schaffte direkt danach trotzdem eine historische Premiere. Welche?",
                "options": [
                    "Die Schweiz übernahm erstmals in ihrer Geschichte Platz 1 der Eishockey-Weltrangliste",
                    "Das Turnier wurde als erstes Spiel überhaupt auf echtem See-Eis beendet",
                    "Die Nati erhielt automatisch ein Freilos direkt für den WM-Final 2027",
                    "Der Spielpuck wurde nach dem Finale im Zürcher Zoo ausgestellt"
                ],
                "correctAnswer": 0,
                "praise": "Hopp Schwiiz! Dank drei WM-Finals in Folge kletterte die Schweiz 2026 erstmals auf Weltranglisten-Platz 1!",
                "correction": "Trotz knapper Final-Niederlage übernahm die Schweiz nach der Heim-WM erstmals Platz 1 der IIHF-Weltrangliste!",
                "points": 15
            },
            {
                "id": "ny_p_olympia_jubel",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🏅 Foto 4: Goldmedaillen-Siegerehrung!",
                "question": "Jetzt wird gejubelt wie bei den 23 Schweizer Olympia-Medaillen 2026! Eine Person aus eurem Team stellt sich aufs «Gold-Podest» – zum Beispiel ein Kissen, Hocker oder eine Treppenstufe – und beisst in eine imaginäre Medaille, während alle anderen wie Fans im Zielraum toben!",
                "photoPrompt": "Kissen oder Stufe suchen, Gold-Pose einnehmen und Jubel-Foto knipsen!",
                "requireCaption": true,
                "praise": "Goldmedaille in der B-Note! Direkt auf eure Live-Silvester-Fotowand hochgeladen!",
                "points": 20
            },
            {
                "id": "ny_ch_hochzeit_ski",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "💍 Schweizer Ski-Traumhochzeit 2026",
                "question": "Nach ihrem Rücktritt vom Spitzensport feierte eine bekannte Schweizer Ski-Abfahrerin im Oktober 2026 ihre Traumhochzeit vor herrlicher Bergkulisse – mit zahlreichen Ski-Kolleginnen wie Michelle Gisin unter den Gästen. Wer gab das Ja-Wort?",
                "options": [
                    "Joana Hählen",
                    "Wendy Holdener",
                    "Corinne Suter",
                    "Camille Rast"
                ],
                "correctAnswer": 0,
                "praise": "Romantisch & gewusst! Joana Hählen feierte im Oktober 2026 ihre Berg-Traumhochzeit!",
                "correction": "Es war die ehemalige Schweizer Ski-Abfahrerin Joana Hählen!",
                "points": 15
            },
            {
                "id": "ny_r_code_prost",
                "type": "riddle",
                "kidsSolo": false,
                "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
                "title": "🔐 Der 5-Buchstaben-Jahresrückblick-Code",
                "question": "Kombiniert gemeinsam aus allen Generationen! Nehmt jeweils nur den ALLERERSTEN Buchstaben jeder Antwort:\n\n1. US-Rocksängerin, die 2026 überraschend ihre Trennung von Carey Hart bekannt gab\n2. Steigt an Silvester um Mitternacht bunt leuchtend in den Nachthimmel\n3. Berühmte goldene Film-Trophäe, die im März 2026 zum 98. Mal verliehen wurde\n4. Land, das im Juli 2026 die Fussball-Weltmeisterschaft gewann\n5. Kurzvideo-App für vertikale Handy-Clips mit schwarzem Musiknoten-Logo\n\nWelcher klassische Silvester-Ruf entsteht?",
                "inputPlaceholder": "5-Buchstaben-Ruf eingeben...",
                "acceptedAnswers": [
                    "prost",
                    "prost!"
                ],
                "praise": "PROST! Pink – Rakete – Oscar – Spanien – TikTok! Perfekt kombiniert!",
                "correction": "Die Anfangsbuchstaben von Pink, Rakete, Oscar, Spanien und TikTok ergeben PROST!",
                "points": 20
            },
            {
                "id": "ny_2027_crans",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🎿 Schweizer Sport-Megahighlight im Februar 2027",
                "question": "Schon in wenigen Wochen wartet das grösste Winter-Heimfest des Jahres 2027! Genau 40 Jahre nach dem legendären Skifest von 1987 kehren die Alpinen Ski-Weltmeisterschaften im Februar 2027 ins Wallis zurück. In welchem Ort steigen die Rennen?",
                "options": [
                    "Crans-Montana",
                    "St. Moritz",
                    "Wengen",
                    "Adelboden"
                ],
                "correctAnswer": 0,
                "praise": "Heimspiel! Vom 1. bis 14. Februar 2027 wird Crans-Montana zum Mittelpunkt der Skiwelt!",
                "correction": "Die Alpine Ski-WM 2027 findet im Februar im Walliser Ferienort Crans-Montana statt!",
                "points": 15
            },
            {
                "id": "ny_p_kinder_rakete",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": true,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🚀 Kinder-Regie-Foto 5: Die menschliche Silvester-Rakete!",
                "question": "Noch einmal Kinder-Power! Die Kinder im Team dirigieren alle Jugendlichen & Erwachsenen so, dass euer ganzes Team zusammen wie eine startende Silvester-Rakete oder ein explodierendes Feuerwerk aussieht – alle Arme hoch in die Luft und Foto schiessen!",
                "photoPrompt": "3 – 2 – 1 – Zündung! Knipst eure menschliche Silvester-Rakete!",
                "requireCaption": true,
                "praise": "WOOOSH! Was für ein Feuerwerk – ab auf die Silvester-Fotowand damit!",
                "points": 20
            },
            {
                "id": "ny_2027_sternzeichen",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🏮 Chinesisches Horoskop für 2027",
                "question": "Am 6. Februar 2027 endet im chinesischen Kalender das rasante Jahr des Feuer-Pferdes. Welches Tier prägt laut chinesischem Tierkreis das neue Jahr 2027 – und steht für Kreativität, Harmonie und Zusammenhalt?",
                "options": [
                    "Die Feuer-Ziege (auch Schaf genannt)",
                    "Der Wasser-Drache",
                    "Der Gold-Tiger",
                    "Der Metall-Hase"
                ],
                "correctAnswer": 0,
                "praise": "Stark! 2027 ist das chinesische Jahr der Feuer-Ziege – beste Aussichten für Zusammenhalt!",
                "correction": "Ab dem 6. Februar 2027 beginnt im chinesischen Kalender das Jahr der Feuer-Ziege!",
                "points": 15
            },
            {
                "id": "ny_2027_finsternis",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🌑 Jahrhundert-Spektakel am Himmel im August 2027",
                "question": "Rot im Kalender für den 2. August 2027 anstreichen! Auf welches aussergewöhnliche Naturschauspiel freuen sich Sternenfans, das Südspanien und Ägypten für über 6 Minuten verdunkelt und auch in der Schweiz partiell sichtbar ist?",
                "options": [
                    "Eine spektakuläre totale Sonnenfinsternis",
                    "Ein rosafarbener Vollmond, der drei ganze Tage nicht untergeht",
                    "Die Rückkehr des Halleyschen Kometen dicht über den Alpen",
                    "Ein weltweiter Schneesturm mitten im Hochsommer"
                ],
                "correctAnswer": 0,
                "praise": "Astronomie-Profis! Am 2. August 2027 erwartet uns eine der längsten Sonnenfinsternisse dieses Jahrhunderts!",
                "correction": "Am 2. August 2027 findet eine beeindruckende Sonnenfinsternis statt!",
                "points": 15
            },
            {
                "id": "ny_k_handtuch",
                "type": "brainteaser",
                "answerMode": "choice",
                "kidsSolo": true,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🛁 Kinder-Scherzrätsel ohne Hilfe",
                "question": "Ein geniales Rätsel, bei dem Kinder oft viel schneller schalten als die Erwachsenen:\n\nWas wird immer nasser, je mehr es trocknet?",
                "options": [
                    "Ein Handtuch",
                    "Ein Regenschirm",
                    "Ein Goldfisch",
                    "Eine Regenwolke"
                ],
                "correctAnswer": 0,
                "praise": "Haha, genau! Je mehr ein Handtuch abtrocknet, desto nasser wird es selbst!",
                "correction": "Ganz klar: Ein Handtuch wird umso nasser, je mehr es abtrocknet!",
                "points": 15
            },
            {
                "id": "ny_p_vorsatz_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Sektor 4: Countdown ins neue Jahr 2027",
                "title": "🤳 Selfie 6: Euer Neujahrs-Vorsatz für 2027!",
                "question": "Finale Selfie-Mission vor der Zeitkapsel! Schnappt euch einen witzigen Gegenstand aus der Party-Umgebung, macht ein letztes strahlendes Team-Selfie damit und verratet in der Bildunterschrift euren ehrlichsten oder lustigsten Neujahrs-Vorsatz für 2027!",
                "photoPrompt": "Alle Köpfe zusammenstecken, Gegenstand hochhalten & Vorsatz eintippen!",
                "requireCaption": true,
                "praise": "Unvergesslich! Alle 6 Foto- & Selfie-Erinnerungen sind gesichert – jetzt ab zur Zeitkapsel 2027!",
                "points": 20
            },
            {
                "id": "ny_r_anagramm_feuerwerk",
                "type": "riddle",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🎆 Verdrehter Mitternachts-Code",
                "question": "Ein Silvester-Zauber hat alle Buchstaben dieses klassischen Neujahrs-Wortes wild durcheinandergewürfelt:\n\nK  –  U  –  R  –  E  –  W  –  E  –  F  –  R  –  E\n\nSetzt alle Buchstaben wieder richtig zusammen – welches Wort erleuchtet die Nacht?",
                "inputPlaceholder": "Lösungswort eingeben...",
                "acceptedAnswers": [
                    "feuerwerk",
                    "das feuerwerk",
                    "ein feuerwerk"
                ],
                "praise": "BOOM! FEUERWERK blitzschnell entwirrt!",
                "correction": "Alle Buchstaben richtig geordnet ergeben: FEUERWERK!",
                "points": 20
            },
            {
                "id": "ny_k_wombat",
                "type": "quiz",
                "kidsSolo": true,
                "stage": "Bonus-Silvester-Deck",
                "title": "🐾 Verrückter Kinder-Tier-Funfact",
                "question": "Unglaublich, aber 100 % echt: Welches knuffige Tier in Australien macht tatsächlich würfelförmige Häufchen, damit sie nicht den Hügel hinunterrollen?",
                "options": [
                    "Der Wombat",
                    "Der Pinguin",
                    "Das Känguru",
                    "Der Koala"
                ],
                "correctAnswer": 0,
                "praise": "Haha, stimmt wirklich! Der Wombat ist das einzige bekannte Tier mit Würfel-Häufchen!",
                "correction": "Kein Scherz: Der australische Wombat macht wirklich würfelförmige Häufchen!",
                "points": 15
            },
            {
                "id": "ny_2027_esc2027",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🎶 ESC 2027 am Schwarzen Meer",
                "question": "Nach Bulgariens Überraschungssieg 2026 findet der ESC im Mai 2027 am Schwarzen Meer statt – aber NICHT in der Hauptstadt Sofia! Welche bulgarische Hafenstadt erhielt den Zuschlag?",
                "options": [
                    "Burgas",
                    "Varna",
                    "Plovdiv",
                    "Dubrovnik"
                ],
                "correctAnswer": 0,
                "praise": "Top informiert! Im Mai 2027 steigt das ESC-Finale in der Arena Burgas!",
                "correction": "Die Hafenstadt Burgas am Schwarzen Meer richtet den ESC 2027 aus!",
                "points": 15
            },
            {
                "id": "ny_2027_bundespraes",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🇨🇭 Neuer Schweizer Bundespräsident 2027",
                "question": "Neben den National- und Ständeratswahlen im Oktober 2027 gibt es ab dem 1. Januar 2027 auch einen neuen Schweizer Bundespräsidenten unter dem Motto «Brücken bauen». Wer übernimmt das Amt?",
                "options": [
                    "Ignazio Cassis",
                    "Albert Rösti",
                    "Guy Parmelin",
                    "Beat Jans"
                ],
                "correctAnswer": 0,
                "praise": "Politik-Ass! Bundesrat Ignazio Cassis ist 2027 Schweizer Bundespräsident!",
                "correction": "Ignazio Cassis übernimmt ab dem 1. Januar 2027 das Bundespräsidium!",
                "points": 15
            },
            {
                "id": "ny_sport_awards26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🏆 Schweizer Sports Awards am 3. Januar 2027",
                "question": "Schon in wenigen Tagen am 3. Januar 2027 werden auf SRF die «Sports Awards 2026» verliehen! Welcher überraschende Schweizer Fussballclub ist neben der Fussball- und der Eishockey-Nati als «Team des Jahres» nominiert?",
                "options": [
                    "FC Thun",
                    "FC Aarau",
                    "FC Vaduz",
                    "FC Schaffhausen"
                ],
                "correctAnswer": 0,
                "praise": "Volltreffer! Der FC Thun steht neben den beiden Nationalteams zur Wahl!",
                "correction": "Der FC Thun wurde als «Team des Jahres 2026» nominiert!",
                "points": 15
            },
            {
                "id": "ny_kult_spiderman26",
                "type": "quiz",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕷️ Kino-Kassenmagnet Nr. 1 im Jahr 2026",
                "question": "Welcher Superheld schwang sich 2026 mit seinem neuen Kinofilm «Brand New Day» weltweit unangefochten auf Platz 1 der Kino-Jahrescharts?",
                "options": [
                    "Spider-Man",
                    "Batman",
                    "Superman",
                    "Iron Man"
                ],
                "correctAnswer": 0,
                "praise": "Bingo! «Spider-Man: Brand New Day» war der erfolgreichste Blockbuster 2026!",
                "correction": "Spider-Man landete 2026 mit «Brand New Day» auf Platz 1 der weltweiten Kinocharts!",
                "points": 15
            },
            {
                "id": "ny_p_vip_selfie",
                "type": "photo",
                "cameraMode": "user",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕶️ Bonus-Selfie 7: Das VIP-Nachbarteam-Selfie!",
                "question": "Schnappt euch kurz die Gastgeberin, den Gastgeber oder zwei Leute aus einem ANDEREN Team und macht ein gemeinsames Silvester-Friedens-Selfie!",
                "photoPrompt": "Kurz die Konkurrenz schnappen & gemeinsam lächeln!",
                "requireCaption": true,
                "praise": "Fairplay & Mega-Selfie für die Fotowand!",
                "points": 20
            },
            {
                "id": "ny_p_dance_freeze",
                "type": "photo",
                "cameraMode": "environment",
                "kidsSolo": false,
                "stage": "Bonus-Silvester-Deck",
                "title": "🕺 Bonus-Foto 8: Eingefrorene Tanzfläche!",
                "question": "Alle in eurem Team frieren gleichzeitig mitten in ihrem wildesten Silvester-Dance-Move ein – je verrückter die Pose, desto besser fürs Foto!",
                "photoPrompt": "Alle gleichzeitig einfrieren – und Klick!",
                "requireCaption": true,
                "praise": "Reif für die Silvester-Disco-Fotowand!",
                "points": 20
            }
        ]
    }
};

window.ESCAPE_DEFAULT_CONFIG = {
    "configUpdatedAt": 1797884104888,
    "activePoolPreset": "silvester2027",
    "gameTitle": "Operation Countdown 2027",
    "gameSubtitle": "Willkommen zur Silvesterparty 2026 ➔ 2027!\nUnsere Neujahrs-Zeitkapsel hat sich verriegelt: Knackt im Team in max. 45 Minuten 24 Stationen rund um den Jahresrückblick 2026, den Ausblick auf 2027, witzige Selfies & spezielle Kinder-Missionen!",
    "youngerGuestsNote": "🌟 Hinweis für Familien & Kinder: Im Spiel warten 6 speziell markierte «KINDER-MISSIONEN» – gebt dort unbedingt das Handy den Kindern, sie lösen diese ganz ohne Hilfe! Bei den 2026/2027-Fragen kombiniert ihr alle Generationen zusammen.",
    "birthdayName": "Silvester-Crew",
    "birthdayAge": 2027,
    "maxTimeMinutes": 45,
    "minGroupSize": 2,
    "maxGroupSize": 5,
    "passingPercentage": 70,
    "allowSkipAfterTries": 4,
    "supabaseUrl": "https://jxosfkupujlselogascj.supabase.co",
    "supabaseAnonKey": "sb_publishable_Hdmn0Prg5AO66K-Dys8k8A_M02FeDNm",
    "supabaseBucket": "silvester-photos",
    "supabaseConfigId": "silvester-2026-2027",
    "ntfyTopic": "silvester-countdown-2027",
    "ntfyEnabled": false,
    "treasure": {
        "style": "vault",
        "vaultCode": "2027",
        "title": "🎆 Zeitkapsel 2027 erfolgreich geknackt!",
        "storyMessage": "Grandiose Teamleistung, «{team}»! Ob Kinder, Jugendliche oder Erwachsene – ihr habt 2026 gemeinsam gemeistert, geniale Silvester-Selfies für die Fotowand geliefert und das Tor ins Jahr 2027 aufgestossen!",
        "imageUrl": "",
        "imageCaption": "Offizielle Silvester-Helden 2026 ➔ 2027!"
    },
    "reward": {
        "badgeText": "🥂 OFFIZIELLER SILVESTER-GEWINNERPASS 2027",
        "title": "🎁 Eure Team-Belohnung: Mitternachts-Schatzbox & Kinder-Überraschung!",
        "description": "Zeigt diesen freigeschalteten Bildschirm als komplettes Team beim Gastgeber vor!\n\nAuf euer Team warten:\n• 🥂 Neujahrs-Anstossen & sofortiger Musikwunsch für die Party-Playlist\n• 🎇 Für alle Kinder im Team: Griff in die Silvester-Überraschungsbox & Wunderkerzen\n• 📸 Eure besten Selfies gleich gross auf der Live-Fotowand!",
        "redeemCode": "PROST-2027-CREW",
        "pickupHint": "📍 Einlöse-Ort: Meldet euch gemeinsam beim Gastgeber mit dem Codewort «Happy 2027!»",
        "imageUrl": "",
        "imageCaption": "",
        "consolationTitle": "✨ Stark durchs Jahr 2026 gerätselt!",
        "consolationText": "Für alle 4 Zeitkapsel-Ziffern hat es ganz knapp nicht gereicht – aber eure genialen Silvester-Selfies auf der Fotowand sind unbezahlbar! Holt euch trotzdem eine kleine Überraschung beim Gastgeber ab."
    },
    "selectedTaskIds": [
        "ny_k_emoji_kino",
        "ny_ch_baschi_baby",
        "ny_p_prost_selfie",
        "ny_sport_olympia26",
        "ny_k_mario_2026",
        "ny_klatsch_dicaprio",
        "ny_kult_esc2026",
        "ny_p_kinder_grimasse",
        "ny_ch_jugendwort26",
        "ny_klatsch_beckham",
        "ny_kult_spotify26",
        "ny_p_klatsch_cover",
        "ny_sport_wm2026",
        "ny_k_code_stern",
        "ny_sport_hockey26",
        "ny_p_olympia_jubel",
        "ny_ch_hochzeit_ski",
        "ny_r_code_prost",
        "ny_2027_crans",
        "ny_p_kinder_rakete",
        "ny_2027_sternzeichen",
        "ny_2027_finsternis",
        "ny_k_handtuch",
        "ny_p_vorsatz_selfie"
    ],
    "testMode": {
        "testOnlyLock": true,
        "testVaultCode": "4826",
        "testMaxTimeMinutes": 15,
        "testTitle": "🧪 Testlauf: Silvester Escape Game",
        "testSubtitle": "Willkommen zum geheimen Technik- & Schwierigkeits-Test!\nHier prüft ihr in 8 komplett ANDEREN Test-Stationen das Niveau der Fragen, Kinder-Aufgaben, Foto-/Selfie-Uploads und die Pause-Funktion – ohne ein einziges echtes Silvester-Rätsel zu verraten!"
    },
    "githubPagesUrl": "https://mattihasprivate.github.io/Silvesterparty_2026/"
};

window.ESCAPE_TASK_POOL = [
    {
        "id": "ny_k_emoji_kino",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🦁 Emoji-Kino für die Kinder",
        "question": "Schaut euch diese 4 Emojis genau an:\n\n🦁   👑   🌅   🎶\n\nEin kleiner Löwenjunge namens Simba wächst auf und wird am Ende der stolze Herrscher über die Savanne.\n\nWie heisst dieser berühmte Film?",
        "inputPlaceholder": "Filmtitel eintippen...",
        "acceptedAnswers": [
            "der könig der löwen",
            "könig der löwen",
            "der koenig der loewen",
            "koenig der loewen",
            "löwenkönig",
            "loewenkoenig",
            "lion king",
            "the lion king"
        ],
        "praise": "BÄM! «Der König der Löwen» – super gemacht von den Kindern!",
        "correction": "Der gesuchte Film war natürlich «Der König der Löwen»!",
        "points": 15
    },
    {
        "id": "ny_ch_baschi_baby",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🍼 Schweizer Promi-Babyglück 2026",
        "question": "Im Schweizer Showbiz gab es 2026 gleich mehrfach Nachwuchs! Welcher berühmte Schweizer Mundart-Sänger wurde im April 2026 zusammen mit Alana Netzer Vater von Sohn Lennon Ron – und widmete ihm sofort den Song «Neus Läbe»?",
        "options": [
            "Baschi",
            "Bligg",
            "Gölä",
            "Luca Hänni"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Baschi feierte im April 2026 Babyglück und sang seinem Sohn gleich «Neus Läbe»!",
        "correction": "Es war Mundart-Star Baschi mit seinem Song «Neus Läbe»!",
        "points": 15
    },
    {
        "id": "ny_p_prost_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🤳 Selfie 1: Das Generationen-Prost auf 2027!",
        "question": "Schnappt euch Gläser, Becher oder Kinder-Rimuss, quetscht ALLE Teammitglieder auf EIN gemeinsames Frontkamera-Selfie und zeigt euer strahlendstes «Prost auf 2027!»-Lächeln!",
        "photoPrompt": "Alle im Team müssen aufs Selfie – tippt noch euren Silvester-Trinkspruch dazu!",
        "requireCaption": true,
        "praise": "Prost! Ein geniales Team-Selfie – direkt auf der Live-Silvester-Fotowand gespeichert!",
        "points": 20
    },
    {
        "id": "ny_sport_olympia26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "⛷️ Schweizer Olympia-Rekord in Milano Cortina 2026",
        "question": "Im Februar 2026 holte die Schweiz bei den Olympischen Winterspielen in Milano Cortina sagenhafte 23 Medaillen – neuer Schweizer Winterspiele-Rekord! Welcher junge Schweizer Ski-Abfahrer strahlte dort gleich mehrfach mit Olympiagold?",
        "options": [
            "Franjo von Allmen",
            "Beat Feuz",
            "Didier Cuche",
            "Carlo Janka"
        ],
        "correctAnswer": 0,
        "praise": "Goldrichtig! Franjo von Allmen war einer der ganz grossen Schweizer Helden von Milano Cortina 2026!",
        "correction": "Der junge Schweizer Gold-Abräumer in Milano Cortina 2026 war Franjo von Allmen!",
        "points": 15
    },
    {
        "id": "ny_k_mario_2026",
        "type": "quiz",
        "kidsSolo": true,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🌟 Kinder-Kinohit 2026 im Weltall",
        "question": "2026 stürmten Familien und Kinder die Kinos für einen riesigen Animations-Abenteuerfilm im Weltraum: Welcher weltberühmte Videospiel-Held mit roter Mütze und Schnauz flog im «... Galaxy Film» durchs All?",
        "options": [
            "Super Mario",
            "SpongeBob Schwammkopf",
            "Sonic der Igel",
            "Pikachu"
        ],
        "correctAnswer": 0,
        "praise": "Yahoo! «Der Super Mario Galaxy Film» war einer der grössten Kinder- und Familienhits 2026!",
        "correction": "Es war natürlich Super Mario im «Super Mario Galaxy Film»!",
        "points": 15
    },
    {
        "id": "ny_klatsch_dicaprio",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 1: Silvester-Warm-up & Kinder-Power",
        "title": "🥸 Virales Oscar-Meme 2026",
        "question": "Bei der 98. Oscar-Verleihung im März 2026 in Los Angeles sorgte Hollywood-Star Leonardo DiCaprio im Publikum plötzlich mit einem neuen Look für unzählige witzige Memes im Internet. Was trug er?",
        "options": [
            "Einen auffälligen neuen Schnauzer",
            "Eine knallpinke Skibrille auf dem roten Teppich",
            "Eine goldene Ritterrüstung statt Smoking",
            "Eine leuchtende grüne Neon-Perücke"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! DiCaprios neuer Schnauzer ging bei den Oscars 2026 sofort viral!",
        "correction": "Leonardo DiCaprio sorgte 2026 mit einem markanten neuen Schnauzer für die Meme-Welle des Abends!",
        "points": 15
    },
    {
        "id": "ny_kult_esc2026",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🎤 70. Eurovision Song Contest 2026 in Wien",
        "question": "Im Mai 2026 stieg in Wien das grosse 70. ESC-Jubiläum. Welches Land überraschte ganz Europa mit Sängerin Dara und dem Song «Bangaranga» – und feierte damit den allerersten ESC-Sieg seiner Geschichte?",
        "options": [
            "Bulgarien",
            "Schweden",
            "Italien",
            "Irland"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! Dara holte für Bulgarien mit 516 Punkten den historischen ersten ESC-Titel!",
        "correction": "Bulgarien gewann 2026 in Wien mit Dara und «Bangaranga» zum allerersten Mal den ESC!",
        "points": 15
    },
    {
        "id": "ny_p_kinder_grimasse",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": true,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "😜 Kinder-Regie-Selfie 2: Die Mega-Grimasse!",
        "question": "Jetzt übernehmen die Kinder das Kommando über die Handykamera! Alle Jugendlichen und Erwachsenen im Team müssen auf Kommando der Kinder ihre absolut verrückteste Silvester-Grimasse ziehen – und die Kinder schiessen das gemeinsame Selfie!",
        "photoPrompt": "Alle Zungen raus, Augen schielen oder Backen aufblasen – Klick!",
        "requireCaption": true,
        "praise": "Legendär! Dieses Grimassen-Selfie wird das Highlight auf der Silvester-Fotowand!",
        "points": 20
    },
    {
        "id": "ny_ch_jugendwort26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🗣️ Schweizer Jugendwort des Jahres 2026",
        "question": "Perfekt für Jugendliche & Erwachsene zum Diskutieren: Welcher trockene Mundart-Spruch wurde 2026 in der Deutschschweiz zum offiziellen Jugendwort des Jahres gewählt – als kurze Antwort im Sinne von «Das würde mich nerven»?",
        "options": [
            "«würd mi»",
            "«mega gschmeidig»",
            "«voll uf Zack»",
            "«super locker»"
        ],
        "correctAnswer": 0,
        "praise": "Peak! «würd mi» holte 2026 den Titel vor «nöd so deep» und «peak»!",
        "correction": "Das offizielle Deutschschweizer Jugendwort 2026 lautete ganz kurz und trocken: «würd mi»!",
        "points": 15
    },
    {
        "id": "ny_klatsch_beckham",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "📰 Promi-Klatsch & Familien-Drama 2026",
        "question": "In den Klatschspalten rund um die Welt gab es 2026 ein riesiges Boulevard-Thema: Welche berühmte britische Promi-Familie sorgte wochenlang für Schlagzeilen wegen eines öffentlichen Familienstreits rund um den ältesten Sohn Brooklyn?",
        "options": [
            "Familie Beckham",
            "Familie Clooney",
            "Familie Bieber",
            "Familie Federer"
        ],
        "correctAnswer": 0,
        "praise": "Klatsch-Profis! Der Familienzwist im Hause Beckham rund um Sohn Brooklyn füllte 2026 alle Magazine!",
        "correction": "Es ging 2026 um die weltberühmte Familie Beckham und Sohn Brooklyn!",
        "points": 15
    },
    {
        "id": "ny_kult_spotify26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "🎧 Spotify-Jahrescharts Schweiz 2026",
        "question": "Welcher lateinamerikanische Weltstar dominierte 2026 die Schweizer Spotify-Charts nach Belieben und schnappte sich mit dem Hit «DtMF» Platz 1 der meistgestreamten Songs der Schweiz?",
        "options": [
            "Bad Bunny",
            "Ed Sheeran",
            "Robbie Williams",
            "Helene Fischer"
        ],
        "correctAnswer": 0,
        "praise": "Musik-Kenner! Bad Bunny holte sich 2026 sowohl Song #1 («DtMF») als auch Album #1 in der Schweiz!",
        "correction": "Bad Bunny war 2026 mit «DtMF» die klare Nummer 1 der Schweizer Spotify-Jahrescharts!",
        "points": 15
    },
    {
        "id": "ny_p_klatsch_cover",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Sektor 2: 2026 – Promis, Klatsch & Kultur",
        "title": "📸 Foto 3: Euer Promi-Klatsch-Cover 2027!",
        "question": "Stellt als Team ein dramatisches Schweizer Promi-Magazin-Titelbild nach: Schock-Blick, Paparazzi-Pose, rote-Teppich-Glamour oder heimliches Getuschel!\n\nSchreibt eure lustigste erfundene Klatsch-Schlagzeile für 2027 in die Bildunterschrift!",
        "photoPrompt": "Drückt auf den Auslöser & erfindet eine legendäre Boulevard-Schlagzeile!",
        "requireCaption": true,
        "praise": "Exklusiv-Story im Kasten! Die Paparazzi auf der Fotowand rasten aus!",
        "points": 20
    },
    {
        "id": "ny_sport_wm2026",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "⚽ Fussball-WM 2026 in USA, Kanada & Mexiko",
        "question": "Die erste Fussball-WM mit 48 Teams brachte der Schweizer Nati einen starken Viertelfinal-Einzug! Doch wer gewann das dramatische Finale in New York gegen Titelverteidiger Argentinien mit 1:0 nach Verlängerung?",
        "options": [
            "Spanien",
            "Brasilien",
            "Frankreich",
            "England"
        ],
        "correctAnswer": 0,
        "praise": "Olé! Spanien holte sich im Juli 2026 gegen Argentinien seinen zweiten Weltmeistertitel!",
        "correction": "Spanien besiegte Argentinien nach Verlängerung und wurde Fussball-Weltmeister 2026!",
        "points": 15
    },
    {
        "id": "ny_k_code_stern",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "⭐ Kinder-Geheimcode aus 5 Wörtern",
        "question": "Nehmt von jeder Antwort immer nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein 5-Buchstaben-Wort:\n\n1. Tier ohne Beine, das «Ssssss» zischt\n2. Grosse orange-schwarz gestreifte Raubkatze\n3. Riesiges graues Landtier mit langem Rüssel\n4. Bunter Bogen am Himmel nach Sonne und Regen\n5. Grosses graues Tier mit Horn auf der Nase\n\nWelches leuchtende Wort entsteht?",
        "inputPlaceholder": "Lösungswort eintippen...",
        "acceptedAnswers": [
            "stern",
            "der stern",
            "ein stern"
        ],
        "praise": "Super gelöst! Schlange – Tiger – Elefant – Regenbogen – Nashorn ergibt STERN!",
        "correction": "Die Anfangsbuchstaben von Schlange, Tiger, Elefant, Regenbogen und Nashorn ergeben STERN!",
        "points": 20
    },
    {
        "id": "ny_sport_hockey26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🏒 Heim-Eishockey-WM 2026 in Zürich & Fribourg",
        "question": "Im Mai 2026 bebten die Stadien in Zürich und Fribourg: Die Schweizer Eishockey-Nati gewann bei ihrer Heim-WM nach einem Krimi gegen Finnland Silber – und schaffte direkt danach trotzdem eine historische Premiere. Welche?",
        "options": [
            "Die Schweiz übernahm erstmals in ihrer Geschichte Platz 1 der Eishockey-Weltrangliste",
            "Das Turnier wurde als erstes Spiel überhaupt auf echtem See-Eis beendet",
            "Die Nati erhielt automatisch ein Freilos direkt für den WM-Final 2027",
            "Der Spielpuck wurde nach dem Finale im Zürcher Zoo ausgestellt"
        ],
        "correctAnswer": 0,
        "praise": "Hopp Schwiiz! Dank drei WM-Finals in Folge kletterte die Schweiz 2026 erstmals auf Weltranglisten-Platz 1!",
        "correction": "Trotz knapper Final-Niederlage übernahm die Schweiz nach der Heim-WM erstmals Platz 1 der IIHF-Weltrangliste!",
        "points": 15
    },
    {
        "id": "ny_p_olympia_jubel",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🏅 Foto 4: Goldmedaillen-Siegerehrung!",
        "question": "Jetzt wird gejubelt wie bei den 23 Schweizer Olympia-Medaillen 2026! Eine Person aus eurem Team stellt sich aufs «Gold-Podest» – zum Beispiel ein Kissen, Hocker oder eine Treppenstufe – und beisst in eine imaginäre Medaille, während alle anderen wie Fans im Zielraum toben!",
        "photoPrompt": "Kissen oder Stufe suchen, Gold-Pose einnehmen und Jubel-Foto knipsen!",
        "requireCaption": true,
        "praise": "Goldmedaille in der B-Note! Direkt auf eure Live-Silvester-Fotowand hochgeladen!",
        "points": 20
    },
    {
        "id": "ny_ch_hochzeit_ski",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "💍 Schweizer Ski-Traumhochzeit 2026",
        "question": "Nach ihrem Rücktritt vom Spitzensport feierte eine bekannte Schweizer Ski-Abfahrerin im Oktober 2026 ihre Traumhochzeit vor herrlicher Bergkulisse – mit zahlreichen Ski-Kolleginnen wie Michelle Gisin unter den Gästen. Wer gab das Ja-Wort?",
        "options": [
            "Joana Hählen",
            "Wendy Holdener",
            "Corinne Suter",
            "Camille Rast"
        ],
        "correctAnswer": 0,
        "praise": "Romantisch & gewusst! Joana Hählen feierte im Oktober 2026 ihre Berg-Traumhochzeit!",
        "correction": "Es war die ehemalige Schweizer Ski-Abfahrerin Joana Hählen!",
        "points": 15
    },
    {
        "id": "ny_r_code_prost",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Sektor 3: Sport-Highlights 2026 & Codes",
        "title": "🔐 Der 5-Buchstaben-Jahresrückblick-Code",
        "question": "Kombiniert gemeinsam aus allen Generationen! Nehmt jeweils nur den ALLERERSTEN Buchstaben jeder Antwort:\n\n1. US-Rocksängerin, die 2026 überraschend ihre Trennung von Carey Hart bekannt gab\n2. Steigt an Silvester um Mitternacht bunt leuchtend in den Nachthimmel\n3. Berühmte goldene Film-Trophäe, die im März 2026 zum 98. Mal verliehen wurde\n4. Land, das im Juli 2026 die Fussball-Weltmeisterschaft gewann\n5. Kurzvideo-App für vertikale Handy-Clips mit schwarzem Musiknoten-Logo\n\nWelcher klassische Silvester-Ruf entsteht?",
        "inputPlaceholder": "5-Buchstaben-Ruf eingeben...",
        "acceptedAnswers": [
            "prost",
            "prost!"
        ],
        "praise": "PROST! Pink – Rakete – Oscar – Spanien – TikTok! Perfekt kombiniert!",
        "correction": "Die Anfangsbuchstaben von Pink, Rakete, Oscar, Spanien und TikTok ergeben PROST!",
        "points": 20
    },
    {
        "id": "ny_2027_crans",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🎿 Schweizer Sport-Megahighlight im Februar 2027",
        "question": "Schon in wenigen Wochen wartet das grösste Winter-Heimfest des Jahres 2027! Genau 40 Jahre nach dem legendären Skifest von 1987 kehren die Alpinen Ski-Weltmeisterschaften im Februar 2027 ins Wallis zurück. In welchem Ort steigen die Rennen?",
        "options": [
            "Crans-Montana",
            "St. Moritz",
            "Wengen",
            "Adelboden"
        ],
        "correctAnswer": 0,
        "praise": "Heimspiel! Vom 1. bis 14. Februar 2027 wird Crans-Montana zum Mittelpunkt der Skiwelt!",
        "correction": "Die Alpine Ski-WM 2027 findet im Februar im Walliser Ferienort Crans-Montana statt!",
        "points": 15
    },
    {
        "id": "ny_p_kinder_rakete",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": true,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🚀 Kinder-Regie-Foto 5: Die menschliche Silvester-Rakete!",
        "question": "Noch einmal Kinder-Power! Die Kinder im Team dirigieren alle Jugendlichen & Erwachsenen so, dass euer ganzes Team zusammen wie eine startende Silvester-Rakete oder ein explodierendes Feuerwerk aussieht – alle Arme hoch in die Luft und Foto schiessen!",
        "photoPrompt": "3 – 2 – 1 – Zündung! Knipst eure menschliche Silvester-Rakete!",
        "requireCaption": true,
        "praise": "WOOOSH! Was für ein Feuerwerk – ab auf die Silvester-Fotowand damit!",
        "points": 20
    },
    {
        "id": "ny_2027_sternzeichen",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🏮 Chinesisches Horoskop für 2027",
        "question": "Am 6. Februar 2027 endet im chinesischen Kalender das rasante Jahr des Feuer-Pferdes. Welches Tier prägt laut chinesischem Tierkreis das neue Jahr 2027 – und steht für Kreativität, Harmonie und Zusammenhalt?",
        "options": [
            "Die Feuer-Ziege (auch Schaf genannt)",
            "Der Wasser-Drache",
            "Der Gold-Tiger",
            "Der Metall-Hase"
        ],
        "correctAnswer": 0,
        "praise": "Stark! 2027 ist das chinesische Jahr der Feuer-Ziege – beste Aussichten für Zusammenhalt!",
        "correction": "Ab dem 6. Februar 2027 beginnt im chinesischen Kalender das Jahr der Feuer-Ziege!",
        "points": 15
    },
    {
        "id": "ny_2027_finsternis",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🌑 Jahrhundert-Spektakel am Himmel im August 2027",
        "question": "Rot im Kalender für den 2. August 2027 anstreichen! Auf welches aussergewöhnliche Naturschauspiel freuen sich Sternenfans, das Südspanien und Ägypten für über 6 Minuten verdunkelt und auch in der Schweiz partiell sichtbar ist?",
        "options": [
            "Eine spektakuläre totale Sonnenfinsternis",
            "Ein rosafarbener Vollmond, der drei ganze Tage nicht untergeht",
            "Die Rückkehr des Halleyschen Kometen dicht über den Alpen",
            "Ein weltweiter Schneesturm mitten im Hochsommer"
        ],
        "correctAnswer": 0,
        "praise": "Astronomie-Profis! Am 2. August 2027 erwartet uns eine der längsten Sonnenfinsternisse dieses Jahrhunderts!",
        "correction": "Am 2. August 2027 findet eine beeindruckende Sonnenfinsternis statt!",
        "points": 15
    },
    {
        "id": "ny_k_handtuch",
        "type": "brainteaser",
        "answerMode": "choice",
        "kidsSolo": true,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🛁 Kinder-Scherzrätsel ohne Hilfe",
        "question": "Ein geniales Rätsel, bei dem Kinder oft viel schneller schalten als die Erwachsenen:\n\nWas wird immer nasser, je mehr es trocknet?",
        "options": [
            "Ein Handtuch",
            "Ein Regenschirm",
            "Ein Goldfisch",
            "Eine Regenwolke"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! Je mehr ein Handtuch abtrocknet, desto nasser wird es selbst!",
        "correction": "Ganz klar: Ein Handtuch wird umso nasser, je mehr es abtrocknet!",
        "points": 15
    },
    {
        "id": "ny_p_vorsatz_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Sektor 4: Countdown ins neue Jahr 2027",
        "title": "🤳 Selfie 6: Euer Neujahrs-Vorsatz für 2027!",
        "question": "Finale Selfie-Mission vor der Zeitkapsel! Schnappt euch einen witzigen Gegenstand aus der Party-Umgebung, macht ein letztes strahlendes Team-Selfie damit und verratet in der Bildunterschrift euren ehrlichsten oder lustigsten Neujahrs-Vorsatz für 2027!",
        "photoPrompt": "Alle Köpfe zusammenstecken, Gegenstand hochhalten & Vorsatz eintippen!",
        "requireCaption": true,
        "praise": "Unvergesslich! Alle 6 Foto- & Selfie-Erinnerungen sind gesichert – jetzt ab zur Zeitkapsel 2027!",
        "points": 20
    },
    {
        "id": "ny_r_anagramm_feuerwerk",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🎆 Verdrehter Mitternachts-Code",
        "question": "Ein Silvester-Zauber hat alle Buchstaben dieses klassischen Neujahrs-Wortes wild durcheinandergewürfelt:\n\nK  –  U  –  R  –  E  –  W  –  E  –  F  –  R  –  E\n\nSetzt alle Buchstaben wieder richtig zusammen – welches Wort erleuchtet die Nacht?",
        "inputPlaceholder": "Lösungswort eingeben...",
        "acceptedAnswers": [
            "feuerwerk",
            "das feuerwerk",
            "ein feuerwerk"
        ],
        "praise": "BOOM! FEUERWERK blitzschnell entwirrt!",
        "correction": "Alle Buchstaben richtig geordnet ergeben: FEUERWERK!",
        "points": 20
    },
    {
        "id": "ny_k_wombat",
        "type": "quiz",
        "kidsSolo": true,
        "stage": "Bonus-Silvester-Deck",
        "title": "🐾 Verrückter Kinder-Tier-Funfact",
        "question": "Unglaublich, aber 100 % echt: Welches knuffige Tier in Australien macht tatsächlich würfelförmige Häufchen, damit sie nicht den Hügel hinunterrollen?",
        "options": [
            "Der Wombat",
            "Der Pinguin",
            "Das Känguru",
            "Der Koala"
        ],
        "correctAnswer": 0,
        "praise": "Haha, stimmt wirklich! Der Wombat ist das einzige bekannte Tier mit Würfel-Häufchen!",
        "correction": "Kein Scherz: Der australische Wombat macht wirklich würfelförmige Häufchen!",
        "points": 15
    },
    {
        "id": "ny_2027_esc2027",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🎶 ESC 2027 am Schwarzen Meer",
        "question": "Nach Bulgariens Überraschungssieg 2026 findet der ESC im Mai 2027 am Schwarzen Meer statt – aber NICHT in der Hauptstadt Sofia! Welche bulgarische Hafenstadt erhielt den Zuschlag?",
        "options": [
            "Burgas",
            "Varna",
            "Plovdiv",
            "Dubrovnik"
        ],
        "correctAnswer": 0,
        "praise": "Top informiert! Im Mai 2027 steigt das ESC-Finale in der Arena Burgas!",
        "correction": "Die Hafenstadt Burgas am Schwarzen Meer richtet den ESC 2027 aus!",
        "points": 15
    },
    {
        "id": "ny_2027_bundespraes",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🇨🇭 Neuer Schweizer Bundespräsident 2027",
        "question": "Neben den National- und Ständeratswahlen im Oktober 2027 gibt es ab dem 1. Januar 2027 auch einen neuen Schweizer Bundespräsidenten unter dem Motto «Brücken bauen». Wer übernimmt das Amt?",
        "options": [
            "Ignazio Cassis",
            "Albert Rösti",
            "Guy Parmelin",
            "Beat Jans"
        ],
        "correctAnswer": 0,
        "praise": "Politik-Ass! Bundesrat Ignazio Cassis ist 2027 Schweizer Bundespräsident!",
        "correction": "Ignazio Cassis übernimmt ab dem 1. Januar 2027 das Bundespräsidium!",
        "points": 15
    },
    {
        "id": "ny_sport_awards26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🏆 Schweizer Sports Awards am 3. Januar 2027",
        "question": "Schon in wenigen Tagen am 3. Januar 2027 werden auf SRF die «Sports Awards 2026» verliehen! Welcher überraschende Schweizer Fussballclub ist neben der Fussball- und der Eishockey-Nati als «Team des Jahres» nominiert?",
        "options": [
            "FC Thun",
            "FC Aarau",
            "FC Vaduz",
            "FC Schaffhausen"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Der FC Thun steht neben den beiden Nationalteams zur Wahl!",
        "correction": "Der FC Thun wurde als «Team des Jahres 2026» nominiert!",
        "points": 15
    },
    {
        "id": "ny_kult_spiderman26",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕷️ Kino-Kassenmagnet Nr. 1 im Jahr 2026",
        "question": "Welcher Superheld schwang sich 2026 mit seinem neuen Kinofilm «Brand New Day» weltweit unangefochten auf Platz 1 der Kino-Jahrescharts?",
        "options": [
            "Spider-Man",
            "Batman",
            "Superman",
            "Iron Man"
        ],
        "correctAnswer": 0,
        "praise": "Bingo! «Spider-Man: Brand New Day» war der erfolgreichste Blockbuster 2026!",
        "correction": "Spider-Man landete 2026 mit «Brand New Day» auf Platz 1 der weltweiten Kinocharts!",
        "points": 15
    },
    {
        "id": "ny_p_vip_selfie",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕶️ Bonus-Selfie 7: Das VIP-Nachbarteam-Selfie!",
        "question": "Schnappt euch kurz die Gastgeberin, den Gastgeber oder zwei Leute aus einem ANDEREN Team und macht ein gemeinsames Silvester-Friedens-Selfie!",
        "photoPrompt": "Kurz die Konkurrenz schnappen & gemeinsam lächeln!",
        "requireCaption": true,
        "praise": "Fairplay & Mega-Selfie für die Fotowand!",
        "points": 20
    },
    {
        "id": "ny_p_dance_freeze",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Bonus-Silvester-Deck",
        "title": "🕺 Bonus-Foto 8: Eingefrorene Tanzfläche!",
        "question": "Alle in eurem Team frieren gleichzeitig mitten in ihrem wildesten Silvester-Dance-Move ein – je verrückter die Pose, desto besser fürs Foto!",
        "photoPrompt": "Alle gleichzeitig einfrieren – und Klick!",
        "requireCaption": true,
        "praise": "Reif für die Silvester-Disco-Fotowand!",
        "points": 20
    }
];

window.ESCAPE_TEST_TASKS = [
    {
        "id": "test_k_emoji_eis",
        "type": "riddle",
        "kidsSolo": true,
        "stage": "Test-Sektor 1: Kinder-Test",
        "title": "❄️ Kinder-Test: Welcher Film ist das?",
        "question": "Schaut euch diese 4 Emojis genau an:\n\n❄️   👸   ⛄   🎶\n\nZwei Schwestern namens Elsa und Anna erleben ein magisches Winter-Abenteuer mit einem lustigen Schneemann namens Olaf.\n\nWie heisst dieser berühmte Film?",
        "inputPlaceholder": "Filmtitel eintippen...",
        "acceptedAnswers": [
            "die eiskönigin",
            "eiskönigin",
            "die eiskoenigin",
            "eiskoenigin",
            "frozen"
        ],
        "praise": "Super! «Die Eiskönigin» (Frozen) – Test-Station 1 bestanden!",
        "correction": "Der gesuchte Film war «Die Eiskönigin» (Frozen)!",
        "points": 15
    },
    {
        "id": "test_ch_federer_muenze",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 1: Schweizer Promi-Niveau",
        "title": "🪙 Schweizer Star auf echter Silbermünze",
        "question": "Welcher berühmte Schweizer Sport-Superstar erhielt als erster lebender Mensch überhaupt eine offizielle 20-Franken-Silbermünze der Schweizer Münzstätte Swissmint?",
        "options": [
            "Roger Federer",
            "DJ BoBo",
            "Granit Xhaka",
            "Bernhard Russi"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer! Roger Federer bekam als erster lebender Mensch eine offizielle Swissmint-Gedenkmünze!",
        "correction": "Es war Tennis-Legende Roger Federer!",
        "points": 15
    },
    {
        "id": "test_p_selfie_test",
        "type": "photo",
        "cameraMode": "user",
        "kidsSolo": false,
        "stage": "Test-Sektor 2: Selfie-Upload-Test",
        "title": "🤳 Technik-Test 1: Frontkamera-Selfie!",
        "question": "Testet hier direkt die Selfie-Kamera und den Live-Upload auf die Fotowand: Streckt die Daumen hoch, lächelt in die Kamera und schickt euer Test-Selfie ab!",
        "photoPrompt": "Testet die Selfie-Kamera + Bildunterschrift – das Foto landet als [TEST] auf der Fotowand!",
        "requireCaption": true,
        "praise": "Perfekt! Euer Test-Selfie wurde komprimiert und übertragen!",
        "points": 20
    },
    {
        "id": "test_kult_taylor",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 2: Klatsch- & Kultur-Niveau",
        "title": "🎤 Rekord-Tournee im Zürcher Letzigrund",
        "question": "Welche US-Pop-Ikone sorgte mit ihrer weltweiten Rekord-Stadiontournee «The Eras Tour» und bunten Freundschaftsarmbändern auch im ausverkauften Zürcher Letzigrund für Ausnahmezustand?",
        "options": [
            "Taylor Swift",
            "Shakira",
            "Rihanna",
            "Adele"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! Taylor Swift füllte mit «The Eras Tour» weltweit die Stadien – auch in Zürich!",
        "correction": "Es war Taylor Swift mit ihrer «The Eras Tour»!",
        "points": 15
    },
    {
        "id": "test_sport_lauberhorn",
        "type": "quiz",
        "kidsSolo": false,
        "stage": "Test-Sektor 3: Sport-Niveau",
        "title": "⛷️ Kult-Sprung «Hundschopf» in den Alpen",
        "question": "Bei welchem weltberühmten Ski-Klassiker im Berner Oberland stürzen sich die Abfahrer über den spektakulären «Hundschopf» und durch das enge «Kernen-S» ins Tal?",
        "options": [
            "Lauberhornrennen in Wengen",
            "Hahnenkammrennen in Kitzbühel",
            "Chuenisbärgli in Adelboden",
            "Corviglia in St. Moritz"
        ],
        "correctAnswer": 0,
        "praise": "Stark! Die Lauberhorn-Abfahrt in Wengen ist die längste Weltcup-Abfahrt der Welt!",
        "correction": "Hundschopf und Kernen-S gehören zum legendären Lauberhornrennen in Wengen!",
        "points": 15
    },
    {
        "id": "test_r_code_musik",
        "type": "riddle",
        "kidsSolo": false,
        "stage": "Test-Sektor 3: Wortcode-Niveau",
        "title": "🔐 Test-Wortcode aus 5 Anfangsbuchstaben",
        "question": "Nehmt von jeder der 5 Antworten nur den ALLERERSTEN Buchstaben und lest sie der Reihe nach als ein Wort:\n\n1. Himmelskörper, der nachts leuchtend um die Erde kreist\n2. Zeigt dir am Handgelenk die genaue Zeit an\n3. Das Land mit dem weissen Kreuz auf rotem Grund\n4. Nachbarland in Stiefelform, berühmt für Pizza und Pasta\n5. Dort schaut man neue Filme mit Popcorn auf riesiger Leinwand\n\nWelches 5-Buchstaben-Wort entsteht?",
        "inputPlaceholder": "5-Buchstaben-Wort eintippen...",
        "acceptedAnswers": [
            "musik",
            "die musik"
        ],
        "praise": "BÄM! Mond – Uhr – Schweiz – Italien – Kino ergibt MUSIK!",
        "correction": "Die Anfangsbuchstaben von Mond, Uhr, Schweiz, Italien und Kino ergeben MUSIK!",
        "points": 20
    },
    {
        "id": "test_k_schluessel",
        "type": "brainteaser",
        "answerMode": "choice",
        "kidsSolo": true,
        "stage": "Test-Sektor 4: Kinder-Denksport-Test",
        "title": "🎼 Kinder-Scherzrätsel (Test)",
        "question": "Welcher Schlüssel passt in kein einziges Türschloss, gehört aber trotzdem ganz an den Anfang jedes Notenblattes?",
        "options": [
            "Der Violinschlüssel",
            "Der Hausschlüssel",
            "Der Autoschlüssel",
            "Der Schraubenschlüssel"
        ],
        "correctAnswer": 0,
        "praise": "Haha, genau! Der Violinschlüssel öffnet nur Musikstücke!",
        "correction": "Gemeint war natürlich der Violinschlüssel!",
        "points": 15
    },
    {
        "id": "test_p_tisch_foto",
        "type": "photo",
        "cameraMode": "environment",
        "kidsSolo": false,
        "stage": "Test-Sektor 4: Pause- & Rückkamera-Test",
        "title": "📸 Technik-Test 2: Pause prüfen & Tisch-Foto!",
        "question": "1. Tippt bitte zuerst oben rechts kurz auf «⏸️ Pause» (prüft, ob der Timer stoppt und das Rätsel verdeckt wird) und klickt danach wieder auf «Weiterspielen»!\n\n2. Knipst dann mit der Rückkamera ein schnelles Test-Foto von einem beliebigen Gegenstand auf eurem Tisch (z.B. Tasse, Glas oder Stift)!",
        "photoPrompt": "Kurz Pause testen ➔ Foto knipsen ➔ Feedback in die Bildunterschrift schreiben!",
        "requireCaption": true,
        "praise": "Super getestet! Jetzt geht es weiter zum Test-Tresor (Code erscheint oben in der Leiste)!",
        "points": 20
    }
];

