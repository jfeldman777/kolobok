"use strict";

(function (global) {
  const LANG_KEY = "kolobok-2026-lang";

  const STRINGS = {
    ru: {
      pageTitle: "Колобок и его команда",
      quickNavAria: "Быстрая навигация",
      navHomeAriaFull: "Вернуться на главную",
      navHomeTitle: "На главную",
      navRulesAria: "Показать правила",
      navRulesTitle: "Правила",
      discourseFabAria: "Вернуться в Дискурс",
      labelPlayerName: "Имя игрока",
      placeholderEnterName: "Введи имя",
      labelBoardSize: "Размер доски",
      labelWalls: "Стен",
      labelStartStage: "Начальный этап",
      btnExtrasSetup: "+ Дополнительно — число NPC",
      btnGamepadSetupFull: "🎮 Геймпад — настройка и проверка",
      labelRecording: "Запись",
      recordHintHtml: "Писать партию — потом <b>«Сохранить запись»</b> в меню игры и отправить файл в мессенджер",
      btnOpenReplay: "Открыть запись (.json) — просмотр на этом устройстве",
      btnSaveReplaySetup: "💾 Сохранить накопленную запись (.json)",
      replayFileHint: "Файл можно прикрепить в Telegram / почту и открыть на телефоне или ПК через кнопку выше. В просмотре: стрелки ◀ ▶ на клавиатуре, кнопки на панели.",
      btnStartGame: "Начать игру",
      btnLeaderboard: "🏆 Таблица чемпионов",
      leaderboardTitle: "🏆 Таблица чемпионов",
      stageLabel: "Этап",
      btnMenuDesktop: "☰ Меню",
      ariaMenu: "Меню",
      replayToolbarAria: "Просмотр записи",
      titleFrameBack: "Кадр назад (←)",
      titleFrameForward: "Кадр вперёд (→)",
      titleAutoPlay: "Автопрокрутка кадров",
      btnAutoPlay: "▶ Авто",
      btnAutoStop: "⏸ Авто",
      btnExitReplay: "Выход",
      ariaBoard: "Игровое поле",
      ariaStage9Digits: "Цифры режима этапа 9",
      btnStop: "⏸ Стоп",
      btnResume: "▶ Продолжить",
      btnResetStageMenu: "↺ Сброс этапа",
      btnRulesMenu: "? Правила",
      btnToStart: "⏮ В начало",
      btnSettings: "⚙ Настройки",
      btnGamepadSetupMenu: "🎮 Геймпад — настройка",
      btnSaveReplayMenu: "💾 Сохранить запись для отправки (.json)",
      btnCloseMenu: "Закрыть",
      ariaClose: "Закрыть",
      gamepadSetupTitle: "Геймпад — настройка",
      gamepadSetupHintHtml: "<b>Телефон / планшет:</b> сопрягите контроллер по Bluetooth в настройках системы, откройте эту страницу в браузере и понажимайте кнопки на геймпаде — ниже должны меняться оси и D‑pad. <b>Компьютер:</b> USB или Bluetooth; этапы 1–8 — стик и D‑pad как стрелки; этап 9 — D‑pad/стик подсвечивают ячейку на экране, кнопка <b>A</b> выбирает цифру (или цифры с клавиатуры). Дополнительно можно открыть страницу с <b>?gamepaddebug=1</b> — панель в углу экрана.",
      gamepadSetupWaiting: "Подключите геймпад и нажмите любую кнопку…",
      btnDone: "Готово",
      helpStage9Title: "Этап 9 — правила",
      helpStage9Text1: "На этом этапе сравниваются не команды, а только максимумы. Вы можете назначить колобку цифру уровня от 1 до 8, а дальше он живёт своей жизнью. Цель — колобок должен добраться до центра и не погибнуть.",
      helpStage9Text2Html: "<b>Запись партии:</b> галочка «Писать партию» на экране перед «Начать игру»; в меню <b>☰</b> — «Сохранить запись (.json)». Чужой файл — кнопка «Открыть запись» на экране настроек. По умолчанию запись выключена.",
      helpFullTitle: "🎮 Правила",
      helpGoalTitle: "Цель",
      helpGoalText: "Провести героя из левого верхнего угла в правый нижний (ФИНИШ), собрав всех персонажей в правильном порядке.",
      helpControlsTitle: "Управление",
      helpControlsHtml: "<b>Этапы 1–8:</b> стрелки на клавиатуре, кнопки ↑↓←→ на экране, цифры <b>8·4·6·2</b> на NumPad и диагонали <b>7·9·1·3</b> там, где разрешено. <b>Геймпад:</b> на <b>телефоне или планшете</b> сопрягите контроллер по <b>Bluetooth</b> (или USB OTG, если поддерживается) и откройте игру в браузере — левый/правый <b>стик</b> и <b>D‑pad</b> дают те же ходы, что стрелки (понажимайте кнопки на геймпаде, если поле не реагирует). <b>На компьютере</b> подключите геймпад по USB или Bluetooth в системе — то же управление; для проверки осей и кнопок откройте страницу с параметром <b>?gamepaddebug=1</b> в адресе. <b>Этап 9:</b> цифры режима — с клавиатуры или сетка <b>1…9</b> и <b>0</b> на экране (телефон); на геймпаде <b>D‑pad</b> / стик двигают подсветку, кнопка <b>A</b> (нижняя лицевая) подтверждает выбор. <b>Enter</b> — сброс этапа. <b>Пробел</b> (ПК) — пауза герой и NPC.",
      helpRecordTitle: "Запись партии и файл .json",
      helpRecordHtml: "По умолчанию запись <b>выключена</b>. Чтобы сохранить партию: на экране <b>перед «Начать игру»</b> отметьте <b>«Писать партию»</b> (галочка запоминается в браузере), затем начните игру. Во время игры откройте меню <b>☰</b> и нажмите <b>«Сохранить запись для отправки (.json)»</b> — браузер скачает файл; его можно отправить в мессенджер или открыть на другом устройстве. На том же экране настроек кнопка <b>«Открыть запись (.json)»</b> включает просмотр: кнопки ◀ ▶ или стрелки ← → на клавиатуре (когда закрыты меню и эта справка). Запись в памяти пропадает после <b>обновления страницы</b> или полного «В начало» без предварительного сохранения файла.",
      helpTorusTitle: "Этапы 7–8 — склейка краёв",
      helpTorusText: "Стороны доски соединены как у тора: шаг <b>вверх</b> с верхнего ряда переносит на нижний, <b>вниз</b> с нижнего — на верхний; шаг <b>вправо</b> с правого столбца переносит к левому краю, <b>влево</b> с левого — к правому. Так же двигаются к-2, к-3, к-4, к-5 и к-6 (и к-7, но для неё и стены проходимы). Края поля на экране обозначены оранжевым пунктиром.",
      helpCharactersTitle: "Персонажи",
      helpCharactersIntroHtml: "По умолчанию не больше трёх штук каждого вида (у к-4 — две пары); в игровом меню <b>«Дополнительно — число NPC»</b> задаёт пределы (1…12, пары к-4 до 8). Кнопка <b>«Применить на поле»</b> пересобирает текущий этап с этими числами; отдельной «Сохранить» нет — значения с ползунков запоминаются сами.",
      badgeK1: "к-1 фиолетовые",
      badgeK2: "к-2 красные",
      badgeK3: "к-3 зелёные",
      badgeK4: "к-4 синие",
      badgeK5: "к-5 оранжевые",
      badgeK6: "к-6 сиреневые",
      badgeK7: "к-7 бирюзовые",
      helpK1Html: "сидят в закутке («углу») поля. <b>Не двигаются.</b>",
      helpK2Html: "ходят <b>в два раза реже</b> остальных NPC (раз в два тика), закрашивают поле <b>своим</b> цветом, стараются не заходить на уже закрашенные свои клетки, если есть свободная незакрашенная, и <b>не входят на территорию чужих двоек</b>.",
      helpK3Html: "движутся по прямой, отскакивают от стен.",
      helpK4Html: "ходят парами по двум соседним рядам.",
      helpK5Html: "прыгают сквозь стены, клетка приземления вспыхивает красным.",
      helpK6Html: "этапы 7–8. Ходят, как король в шахматах (на одну клетку во все стороны, включая диагонали). Стараются уклониться от войны и поглотить младших. На этапе 7 сначала ходят все к-6, затем остальные NPC, затем снова к-6; на этапе 8 перед ними ходят к-7.",
      helpK7Html: "только этап 8. Ходят, как шахматный король, по полу и стенам; <b>предпочитают стенки</b> и <b>стараются не возвращаться</b> на уже пройденные клетки (если некуда — допускают повтор). См. вытягивание из стены в описании этапа 8.",
      helpNumbersTitle: "Числа на шариках",
      helpNumbersHtml: "<b>Колобок</b> на поле без цифры на фигуре; в <b>верхней строке</b> — одна цифра текущего уровня. У остальных — «пенал» цифр на фишке; при встрече <b>герой ↔ фишка</b> учитываются только <b>максимумы</b> наборов. Если максимум фишки ровно на 1 больше максимума героя, герой <b>не гибнет</b>: с фишки снимается одна верхняя цифра пенала (как «минус один» по силе). При встрече <b>двух фишек</b> — все цифры пенала.",
      helpStage9K1K2Title: "Этап 9 — к‑1 и к‑2",
      helpStage9K1K2Html: "На поле одна <b>к‑1</b> и одна <b>к‑2</b>, FIN в центре. Сброс уровня героя: <b>0</b> или уровень этапа <b>9</b>. <b>1</b> — замереть как к‑1; <b>2</b> — ходить и закрашивать как к‑2 (см. таблицу ниже).",
      helpStage9MovementTitle: "Движение фишек и героя на этапе 9 (клавиши 1…8, 0 — сброс к уровню этапа)",
      helpStage9MovementIntroHtml: "<b>NPC</b> — как в тике игры; <b>герой</b> — на этапе 9 режим задаётся <b>цифрами 0…9</b> (клавиатура, сетка на телефоне, геймпад — см. выше); <b>на этапах 1–8</b> — шаги стрелками / 8·4·6·2 на NumPad; уровни <b>6</b> и <b>7</b> дают ещё диагонали NumPad 7·9·1·3.",
      helpS9K1Html: "<b>к‑1</b> — не ходят, сидят в углу/закутке. <b>Герой «1»</b> на этапе&nbsp;9: <b>не ходит</b> — остаётся там, где перешёл в режим «1» (как неподвижная к‑1).",
      helpS9K2Html: "<b>к‑2</b> — в два раза медленнее остальных, закрашивают клетки своим цветом, не на чужую раскраску, по возможности не на свою уже закрашенную. <b>Герой «2»</b> на этапе&nbsp;9 — то же: <b>каждый второй</b> ваш ортогональный ход срабатывает, закраска как у первой к‑2 (красный оттенок), те же ограничения по клеткам.",
      helpS9K3Html: "<b>к‑3</b> — по прямой до отскока от стены. <b>Герой «3»:</b> только ортогонально, без инерции отскока (каждый ход вы задаёте направление).",
      helpS9K4Html: "<b>к‑4</b> — две связанные фишки сдвигаются вдоль коридора. <b>Герой «4»:</b> один на поле — только ортогональные шаги, не «пара».",
      helpS9K5Html: "<b>к‑5</b> — прыжок по лучу до ближайшего пола через стены. <b>Герой «5»:</b> ортогонально по одной клетке, без прыжков через стены.",
      helpS9K6Html: "<b>к‑6</b> — король, 8 направлений; на 7–8 ещё тор. <b>Герой «6»:</b> на этапе 9 плоский лист — 8 направлений (включая диагонали), без склейки рёбер.",
      helpS9K7Html: "<b>к‑7</b> — король по полу и стенам, уклон к стенкам. <b>Герой «7»:</b> 8 направлений по <b>полу</b> только; по стенам не ходит (вытягивание к‑7 из стены — как на этапе 8, не реализовано как ход по стене).",
      helpCooptTitle: "Кооптация (поглощение)",
      helpCooptHtml: "При встрече: <b>старший</b> (с бо́льшим максимумом набора) пытается кооптировать младшего. Кооптация возможна если в наборах есть хотя бы одна пара <b>соседних цифр</b> (разница = 1) — тогда наборы сливаются (две фишки) или герой поглощает нижнюю фишку. Если младший — <b>герой</b>, а старший — NPC, герой выживает: с NPC снимается <b>максимум набора</b> (пенал −1). Если соседних нет — <b>старший погибает</b>. Равные максимумы → проходят сквозь.",
      helpOrderTitle: "Порядок сбора на этапах",
      helpOrderStage2: "Этап 2: к-1",
      helpOrderStage3: "Этап 3: к-2 → к-1",
      helpOrderStage4: "Этап 4: к-3 → к-2 → к-1",
      helpOrderStage5: "Этап 5: к-4 → к-3 → к-2 → к-1",
      helpOrderStage6: "Этап 6: к-5 → к-4 → к-3 → к-2 → к-1 → этап 7",
      helpOrderStage7: "Этап 7: к-6 → к-5 → … → к-1 → этап 8 (склейка краёв — см. выше).",
      helpOrderStage8Html: "Этап 8: к-7 → к-6 → … → к-1 → ФИНИШ. Герой уровня 8. <b>к-7</b> ходит по полю и стенам, как король, с уклоном в стенки и без повторных клеток, пока есть куда. Если к-7 стоит в стене, а герой на соседней по стороне <b>поле</b> (не стена), кооптация срабатывает — герой «вытягивает» его из стены (как при встрече в одной клетке).",
      helpK7LimitNote: "У к-7 на этапе 8 действуют те же ограничения числа, что и у к-5/к-6 (не более трёх).",
      extrasTitle: "Число персонажей",
      extrasHintHtml: "Максимум каждого вида на этапах, где они есть. У к-4 — число <b>пар</b>. Ползунки сразу запоминаются в браузере. На экране первого запуска после настройки нажмите <b>«Начать игру»</b>. Во время игры кнопка <b>«Применить на поле»</b> пересобирает текущий этап с новыми числами.",
      extrasLabelK1: "к-1",
      extrasLabelK2: "к-2",
      extrasLabelK3: "к-3",
      extrasLabelK4Pairs: "к-4 пары",
      extrasLabelK5: "к-5",
      extrasLabelK6: "к-6",
      extrasLabelK7: "к-7",
      btnApplyBoard: "Применить на поле",
      btnResetDefaults: "Вернуть значения по умолчанию (3 / пары 2)",
      btnToStartLb: "К началу",
      btnClearLb: "Очистить",
      defaultPlayerName: "Игрок",
      campaignStart: "Старт кампании: этап {stage} (поле {n}×{n}, стены {w}%). Войти можно не с 1-го этапа.",
      campaignFinishStage9: "Финиш этапа 9 — маршрут завершён.",
          stageLineFmt: "этап {n}: {moves}",
          stageCompletedTransition: "Этап {completed} завершён (ходов на этапе: {moves}). Переход на этап {next}.",
      victoryTitle: "Вы дошли до конца маршрута",
      victoryLead: "Краткая история этой кампании и ходы. Игрок: {name}.",
      statTotalMoves: "Всего ходов героя",
      statTotalMovesNote: "(включая после гибелей и повторы этапов)",
      statStage9Moves: "Ходы на этапе 9",
      statStage9MovesNote: "(все попытки)",
      statByStages: "По этапам 1–8",
      statByStagesNote: "(после гибели на этапе счётчик этого этапа обнулялся)",
      victoryLogTitle: "Журнал",
      victoryHome: "Ко всем играм",
      victorySetup: "В меню этой игры",
      msgStage9PlacementFailed: "Этап 9: не удалось разместить набор фишек. Нажмите «Заново».",
      msgStage9Info: "Этап 9: к‑1…к‑7. FIN в центре. к‑7 ходит по полу и стенам, тянет к камням стены; цифры — режим; встреча на клетке или соседней. 0 — сброс.",
      shareTitle: "Запись — Колобок и его команда",
      errorNeedReplayFile: "Нужен файл записи этой игры (kolobok_2026).",
      errorNoFrames: "В файле нет кадров.",
      deathLine: "Погиб: этап {stage}",
      deathLineDetail: " — старший [{senior}] vs младший [{junior}]",
      heroDiedCanvas: "ГЕРОЙ ПОГИБ",
      pressAnyKeyCanvas: "нажми любую клавишу",
      aliveLabel: "Живы:",
      levelLabel: "Уровень\u00A0{n}",
      errorStageTransition: "Ошибка при переходе на этап {n}. Обновите страницу.",
      stagePassed: "Этап {n} пройден!",
      stage8PassedOpening9: "Этап 8 пройден! Открываем этап 9…",
      noResultsYet: "Пока нет результатов. Пройди все 8 этапов!",
      stageAbbrevColon: "Э{n}: {moves}",
      oldFormatTotalMoves: "Старый формат: всего {moves} ходов",
      errorCouldNotReadFile: "Не удалось прочитать файл.",
      gpDebugTitle: "gamepaddebug=1 · Колобок и его команда",
      gpDebugStagesInfo: "Этапы 1–8: стик / D-pad; этап 9 — сетка на экране + D-pad/стик и A, либо цифры на клавиатуре.",
      gpApiUnavailable: "navigator.getGamepads недоступен.",
      gpNotFound: "Геймпад не найден.",
      yes: "да",
      no: "нет",
                  gpAxesLower: "оси: {v}",
                  gpDirLabel: "ход: {v}",
      gpMoveLabel: "движение: {v}",
      gpSignalHeader: "— Сигнал с геймпада (обновляется постоянно) —",
      gpBrowserNoApi: "Браузер не отдаёт Gamepad API (getGamepads).",
      gpStateNotVisible: "Состояние: контроллер не виден.",
      gpEnableHint: "Включите геймпад, сопрягите по Bluetooth или USB, затем нажмите несколько кнопок.",
      gpStateOk: "Состояние: OK",
      gpDevice: "Устройство: {id}",
      gpAxes: "Оси: {v}",
                  gpDpadShort: "dpad 12–15: {v}",
                  gpDpad: "D-pad (хват 12–15): {v}",
      gpDirectionInGame: "Направление как в игре: {v}",
      gpMovesNow: "Ходы на поле сейчас: {v}",
      gpStage9Grid: "этап 9 — сетка цифр (A)",
      gpYesGameMenuClosed: "да (идёт игра, меню закрыто)",
      gpNoSetupMenuPause: "нет (настройка / меню / пауза…)",
      gpFocusLine: "gamepaddebug=1 · этап 9",
      gpFocusLabel: "фокус: {d} (ячейка {ix})",
      gpAPress: "A (кн. 0): выбрать цифру",
      gpNoGamepadFound2: "gamepaddebug=1 · этап 9\nгеймпад не найден",
    },
    en: {
      pageTitle: "Kolobok and His Team",
      quickNavAria: "Quick navigation",
      navHomeAriaFull: "Back to home",
      navHomeTitle: "Home",
      navRulesAria: "Show rules",
      navRulesTitle: "Rules",
      discourseFabAria: "Back to Discourse",
      labelPlayerName: "Player name",
      placeholderEnterName: "Enter your name",
      labelBoardSize: "Board size",
      labelWalls: "Walls",
      labelStartStage: "Starting stage",
      btnExtrasSetup: "+ Extra — number of NPCs",
      btnGamepadSetupFull: "🎮 Gamepad — setup and test",
      labelRecording: "Recording",
      recordHintHtml: "Record the game — then use <b>“Save recording”</b> in the game menu and send the file via messenger",
      btnOpenReplay: "Open recording (.json) — view on this device",
      btnSaveReplaySetup: "💾 Save recorded game (.json)",
      replayFileHint: "You can attach the file in Telegram / email and open it on a phone or PC using the button above. In viewer mode: ◀ ▶ arrow keys on the keyboard, or the buttons on the toolbar.",
      btnStartGame: "Start game",
      btnLeaderboard: "🏆 Leaderboard",
      leaderboardTitle: "🏆 Leaderboard",
      stageLabel: "Stage",
      btnMenuDesktop: "☰ Menu",
      ariaMenu: "Menu",
      replayToolbarAria: "Replay viewer",
      titleFrameBack: "Previous frame (←)",
      titleFrameForward: "Next frame (→)",
      titleAutoPlay: "Auto-play frames",
      btnAutoPlay: "▶ Auto",
      btnAutoStop: "⏸ Auto",
      btnExitReplay: "Exit",
      ariaBoard: "Game board",
      ariaStage9Digits: "Stage 9 mode digits",
      btnStop: "⏸ Stop",
      btnResume: "▶ Resume",
      btnResetStageMenu: "↺ Reset stage",
      btnRulesMenu: "? Rules",
      btnToStart: "⏮ To start",
      btnSettings: "⚙ Settings",
      btnGamepadSetupMenu: "🎮 Gamepad — setup",
      btnSaveReplayMenu: "💾 Save recording to send (.json)",
      btnCloseMenu: "Close",
      ariaClose: "Close",
      gamepadSetupTitle: "Gamepad — setup",
      gamepadSetupHintHtml: "<b>Phone / tablet:</b> pair the controller via Bluetooth in the system settings, open this page in the browser and press some buttons on the gamepad — the axes and D‑pad below should change. <b>Computer:</b> USB or Bluetooth; stages 1–8 — stick and D‑pad act as arrow keys; stage 9 — D‑pad/stick highlight a cell on screen, the <b>A</b> button picks the digit (or use digit keys on the keyboard). You can also open the page with <b>?gamepaddebug=1</b> — a panel appears in the corner of the screen.",
      gamepadSetupWaiting: "Connect a gamepad and press any button…",
      btnDone: "Done",
      helpStage9Title: "Stage 9 — rules",
      helpStage9Text1: "On this stage, it's not teams that are compared, only maximums. You can assign Kolobok a level digit from 1 to 8, and from there he lives his own life. The goal — Kolobok must reach the center and survive.",
      helpStage9Text2Html: "<b>Game recording:</b> the “Record the game” checkbox on the screen before “Start game”; in the <b>☰</b> menu — “Save recording (.json)”. Someone else's file — the “Open recording” button on the settings screen. Recording is off by default.",
      helpFullTitle: "🎮 Rules",
      helpGoalTitle: "Goal",
      helpGoalText: "Guide the hero from the top-left corner to the bottom-right (FINISH), collecting all the characters in the right order.",
      helpControlsTitle: "Controls",
      helpControlsHtml: "<b>Stages 1–8:</b> arrow keys on the keyboard, ↑↓←→ buttons on screen, digits <b>8·4·6·2</b> on the NumPad and diagonals <b>7·9·1·3</b> where allowed. <b>Gamepad:</b> on a <b>phone or tablet</b> pair the controller via <b>Bluetooth</b> (or USB OTG if supported) and open the game in the browser — the left/right <b>stick</b> and <b>D‑pad</b> give the same moves as the arrow keys (press some buttons on the gamepad if the board doesn't respond). <b>On a computer</b> connect the gamepad via USB or Bluetooth at the system level — same controls; to check the axes and buttons open the page with the <b>?gamepaddebug=1</b> parameter in the address. <b>Stage 9:</b> mode digits — from the keyboard or the <b>1…9</b> and <b>0</b> grid on screen (phone); on a gamepad the <b>D‑pad</b> / stick move the highlight, the <b>A</b> button (bottom face button) confirms the choice. <b>Enter</b> — reset the stage. <b>Space</b> (PC) — pause the hero and NPCs.",
      helpRecordTitle: "Game recording and the .json file",
      helpRecordHtml: "Recording is <b>off</b> by default. To save a game: on the screen <b>before “Start game”</b> check <b>“Record the game”</b> (the checkbox is remembered in the browser), then start the game. During the game open the <b>☰</b> menu and press <b>“Save recording to send (.json)”</b> — the browser will download the file; you can send it via messenger or open it on another device. On the same settings screen, the <b>“Open recording (.json)”</b> button turns on viewer mode: the ◀ ▶ buttons or ← → arrow keys on the keyboard (when the menu and this help are closed). The recording in memory is lost after a <b>page refresh</b> or a full “To start” without saving the file first.",
      helpTorusTitle: "Stages 7–8 — wrapped edges",
      helpTorusText: "The sides of the board are joined like a torus: a step <b>up</b> from the top row wraps to the bottom, <b>down</b> from the bottom — to the top; a step <b>right</b> from the right column wraps to the left edge, <b>left</b> from the left — to the right. k-2, k-3, k-4, k-5 and k-6 move the same way (as does k-7, but for it walls are passable too). The edges of the board are marked on screen with an orange dashed line.",
      helpCharactersTitle: "Characters",
      helpCharactersIntroHtml: "By default no more than three of each kind (k-4 has two pairs); in the game menu <b>“Extra — number of NPCs”</b> sets the limits (1…12, k-4 pairs up to 8). The <b>“Apply to board”</b> button rebuilds the current stage with these numbers; there's no separate “Save” — the slider values are remembered automatically.",
      badgeK1: "k-1 purple",
      badgeK2: "k-2 red",
      badgeK3: "k-3 green",
      badgeK4: "k-4 blue",
      badgeK5: "k-5 orange",
      badgeK6: "k-6 lilac",
      badgeK7: "k-7 teal",
      helpK1Html: "sit tucked away (in a “corner”) of the board. <b>Don't move.</b>",
      helpK2Html: "move <b>twice as slowly</b> as the other NPCs (once every two ticks), paint the board in <b>their own</b> color, try not to step on their own already-painted cells if there is a free unpainted one, and <b>don't enter another k-2's territory</b>.",
      helpK3Html: "move in a straight line, bouncing off walls.",
      helpK4Html: "move in pairs along two adjacent rows.",
      helpK5Html: "jump through walls, the landing cell flashes red.",
      helpK6Html: "stages 7–8. Move like a chess king (one cell in any direction, including diagonals). They try to avoid conflict and absorb juniors. On stage 7 all k-6 move first, then the other NPCs, then k-6 again; on stage 8, k-7 move before them.",
      helpK7Html: "stage 8 only. Move like a chess king, over floor and walls; <b>prefer walls</b> and <b>try not to return</b> to already-visited cells (if there's nowhere else, they allow repeats). See “pulling out of a wall” in the stage 8 description.",
      helpNumbersTitle: "Numbers on the tokens",
      helpNumbersHtml: "<b>Kolobok</b> on the board has no digit on the piece; in the <b>top bar</b> there's a single digit for the current level. The others carry a “pencil case” of digits on the token; when a <b>hero ↔ token</b> meeting happens, only the <b>maximums</b> of the sets count. If a token's maximum is exactly 1 more than the hero's maximum, the hero <b>doesn't die</b>: one top digit is removed from the token's pencil case (like “minus one” in strength). When <b>two tokens</b> meet — the full pencil case counts.",
      helpStage9K1K2Title: "Stage 9 — k‑1 and k‑2",
      helpStage9K1K2Html: "There is one <b>k‑1</b> and one <b>k‑2</b> on the board, FIN in the center. Reset the hero's level: <b>0</b> or the stage level <b>9</b>. <b>1</b> — freeze like k‑1; <b>2</b> — move and paint like k‑2 (see the table below).",
      helpStage9MovementTitle: "Movement of tokens and the hero on stage 9 (keys 1…8, 0 — reset to the stage level)",
      helpStage9MovementIntroHtml: "<b>NPCs</b> — as in the game tick; the <b>hero</b> — on stage 9 the mode is set by <b>digits 0…9</b> (keyboard, on-screen grid on phone, gamepad — see above); <b>on stages 1–8</b> — steps with arrow keys / 8·4·6·2 on the NumPad; levels <b>6</b> and <b>7</b> also allow NumPad diagonals 7·9·1·3.",
      helpS9K1Html: "<b>k‑1</b> — don't move, sit in a corner/nook. <b>Hero “1”</b> on stage&nbsp;9: <b>doesn't move</b> — stays wherever they switched to mode “1” (like a stationary k‑1).",
      helpS9K2Html: "<b>k‑2</b> — twice as slow as the others, paint cells in their own color, never onto another's paint, and where possible not onto their own already-painted cells. <b>Hero “2”</b> on stage&nbsp;9 — the same: <b>every other</b> orthogonal move you make actually happens, painting in the same shade as the first k‑2 (a red tint), with the same cell restrictions.",
      helpS9K3Html: "<b>k‑3</b> — straight line until it bounces off a wall. <b>Hero “3”:</b> orthogonal only, without bounce inertia (you set the direction every move).",
      helpS9K4Html: "<b>k‑4</b> — two linked tokens shift together along a corridor. <b>Hero “4”:</b> alone on the board — orthogonal steps only, not a “pair”.",
      helpS9K5Html: "<b>k‑5</b> — jumps along a ray to the nearest floor cell, through walls. <b>Hero “5”:</b> orthogonal, one cell at a time, no jumping through walls.",
      helpS9K6Html: "<b>k‑6</b> — a king, 8 directions; on stages 7–8 also a torus. <b>Hero “6”:</b> on stage 9 a flat sheet — 8 directions (including diagonals), no wrapped edges.",
      helpS9K7Html: "<b>k‑7</b> — a king over floor and walls, biased toward walls. <b>Hero “7”:</b> 8 directions over the <b>floor</b> only; doesn't move on walls (pulling k‑7 out of a wall works as on stage 8, but isn't implemented as a move onto a wall).",
      helpCooptTitle: "Co-optation (absorption)",
      helpCooptHtml: "On meeting: the <b>senior</b> (with the larger set maximum) tries to co-opt the junior. Co-optation is possible if the sets share at least one pair of <b>adjacent digits</b> (difference = 1) — then the sets merge (two tokens) or the hero absorbs the lower token. If the junior is the <b>hero</b> and the senior is an NPC, the hero survives: the NPC's <b>set maximum</b> is removed (pencil case −1). If there are no adjacent digits — the <b>senior dies</b>. Equal maximums → they pass through each other.",
      helpOrderTitle: "Collection order by stage",
      helpOrderStage2: "Stage 2: k-1",
      helpOrderStage3: "Stage 3: k-2 → k-1",
      helpOrderStage4: "Stage 4: k-3 → k-2 → k-1",
      helpOrderStage5: "Stage 5: k-4 → k-3 → k-2 → k-1",
      helpOrderStage6: "Stage 6: k-5 → k-4 → k-3 → k-2 → k-1 → stage 7",
      helpOrderStage7: "Stage 7: k-6 → k-5 → … → k-1 → stage 8 (wrapped edges — see above).",
      helpOrderStage8Html: "Stage 8: k-7 → k-6 → … → k-1 → FINISH. Hero at level 8. <b>k-7</b> moves over the board and walls, like a king, biased toward walls and without repeating cells while there's somewhere else to go. If k-7 is standing in a wall and the hero is on an adjacent <b>floor</b> cell (not a wall), co-optation triggers — the hero “pulls” it out of the wall (as in a same-cell meeting).",
      helpK7LimitNote: "On stage 8, k-7 is subject to the same count limits as k-5/k-6 (no more than three).",
      extrasTitle: "Number of characters",
      extrasHintHtml: "The maximum of each kind on stages where they appear. For k-4 it's the number of <b>pairs</b>. Slider values are saved to the browser immediately. On the first-launch screen, after adjusting, press <b>“Start game”</b>. During the game, the <b>“Apply to board”</b> button rebuilds the current stage with the new numbers.",
      extrasLabelK1: "k-1",
      extrasLabelK2: "k-2",
      extrasLabelK3: "k-3",
      extrasLabelK4Pairs: "k-4 pairs",
      extrasLabelK5: "k-5",
      extrasLabelK6: "k-6",
      extrasLabelK7: "k-7",
      btnApplyBoard: "Apply to board",
      btnResetDefaults: "Reset to defaults (3 / pairs 2)",
      btnToStartLb: "To start",
      btnClearLb: "Clear",
      defaultPlayerName: "Player",
      campaignStart: "Campaign start: stage {stage} (board {n}×{n}, walls {w}%). You can start from any stage, not just the first.",
      campaignFinishStage9: "Stage 9 finish — the route is complete.",
          stageLineFmt: "stage {n}: {moves}",
          stageCompletedTransition: "Stage {completed} complete (moves on this stage: {moves}). Moving to stage {next}.",
      victoryTitle: "You've reached the end of the route",
      victoryLead: "A short history of this campaign and the moves made. Player: {name}.",
      statTotalMoves: "Total hero moves",
      statTotalMovesNote: "(including after deaths and stage retries)",
      statStage9Moves: "Moves on stage 9",
      statStage9MovesNote: "(all attempts)",
      statByStages: "By stages 1–8",
      statByStagesNote: "(the stage counter reset after each death on that stage)",
      victoryLogTitle: "Log",
      victoryHome: "To all games",
      victorySetup: "To this game's menu",
      msgStage9PlacementFailed: "Stage 9: couldn't place the set of tokens. Press “Retry”.",
      msgStage9Info: "Stage 9: k‑1…k‑7. FIN in the center. k‑7 moves over floor and walls, pulls toward wall stones; digits set the mode; meeting on the same or an adjacent cell. 0 — reset.",
      shareTitle: "Recording — Kolobok and His Team",
      errorNeedReplayFile: "This requires a recording file from this game (kolobok_2026).",
      errorNoFrames: "The file has no frames.",
      deathLine: "Died: stage {stage}",
      deathLineDetail: " — senior [{senior}] vs junior [{junior}]",
      heroDiedCanvas: "HERO DIED",
      pressAnyKeyCanvas: "press any key",
      aliveLabel: "Alive:",
      levelLabel: "Level\u00A0{n}",
      errorStageTransition: "Error switching to stage {n}. Please refresh the page.",
      stagePassed: "Stage {n} passed!",
      stage8PassedOpening9: "Stage 8 passed! Opening stage 9…",
      noResultsYet: "No results yet. Complete all 8 stages!",
      stageAbbrevColon: "St{n}: {moves}",
      oldFormatTotalMoves: "Old format: {moves} moves total",
      errorCouldNotReadFile: "Could not read the file.",
      gpDebugTitle: "gamepaddebug=1 · Kolobok and His Team",
      gpDebugStagesInfo: "Stages 1–8: stick / D-pad; stage 9 — on-screen grid + D-pad/stick and A, or digit keys on the keyboard.",
      gpApiUnavailable: "navigator.getGamepads is unavailable.",
      gpNotFound: "Gamepad not found.",
      yes: "yes",
      no: "no",
                  gpAxesLower: "axes: {v}",
                  gpDirLabel: "move: {v}",
      gpMoveLabel: "movement: {v}",
      gpSignalHeader: "— Gamepad signal (updates continuously) —",
      gpBrowserNoApi: "The browser doesn't expose the Gamepad API (getGamepads).",
      gpStateNotVisible: "Status: controller not detected.",
      gpEnableHint: "Turn on the gamepad, pair it via Bluetooth or USB, then press a few buttons.",
      gpStateOk: "Status: OK",
      gpDevice: "Device: {id}",
      gpAxes: "Axes: {v}",
                  gpDpadShort: "dpad 12-15: {v}",
                  gpDpad: "D-pad (buttons 12–15): {v}",
      gpDirectionInGame: "Direction as in game: {v}",
      gpMovesNow: "Moves on board now: {v}",
      gpStage9Grid: "stage 9 — digit grid (A)",
      gpYesGameMenuClosed: "yes (game running, menu closed)",
      gpNoSetupMenuPause: "no (setup / menu / paused…)",
      gpFocusLine: "gamepaddebug=1 · stage 9",
      gpFocusLabel: "focus: {d} (cell {ix})",
      gpAPress: "A (button 0): pick digit",
      gpNoGamepadFound2: "gamepaddebug=1 · stage 9\ngamepad not found",
    },
  };

  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "ru") return fromUrl;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "ru") return saved;
    } catch (e) {}
    return "ru";
  }

  let currentLang = detectLang();

  function t(key, vars) {
    const table = STRINGS[currentLang] || STRINGS.ru;
    let text = table[key] ?? STRINGS.ru[key] ?? key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (_, name) {
        return vars[name] != null ? String(vars[name]) : "{" + name + "}";
      });
    }
    return text;
  }

  function setLang(lang) {
    if (lang !== "ru" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    document.documentElement.lang = lang;
    applyStatic();
    if (typeof global.kolobokOnLangChange === "function") {
      global.kolobokOnLangChange(lang);
    }
  }

  function discourseUrl() {
    return currentLang === "en"
      ? "https://jfeldman777.github.io/gala/en.html?p=3.7.1.1"
      : "https://jfeldman777.github.io/gala/index.html?p=3.7.1.1";
  }

  function applyStatic() {
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      if (key) el.title = t(key);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang-set") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const discourseFab = document.getElementById("discourse-fab");
    if (discourseFab) discourseFab.href = discourseUrl();
  }

  global.kolobokI18n = {
    t: t,
    getLang: function () {
      return currentLang;
    },
    setLang: setLang,
    applyStatic: applyStatic,
    discourseUrl: discourseUrl,
    LANG_KEY: LANG_KEY,
  };

  document.documentElement.lang = currentLang;
})(window);
