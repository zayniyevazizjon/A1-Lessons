function wrapPage(topLeft, topRight, content, bottomLeft, pageNum) {
  return `
    <div class="page">
      <div class="page-paper-bg"></div>
      <div class="page-inner">
        <div class="page-top">
          <span>${topLeft}</span>
          <span class="badge-crimson">${topRight}</span>
        </div>
        ${content}
        <div class="page-bottom">
          <span>${bottomLeft}</span>
          <strong>${pageNum}</strong>
        </div>
      </div>
    </div>
  `;
}

const quizAnswers = {};

function pickQuiz(qid, optIdx, isCorrect) {
  quizAnswers[qid] = { optIdx, isCorrect };
  drawSpread(spreadIdx);
}

function renderQuizBlock(qid, question, options, correctIdx) {
  const saved = quizAnswers[qid];
  return `
    <div class="quiz-card">
      <div class="quiz-q">${question}</div>
      <div class="quiz-opts">
        ${options.map((opt, idx) => {
          let cls = 'quiz-btn';
          if (saved && saved.optIdx === idx) {
            cls += saved.isCorrect ? ' ok' : ' bad';
          }
          return `<button type="button" class="${cls}" onclick="pickQuiz('${qid}', ${idx}, ${idx === correctIdx})">${opt}</button>`;
        }).join('')}
      </div>
    </div>
  `;
}

const LESSONS = [
  {
    num: '01',
    en: 'Personal Pronouns & Verb «To Be»',
    ru: 'Личные местоимения и глагол «быть, являться»',
    spreadIndex: 2,
    pages: ['04', '05'],
    theory: `
      <div class="rule-card">
        <h4>Формы глагола To Be</h4>
        <ul class="rule-list">
          <li><strong>I → am</strong> (I am a doctor — Я доктор). Без <em>to be</em> в английском нельзя построить именное предложение.</li>
          <li><strong>He / She / It → is</strong> (Alex is clever — Алекс умный).</li>
          <li><strong>We / You / They → are</strong> (We are at school — Мы в школе).</li>
          <li>Используется, чтобы назвать <strong>профессию/возраст</strong>, <strong>качества</strong> и <strong>местонахождение</strong>.</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>I am / He is / We are</div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>I am not / isn't / aren't</div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/>Am I…? / Is he…? / Are we…?</div>
      </div>
      <div class="rule-card crimson-accent">
        <h4>Слова урока (Family)</h4>
        <div class="vocab-chips">
          <span class="v-chip"><strong>brother-in-law</strong> — муж сестры</span>
          <span class="v-chip"><strong>only child</strong> — единственный ребёнок</span>
          <span class="v-chip"><strong>stepmother</strong> — мачеха</span>
          <span class="v-chip"><strong>nephew</strong> — племянник</span>
        </div>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 1</h4>
        <ul class="rule-list">
          <li>Выучить новые слова по теме «Семья».</li>
          <li>Подготовить Speaking <strong>«My family and me»</strong>.</li>
          <li>Составить предложения с <em>am / is / are</em>: по 6 (+, −, ?).</li>
        </ul>
      </div>
      ${renderQuizBlock('q1_1', '1. Выберите правильную форму: Alex ___ clever.', ['am', 'is', 'are'], 1)}
      ${renderQuizBlock('q1_2', '2. Выберите форму для местоимения We: We ___ at school.', ['am', 'is', 'are'], 2)}
      ${renderQuizBlock('q1_3', '3. Как переводится «brother-in-law»?', ['Племянник', 'Муж сестры', 'Отчим'], 1)}
    `
  },
  {
    num: '02',
    en: 'Present Simple',
    ru: 'Настоящее простое время',
    spreadIndex: 3,
    pages: ['06', '07'],
    theory: `
      <div class="rule-card">
        <h4>Когда используется и слова-маркеры</h4>
        <ul class="rule-list">
          <li>Регулярные действия: <em>I do my homework every evening.</em></li>
          <li>Общеизвестные факты: <em>The sun rises in the East.</em></li>
          <li><strong>Маркеры:</strong> always, often, usually, sometimes, seldom, never, every day/week/month, on Fridays.</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>I/you/we/they + V<br/>He/she/it + <strong>V-s / -es</strong></div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>S + <strong>don't / doesn't</strong> + V</div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/><strong>Do / Does</strong> + S + V?</div>
      </div>
      <div class="rule-card crimson-accent">
        <h4>Правила добавления окончания в 3-м лице (he / she / it)</h4>
        <ul class="rule-list">
          <li>После <strong>-ss, -ch, -sh, -x, -o</strong> → <strong>-es</strong> (teach → teaches).</li>
          <li>Согласная + <strong>y</strong> → <strong>-ies</strong> (study → studies); гласная + <strong>y</strong> → <strong>-s</strong> (play → plays).</li>
          <li>В остальных случаях → <strong>-s</strong> (work → works).</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 2</h4>
        <ul class="rule-list">
          <li>Выучить лексику и подготовить Speaking <strong>«Daily routines»</strong>.</li>
          <li>Составить предложения: +6, −6, ?6 (отдельно по 3 с <em>Do</em> и 3 с <em>Does</em>).</li>
        </ul>
      </div>
      ${renderQuizBlock('q2_1', '1. Выберите верную форму: She ___ English every day.', ['teach', 'teaches', 'teachs'], 1)}
      ${renderQuizBlock('q2_2', '2. Отрицание: He ___ like coffee.', ["don't", "doesn't", "isn't"], 1)}
      ${renderQuizBlock('q2_3', '3. Правописание: My brother ___ hard (study).', ['studys', 'studies', 'study'], 1)}
    `
  },
  {
    num: '03',
    en: 'Subject & Object Pronouns',
    ru: 'Личные и объектные местоимения',
    spreadIndex: 4,
    pages: ['08', '09'],
    theory: `
      <div class="rule-card">
        <h4>Subject Pronouns (Кто? Что?)</h4>
        <ul class="rule-list">
          <li>Стоят перед глаголом в роли подлежащего: <strong>I, you, he, she, it, we, you, they</strong>.</li>
        </ul>
      </div>
      <div class="rule-card crimson-accent">
        <h4>Object Pronouns (Кого? Кому? Кем?)</h4>
        <ul class="rule-list">
          <li>Ставятся после глагола или предлога: <strong>I → me</strong>, <strong>you → you</strong>, <strong>he → him</strong>, <strong>she → her</strong>, <strong>it → it</strong>, <strong>we → us</strong>, <strong>they → them</strong>.</li>
          <li>Примеры: <em>I saw <strong>him</strong>. He called <strong>me</strong>. We did not find <strong>them</strong>. I don't know <strong>her</strong>.</em></li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Закрепление · Урок 3</h4>
        <ul class="rule-list">
          <li>Составить по 5 предложений с Subject Pronouns и Object Pronouns.</li>
        </ul>
      </div>
      ${renderQuizBlock('q3_1', '1. Переведите «Я видел его»: I saw ___.', ['he', 'him', 'his'], 1)}
      ${renderQuizBlock('q3_2', '2. Замените «Anna» местоимением: I don’t know ___.', ['she', 'her', 'hers'], 1)}
      ${renderQuizBlock('q3_3', '3. Замените «our friends»: We did not find ___.', ['they', 'their', 'them'], 2)}
    `
  },
  {
    num: '04',
    en: 'Have / Have Got',
    ru: 'Конструкции обладания «иметь, владеть»',
    spreadIndex: 5,
    pages: ['10', '11'],
    theory: `
      <div class="rule-card">
        <h4>Разница между Have и Have got</h4>
        <ul class="rule-list">
          <li><strong>I / we / you / they</strong> → have (have got); <strong>he / she / it</strong> → has (has got).</li>
          <li><strong>Have</strong> (американский вариант) строит вопрос и отрицание через <strong>do / does</strong>: <em>I don't have a pen. Does she have a pen?</em></li>
          <li><strong>Have got</strong> (британский вариант) сам образует вопрос и отрицание: <em>Have you got a pen? I haven't got a pen.</em></li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 4</h4>
        <ul class="rule-list">
          <li>Выучить словарь и повторить <em>to be</em>.</li>
          <li>Подготовить Speaking <strong>«My house»</strong>.</li>
          <li>Грамматика: have/has (5), have got/has got (5), pronouns (10).</li>
        </ul>
      </div>
      ${renderQuizBlock('q4_1', '1. Выберите форму для She: She ___ a big house.', ['have', 'has', 'have got'], 1)}
      ${renderQuizBlock('q4_2', '2. Американский вариант отрицания: I ___ have a pen.', ["haven't", "don't", "doesn't"], 1)}
      ${renderQuizBlock('q4_3', '3. Вопрос с have got: ___ you got a car?', ['Do', 'Does', 'Have'], 2)}
    `
  },
  {
    num: '05',
    en: 'Present Continuous',
    ru: 'Настоящее длительное время',
    spreadIndex: 6,
    pages: ['12', '13'],
    theory: `
      <div class="rule-card">
        <h4>Когда используется и маркеры</h4>
        <ul class="rule-list">
          <li>Действие происходит <strong>прямо сейчас</strong>: <em>Listen! Somebody is singing.</em></li>
          <li>Ближайшее запланированное будущее: <em>I am leaving tonight.</em></li>
          <li><strong>Маркеры (в конце фразы):</strong> now, at the moment, at present, still, nowadays, today, tonight.</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>S + <strong>am/is/are + V-ing</strong></div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>S + am/is/are + <strong>not + V-ing</strong></div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/><strong>Am/Is/Are</strong> + S + V-ing?</div>
      </div>
      <div class="rule-card crimson-accent">
        <h4>Глаголы-исключения (Stative Verbs)</h4>
        <ul class="rule-list">
          <li>Не используются в Continuous: <strong>love, hate, like, know, believe</strong>.</li>
          <li>Неверно: <em>I am liking</em> → Верно: <strong>I like</strong>.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 5</h4>
        <ul class="rule-list">
          <li>Выучить vocabulary <strong>«Weather»</strong> и подготовить Speaking «My favorite weather».</li>
          <li>Повторить <em>to be</em>, Present Simple и Present Continuous (+10, −10, ?10).</li>
        </ul>
      </div>
      ${renderQuizBlock('q5_1', '1. Действие сейчас: Listen! Somebody ___.', ['sings', 'is singing', 'sing'], 1)}
      ${renderQuizBlock('q5_2', '2. Глагол состояния: I ___ this movie!', ['am liking', 'like', 'liking'], 1)}
      ${renderQuizBlock('q5_3', '3. Вопрос: ___ they working at the moment?', ['Do', 'Is', 'Are'], 2)}
    `
  },
  {
    num: '06',
    en: 'Modal Verbs: Can / Could',
    ru: 'Модальные глаголы способности и просьбы',
    spreadIndex: 7,
    pages: ['14', '15'],
    theory: `
      <div class="rule-card">
        <h4>Особенности модальных глаголов</h4>
        <ul class="rule-list">
          <li>Показывают отношение к действию (способность, возможность, разрешение).</li>
          <li>Сами строят вопрос и отрицание (без <em>do/does</em>), в 3-м лице <strong>-s не добавляется</strong>, частица <strong>to не ставится</strong>.</li>
          <li><strong>Can</strong> — могу, умею сейчас; <strong>Could</strong> — мог в прошлом или вежливая просьба (<em>Could you help me?</em>); будущее — <strong>will be able to</strong>.</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>S + <strong>can / could</strong> + V</div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>S + <strong>can't / couldn't</strong> + V</div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/><strong>Can / Could</strong> + S + V?</div>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 6</h4>
        <ul class="rule-list">
          <li>Подготовить Speaking <strong>«Internet»</strong> и выучить лексику.</li>
          <li>Составить по 6 предложений (+, −, ?) с <em>can</em> и <em>could</em>.</li>
        </ul>
      </div>
      ${renderQuizBlock('q6_1', '1. Выберите верное предложение:', ['He cans swim.', 'He can swim.', 'He can to swim.'], 1)}
      ${renderQuizBlock('q6_2', '2. Вежливая просьба: ___ you open the window, please?', ['Can to', 'Could', 'Did can'], 1)}
      ${renderQuizBlock('q6_3', '3. Отрицание в прошлом: He ___ speak English.', ['did not can spoke', "couldn't", "didn't could"], 1)}
    `
  },
  {
    num: '07',
    en: 'Nouns: Countable, Uncountable & Plural',
    ru: 'Существительные: исчисляемые, неисчисляемые и мн. число',
    spreadIndex: 8,
    pages: ['16', '17'],
    theory: `
      <div class="rule-card">
        <h4>Образование множественного числа</h4>
        <ul class="rule-list">
          <li>Обычно <strong>-s</strong> (dog → dogs), слова на <strong>-o</strong> тоже берут <strong>-s</strong> (radio, piano, photo, video).</li>
          <li>После <strong>-ss, -ch, -sh, -x</strong> → <strong>-es</strong> (box → boxes, peach → peaches).</li>
          <li>Гласная + y → <strong>-s</strong> (boy → boys); согласная + y → <strong>-ies</strong> (baby → babies).</li>
          <li>На <strong>-f/-fe</strong> → <strong>-ves</strong> (wolf → wolves), исключения с <strong>-s</strong>: <em>roof, giraffe, cliff, chief, belief, handkerchief</em>.</li>
        </ul>
      </div>
      <div class="rule-card crimson-accent">
        <h4>Исключения и неисчисляемые (Uncountable)</h4>
        <ul class="rule-list">
          <li><strong>Неправильные:</strong> child–children, man–men, woman–women, goose–geese, tooth–teeth, foot–feet, mouse–mice. Не меняются: <em>deer, sheep, salmon, trout</em>.</li>
          <li><strong>Неисчисляемые:</strong> cheese, meat, bread, water, milk, coffee, tea, gold, wood, paper, money, news, advice, furniture, weather.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 7</h4>
        <ul class="rule-list">
          <li>Образовать множественное число у 30 слов (lemon, bus, peach, cherry, roof, fox, glass, key, piano, potato, thief…).</li>
        </ul>
      </div>
      ${renderQuizBlock('q7_1', '1. Множественное число от «roof» (исключение):', ['rooves', 'roofs', 'roofes'], 1)}
      ${renderQuizBlock('q7_2', '2. Множественное число от «child»:', ['childs', 'childrens', 'children'], 2)}
      ${renderQuizBlock('q7_3', '3. Какое слово неисчисляемое (всегда в ед. числе)?', ['apple', 'advice', 'chair'], 1)}
    `
  },
  {
    num: '08',
    en: 'There is / There are',
    ru: 'Оборот наличия и расположения предметов',
    spreadIndex: 9,
    pages: ['18', '19'],
    theory: `
      <div class="rule-card">
        <h4>Правило использования и перевода</h4>
        <ul class="rule-list">
          <li>Означает «есть, находится» и описывает, где расположен предмет.</li>
          <li><strong>Переводим с конца:</strong> сначала <em>где</em>, потом <em>что</em> (<em>There is a computer on the table</em> → «На столе стоит компьютер»).</li>
          <li><strong>There is</strong> — для ед. числа (a, one, much); <strong>There are</strong> — для мн. числа (-s, числительные > 1, many, a lot of).</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>There is a phone…<br/>There are two chairs…</div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>There isn't…<br/>There aren't…</div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/>Is there…? / Are there…?</div>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 8</h4>
        <ul class="rule-list">
          <li>Выучить словарь и выполнить упражнения до конца.</li>
          <li>Составить 15 предложений с <em>There is</em> (+5, −5, ?5) и 15 с <em>There are</em> (+5, −5, ?5).</li>
        </ul>
      </div>
      ${renderQuizBlock('q8_1', '1. Выберите оборот: ___ 24 chairs in the living room.', ['There is', 'There are', 'Is there'], 1)}
      ${renderQuizBlock('q8_2', '2. Отрицание: There ___ a bookcase in the kitchen.', ["isn't", "aren't", "don't"], 0)}
      ${renderQuizBlock('q8_3', '3. Вопрос: ___ there a car in the garage?', ['Are', 'Do', 'Is'], 2)}
    `
  },
  {
    num: '09',
    en: 'Past Simple',
    ru: 'Прошедшее простое время',
    spreadIndex: 10,
    pages: ['20', '21'],
    theory: `
      <div class="rule-card">
        <h4>Действия в прошлом и маркеры</h4>
        <ul class="rule-list">
          <li>Используется для завершённых действий в прошлом: <em>I worked at school last year.</em></li>
          <li><strong>Маркеры:</strong> yesterday, the day before yesterday, last week/month/year, … ago.</li>
          <li><strong>Важно:</strong> вспомогательный глагол <strong>did</strong> на русский не переводится; в отрицании и вопросе глагол возвращается в начальную форму (без <em>-ed</em> и без 2-й формы!).</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>S + <strong>V2 / V-ed</strong><br/>(I saw / I worked)</div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>S + <strong>didn't + V1</strong><br/>(I didn't go)</div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/><strong>Did</strong> + S + <strong>V1</strong>?<br/>(Did you collect?)</div>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Домашнее задание · Урок 9</h4>
        <ul class="rule-list">
          <li>Выучить неправильные глаголы и словарь.</li>
          <li>Составить предложения в Past Simple: +10, −10, ?10.</li>
        </ul>
      </div>
      ${renderQuizBlock('q9_1', '1. Исправьте ошибку: I did not ___ to school yesterday.', ['went', 'go', 'goed'], 1)}
      ${renderQuizBlock('q9_2', '2. Вопрос в прошлом: ___ you collect rocks last summer?', ['Do', 'Were', 'Did'], 2)}
      ${renderQuizBlock('q9_3', '3. Утверждение: I ___ my friend yesterday (see).', ['saw', 'seed', 'see'], 0)}
    `
  },
  {
    num: '10',
    en: 'Prepositions of Time: AT / ON / IN',
    ru: 'Предлоги времени',
    spreadIndex: 11,
    pages: ['22', '23'],
    theory: `
      <div class="rule-card">
        <h4>Три главных предлога времени</h4>
        <ul class="rule-list">
          <li><strong>AT:</strong> точное время (<em>at 9 o'clock</em>), приёмы пищи (<em>at breakfast</em>), <em>at night</em>, праздники (<em>at Christmas</em>), <em>at the moment</em>, <em>at the weekend</em>.</li>
          <li><strong>ON:</strong> дни недели (<em>on Tuesday</em>), точные даты (<em>on November 4th</em>), <em>on my birthday</em>, <em>on Christmas Day</em>.</li>
          <li><strong>IN:</strong> месяцы (<em>in July</em>), времена года (<em>in autumn</em>), годы (<em>in 1971, in 2008</em>), части суток (<em>in the evening</em>, но <em>at night</em>).</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Практика · Урок 10</h4>
        <ul class="rule-list">
          <li>Составить по 10 тренировочных предложений на каждый предлог (<em>at, on, in</em>).</li>
        </ul>
      </div>
      ${renderQuizBlock('q10_1', '1. My birthday is ___ November 4th.', ['in', 'at', 'on'], 2)}
      ${renderQuizBlock('q10_2', '2. I was born ___ 2008.', ['on', 'in', 'at'], 1)}
      ${renderQuizBlock('q10_3', '3. I get up ___ 9 o’clock.', ['at', 'on', 'in'], 0)}
    `
  },
  {
    num: '11',
    en: 'Prepositions of Place: IN / ON / UNDER / ABOVE',
    ru: 'Предлоги места',
    spreadIndex: 12,
    pages: ['24', '25'],
    theory: `
      <div class="rule-card">
        <h4>Положение предметов в пространстве</h4>
        <ul class="rule-list">
          <li><strong>IN (в, внутри):</strong> предмет находится внутри другого, большего пространства — <em>in the kitchen, in the living room</em>.</li>
          <li><strong>ON (на поверхности):</strong> предмет соприкасается с плоской поверхностью — <em>on the table</em>.</li>
          <li><strong>UNDER (под):</strong> ниже чего-либо — <em>under the roof, under the table</em>.</li>
          <li><strong>ABOVE (над, выше):</strong> более высокое положение без соприкосновения — <em>above her head, above the clouds</em>.</li>
        </ul>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Практика · Урок 11</h4>
        <ul class="rule-list">
          <li>Составить по 15 предложений на предлоги <em>in, on, under, above</em>.</li>
        </ul>
      </div>
      ${renderQuizBlock('q11_1', '1. My phone is ___ the table (на столе).', ['in', 'on', 'above'], 1)}
      ${renderQuizBlock('q11_2', '2. The rocket was flying ___ the clouds (над облаками).', ['under', 'in', 'above'], 2)}
      ${renderQuizBlock('q11_3', '3. My pen fell ___ the table (под стол).', ['under', 'on', 'in'], 0)}
    `
  },
  {
    num: '12',
    en: 'Past Continuous',
    ru: 'Прошедшее длительное время',
    spreadIndex: 13,
    pages: ['26', '27'],
    theory: `
      <div class="rule-card">
        <h4>Когда используется и маркеры</h4>
        <ul class="rule-list">
          <li>Описывает действие, которое <strong>длилось в определённый момент в прошлом</strong>: <em>I was going home yesterday at 6 o'clock.</em></li>
          <li><strong>I / he / she / it → was</strong>; <strong>you / we / they → were</strong>.</li>
          <li><strong>Маркеры:</strong> yesterday at 6 o'clock, at 2 p.m. yesterday, all evening yesterday.</li>
        </ul>
      </div>
      <div class="formula-grid">
        <div class="formula-box"><span class="sign">+ Утв.</span><br/>S + <strong>was / were + V-ing</strong></div>
        <div class="formula-box"><span class="sign neg">− Отр.</span><br/>S + <strong>wasn't / weren't + V-ing</strong></div>
        <div class="formula-box"><span class="sign qst">? Вопр.</span><br/><strong>Was / Were</strong> + S + V-ing?</div>
      </div>
    `,
    practice: `
      <div class="hw-box">
        <h4>Практика · Урок 12</h4>
        <ul class="rule-list">
          <li>Составить 15 утвердительных, отрицательных и вопросительных предложений в Past Continuous.</li>
        </ul>
      </div>
      ${renderQuizBlock('q12_1', '1. He ___ reading a book yesterday at 2.', ['were', 'was', 'did'], 1)}
      ${renderQuizBlock('q12_2', '2. We ___ sleeping yesterday at 4.', ['was', 'are', 'were'], 2)}
      ${renderQuizBlock('q12_3', '3. Вопрос: ___ you going home at 6 yesterday?', ['Was', 'Were', 'Did'], 1)}
    `
  }
];

function renderTocSpread() {
  const leftRows = LESSONS.map(l => `
    <div class="toc-row" onclick="jumpToSpread(${l.spreadIndex})">
      <span class="toc-num">${l.num}</span>
      <div>
        <div class="toc-title">${l.en}</div>
        <div class="toc-sub">${l.ru}</div>
      </div>
      <span class="toc-dots"></span>
      <span class="toc-pg">${l.pages[0]}</span>
    </div>
  `).join('');

  const speakingItems = [
    { n: 'S1', title: 'My family and me', sub: 'Урок 1 · План рассказа о семье', sp: 14, pg: '28' },
    { n: 'S2', title: 'My daily routine', sub: 'Урок 2 · Распорядок дня', sp: 14, pg: '28' },
    { n: 'S3', title: 'My house', sub: 'Урок 4 · Описание дома и комнат', sp: 14, pg: '29' },
    { n: 'S4', title: 'Weather / My favorite weather', sub: 'Урок 5 · Времена года и погода', sp: 15, pg: '30' },
    { n: 'S5', title: 'Internet', sub: 'Урок 6 · Интернет в нашей жизни', sp: 15, pg: '30' },
    { n: 'S6', title: 'My free time', sub: 'Урок 7 · Выходной день и хобби', sp: 15, pg: '31' },
    { n: 'S7', title: 'Kebab — how to prepare', sub: 'Урок 11 · Рецепт приготовления', sp: 16, pg: '32' },
    { n: '★', title: 'Разбор ошибок из тетради', sub: 'Исправление типичных ошибок A1', sp: 16, pg: '33' }
  ];

  const rightRows = speakingItems.map(s => `
    <div class="toc-row" onclick="jumpToSpread(${s.sp})">
      <span class="toc-num">${s.n}</span>
      <div>
        <div class="toc-title">${s.title}</div>
        <div class="toc-sub">${s.sub}</div>
      </div>
      <span class="toc-dots"></span>
      <span class="toc-pg">${s.pg}</span>
    </div>
  `).join('');

  return [
    wrapPage(
      'ENGLISH LANGUAGE · A1',
      'Contents · Оглавление',
      `
        <div class="heading-block">
          <span class="en">Grammar Lessons (01–12)</span>
          <span class="ru">Грамматические уроки курса</span>
        </div>
        <div class="toc-list">${leftRows}</div>
      `,
      'Нажмите на урок для перехода',
      '02'
    ),
    wrapPage(
      'ENGLISH LANGUAGE · A1',
      'Speaking & Notes',
      `
        <div class="heading-block">
          <span class="en">Speaking Topics & Error Guide</span>
          <span class="ru">Разговорные темы и разбор ошибок</span>
        </div>
        <div class="toc-list">${rightRows}</div>
      `,
      'Нажмите на тему для перехода',
      '03'
    )
  ];
}

function buildLessonSpread(lesson) {
  return [
    wrapPage(
      `Lesson ${lesson.num} · Урок ${lesson.num}`,
      'Theory · Правила',
      `
        <div class="heading-block">
          <span class="en">${lesson.num}. ${lesson.en}</span>
          <span class="ru">${lesson.ru}</span>
        </div>
        ${lesson.theory}
      `,
      'ENGLISH LANGUAGE · Level A1',
      lesson.pages[0]
    ),
    wrapPage(
      `Lesson ${lesson.num} · Урок ${lesson.num}`,
      'Homework & Practice',
      `
        <div class="heading-block">
          <span class="en">Practice & Self-Check</span>
          <span class="ru">Домашнее задание и интерактивная проверка</span>
        </div>
        ${lesson.practice}
      `,
      'Выберите ответ — загорится зелёным или красным',
      lesson.pages[1]
    )
  ];
}

function buildSpeakingSpreads() {
  return [
    // Разворот 15 (стр. 28–29)
    [
      wrapPage(
        'Speaking · Разговорная практика',
        'Topics 1–2',
        `
          <div class="heading-block">
            <span class="en">1. My Family & 2. My Daily Routine</span>
            <span class="ru">Моя семья и мой распорядок дня</span>
          </div>
          <div class="rule-card">
            <h4>1. My family and me (План по уроку 1)</h4>
            <ul class="rule-list">
              <li>Introduce yourself: <em>My name is… I am … years old. I am a student.</em></li>
              <li>Describe your family using new words: <em>only child, brother-in-law, nephew, stepmother</em>.</li>
            </ul>
          </div>
          <div class="speaking-text">
            <p><strong>2. My daily routine:</strong> Let me tell you about my daily routine. My alarm goes off at 6 a.m. I wake up at 6:15 a.m. I get up at 6:20 a.m. I wash my face, brush my teeth and get dressed. I eat breakfast at 7:00 a.m.</p>
            <p>I do my homework from 8 a.m. to 12:00 p.m. I eat lunch at about 1 p.m. I go to school at 2:00 p.m. My school finishes at 5:00 p.m. I go home and eat dinner at 6:00 p.m. I take a shower at 8:00 p.m. I watch TV from 8:00 to 11:00 p.m. I go to bed at 12:00 a.m.</p>
          </div>
        `,
        'Speaking Bank · Level A1',
        '28'
      ),
      wrapPage(
        'Speaking · Разговорная практика',
        'Topic 3',
        `
          <div class="heading-block">
            <span class="en">3. My House</span>
            <span class="ru">Мой дом (конструкции There is / There are)</span>
          </div>
          <div class="speaking-text">
            <p>Let me tell you about my house. There are 8 rooms: two toilets, three bathrooms, three children's rooms, two living rooms and two kitchens.</p>
            <p>In the living room there is one large table, 24 chairs and a TV. In the three children's rooms there are beds, a desk, a TV and a chair.</p>
            <p>In the kitchen there is a stove, a table, chairs, a dishwasher and a fridge. Well, that is about my house. This is what my house looks like.</p>
          </div>
        `,
        'Speaking Bank · Level A1',
        '29'
      )
    ],
    // Разворот 16 (стр. 30–31)
    [
      wrapPage(
        'Speaking · Разговорная практика',
        'Topics 4–5',
        `
          <div class="heading-block">
            <span class="en">4. Weather & 5. The Internet</span>
            <span class="ru">Погода и Интернет</span>
          </div>
          <div class="speaking-text">
            <p><strong>4. Weather:</strong> Let me tell you about weather. There are 4 seasons in a year: winter, spring, summer and autumn. In winter the weather is cold. It usually snows, and the children play snowballs. In spring the weather is fine, warm and gets warmer. In summer the weather is hot. The temperature reaches up to 40°C. The children swim in the pool. In autumn the weather gets colder. It is windy and cloudy, and it often rains. <em>As for me, my favorite season is…</em></p>
            <p><strong>5. Internet:</strong> The Internet has entered very tightly into human life. In almost every home, people use a worldwide global network. Using the Internet, you can read books, watch movies and search for the necessary information online.</p>
          </div>
        `,
        'Speaking Bank · Level A1',
        '30'
      ),
      wrapPage(
        'Speaking · Разговорная практика',
        'Topic 6',
        `
          <div class="heading-block">
            <span class="en">6. My Free Time</span>
            <span class="ru">Моё свободное время</span>
          </div>
          <div class="speaking-text">
            <p>Let me tell you about my free time. Some people in their free time watch TV, read newspapers and books, play on the phone or play football.</p>
            <p>My free day is Sunday. On Sunday I get up very late, at 9 or 10 o'clock. I eat breakfast at 11 o'clock. I play with my younger brother and play football in the street.</p>
            <p>We finish playing at 7 p.m. I come home, take a shower and play on my phone from 9 to 11 p.m. I go to bed at 12 a.m.</p>
          </div>
        `,
        'Speaking Bank · Level A1',
        '31'
      )
    ],
    // Разворот 17 (стр. 32–33)
    [
      wrapPage(
        'Speaking · Разговорная практика',
        'Topic 7',
        `
          <div class="heading-block">
            <span class="en">7. Kebab — How to Prepare</span>
            <span class="ru">Как приготовить шашлык</span>
          </div>
          <div class="speaking-text">
            <p>Let me tell you about kebab. We take 1 kilogram of meat and add onion, salt, paprika, lamb fat (kurdyuk), cumin, black pepper and other spices to taste.</p>
            <p>We mix it all well and leave it for an hour or an hour and a half so that the meat marinates and rests.</p>
            <p>Then we take the skewers and put the meat on them. After that, we get the mangal ready and cook the kebab. There are many kinds of kebab.</p>
          </div>
        `,
        'Speaking Bank · Level A1',
        '32'
      ),
      wrapPage(
        'Grammar Review · Работа над ошибками',
        'Notes Check',
        `
          <div class="heading-block">
            <span class="en">Common Mistakes Fix</span>
            <span class="ru">Разбор ошибок из рукописного конспекта</span>
          </div>
          <div class="rule-card crimson-accent">
            <h4>1. Отрицание в Past Simple (после did not нужен V1)</h4>
            <div class="error-fix-row">
              <div class="err-pill">✕ I did not went school</div>
              <div class="ok-pill">✓ I did not go to school</div>
            </div>
          </div>
          <div class="rule-card crimson-accent">
            <h4>2. Модальный глагол в прошлом (не используем did + can)</h4>
            <div class="error-fix-row">
              <div class="err-pill">✕ He did not can spoke</div>
              <div class="ok-pill">✓ He could not (couldn't) speak</div>
            </div>
          </div>
          <div class="rule-card">
            <h4>3. Глаголы состояния в Present Continuous</h4>
            <div class="error-fix-row">
              <div class="err-pill">✕ I am liking / knowing</div>
              <div class="ok-pill">✓ I like / I know</div>
            </div>
          </div>
        `,
        'ENGLISH LANGUAGE · End of Level A1',
        '33'
      )
    ]
  ];
}

function getAllSpreads() {
  const titleSpread = [
    `<div class="page art-only"><img src="Gemini_Generated_Image_a791g8a791g8a791 (2).jpg" alt="American Endpaper" /></div>`,
    wrapPage(
      'ENGLISH LANGUAGE',
      'Level A1 · Elementary',
      `
        <div class="title-sheet">
          <div class="stars">★ ★ ★ ★ ★</div>
          <h1>ENGLISH LANGUAGE</h1>
          <div class="sub">Уровень A1 · Базовый курс</div>
          <div class="divider"></div>
          <p>
            Полный структурированный курс английского языка: 12 базовых грамматических тем,
            словарь, домашние задания, интерактивная самопроверка и разговорные топики.
          </p>
        </div>
      `,
      'American Edition · Базовый курс',
      '01'
    )
  ];

  return [
    titleSpread,
    renderTocSpread(),
    ...LESSONS.map(buildLessonSpread),
    ...buildSpeakingSpreads()
  ];
}

let bookOpened = false;
let spreadIdx = 0;
let leafTurning = false;

const coverBox = document.getElementById('coverBox');
const bookFrame = document.getElementById('bookFrame');
const spreadEl = document.getElementById('spread');
const flipLeaf = document.getElementById('flipLeaf');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const homeBtn = document.getElementById('homeBtn');

function syncNavState() {
  const total = getAllSpreads().length;
  if (!bookOpened) {
    prevBtn.disabled = true;
    nextBtn.disabled = false;
    homeBtn.classList.remove('visible');
  } else {
    prevBtn.disabled = spreadIdx <= 0;
    nextBtn.disabled = spreadIdx >= total - 1;
    if (spreadIdx === total - 1) {
      homeBtn.classList.add('visible');
    } else {
      homeBtn.classList.remove('visible');
    }
  }
}

function drawSpread(index) {
  const spreads = getAllSpreads();
  const pair = spreads[index] || spreads[0];
  spreadEl.innerHTML = pair[0] + pair[1];
  syncNavState();
}

function openBook() {
  if (bookOpened) return;
  bookOpened = true;
  spreadIdx = 0;
  coverBox.style.display = 'none';
  bookFrame.classList.add('visible');
  drawSpread(spreadIdx);
}

function goToStart() {
  if (leafTurning) return;
  bookOpened = false;
  spreadIdx = 0;
  bookFrame.classList.remove('visible');
  coverBox.style.display = 'block';
  syncNavState();
}

function flipTo(targetIndex, dir) {
  if (leafTurning) return;
  leafTurning = true;
  flipLeaf.className = 'flip-leaf';
  void flipLeaf.offsetWidth;
  flipLeaf.classList.add(dir === 'next' ? 'to-next' : 'to-prev');

  setTimeout(() => {
    spreadIdx = targetIndex;
    drawSpread(spreadIdx);
  }, 210);

  setTimeout(() => {
    flipLeaf.className = 'flip-leaf';
    leafTurning = false;
  }, 560);
}

function nextPage() {
  if (leafTurning) return;
  if (!bookOpened) {
    openBook();
    return;
  }
  const total = getAllSpreads().length;
  if (spreadIdx < total - 1) {
    flipTo(spreadIdx + 1, 'next');
  }
}

function prevPage() {
  if (leafTurning || !bookOpened) return;
  if (spreadIdx > 0) {
    flipTo(spreadIdx - 1, 'prev');
  }
}

function jumpToSpread(targetIndex) {
  if (leafTurning) return;
  if (!bookOpened) openBook();
  const total = getAllSpreads().length;
  const clamped = Math.max(0, Math.min(total - 1, targetIndex));
  if (clamped !== spreadIdx) {
    flipTo(clamped, clamped > spreadIdx ? 'next' : 'prev');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextPage();
  if (e.key === 'ArrowLeft') prevPage();
});

syncNavState();