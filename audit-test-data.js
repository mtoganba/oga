// Учебные дела ВГА и СВА. Печатные формы лежат рядом: <id документа>-<язык>.pdf.
const REPORT_SENT = "2026-12-24T05:00:00Z";
const PRESCRIPTION_SENT = "2026-12-25T05:00:00Z";

// Местонахождение объекта берётся в возражение из профиля.
const address = { ru: "г. Астана, ул. Учебная, 1", kk: "Астана қ., Учебная көшесі, 1" };

const cases = [
  {
    id: "6d0f3f0a-51f2-4c0e-9f0b-1a7c5b2e4d15",
    source: "vga",
    auditType: "compliance",
    number: "ЭВГА-2026-015",
    title: {
      ru: "Тестовый аудит государственных закупок",
      kk: "Мемлекеттік сатып алудың тесттік аудиті",
    },
    issuer: {
      ru: "Департамент внутреннего государственного аудита",
      kk: "Ішкі мемлекеттік аудит департаменті",
    },
    start: "2026-11-30",
    end: "2026-12-23",
    report: {
      id: "0b8a5c1e-7d34-4f86-a2c9-3e1f60d7b815",
      number: "15-АО",
      violations: [
        {
          title: { ru: "Планирование закупок", kk: "Сатып алуды жоспарлау" },
          text: {
            ru: "Годовой план государственных закупок размещён на веб-портале с нарушением срока.",
            kk: "Мемлекеттік сатып алудың жылдық жоспары веб-порталда мерзімі бұзылып орналастырылған.",
          },
        },
        {
          title: { ru: "Исполнение договоров", kk: "Шарттардың орындалуы" },
          text: {
            ru: "За просрочку поставки товара поставщику не начислена неустойка.",
            kk: "Тауарды жеткізу мерзімі өткені үшін өнім берушіге тұрақсыздық айыбы есептелмеген.",
          },
        },
        {
          title: { ru: "Учёт обязательств", kk: "Міндеттемелерді есепке алу" },
          text: {
            ru: "Кредиторская задолженность по двум договорам не подтверждена актами сверки.",
            kk: "Екі шарт бойынша кредиторлық берешек салыстырып тексеру актілерімен расталмаған.",
          },
        },
      ],
    },
    prescription: {
      id: "c47e92d3-18b6-4a5f-8e70-9d2b3f61a815",
      number: "15-ПР",
      points: [
        {
          title: { ru: "Начислить неустойку поставщику", kk: "Өнім берушіге тұрақсыздық айыбын есептеу" },
          text: {
            ru: "Начислить и взыскать неустойку за просрочку поставки товара.",
            kk: "Тауарды жеткізу мерзімі өткені үшін тұрақсыздық айыбын есептеп, өндіріп алу.",
          },
          deadline: "2027-01-22",
        },
        {
          title: { ru: "Провести сверку расчётов", kk: "Есеп айырысуларды салыстырып тексеру" },
          text: {
            ru: "Провести сверку расчётов с поставщиками и представить подписанные акты.",
            kk: "Өнім берушілермен есеп айырысуларды салыстырып тексеріп, қол қойылған актілерді ұсыну.",
          },
          deadline: "2027-01-29",
        },
      ],
    },
  },
  {
    id: "a95c4d07-6b1e-4f3a-8d29-e7403b8c1f16",
    source: "vga",
    auditType: "consolidated",
    number: "ЭВГА-2026-016",
    title: {
      ru: "Тестовый аудит консолидированной финансовой отчётности",
      kk: "Шоғырландырылған қаржылық есептіліктің тесттік аудиті",
    },
    issuer: {
      ru: "Департамент внутреннего государственного аудита",
      kk: "Ішкі мемлекеттік аудит департаменті",
    },
    start: "2026-12-01",
    end: "2026-12-23",
    report: {
      id: "3e8b2f96-c50d-4a17-9f64-b1d7082e5a16",
      number: "16-АО",
      violations: [
        {
          title: { ru: "Представительские расходы", kk: "Өкілдік шығыстар" },
          text: {
            ru: "Представительские расходы отражены в отчётности без подтверждающих документов.",
            kk: "Өкілдік шығыстар есептілікте растайтын құжаттарсыз көрсетілген.",
          },
        },
        {
          title: { ru: "Взаимные операции", kk: "Өзара операциялар" },
          text: {
            ru: "При консолидации не исключены взаимные расчёты с подведомственной организацией.",
            kk: "Шоғырландыру кезінде ведомстволық бағынысты ұйыммен өзара есеп айырысулар алынып тасталмаған.",
          },
        },
      ],
    },
    prescription: {
      id: "d6107c3b-94ea-4b82-a3f5-5c2e9d804b16",
      number: "16-ПР",
      points: [
        {
          title: { ru: "Подтвердить представительские расходы", kk: "Өкілдік шығыстарды растау" },
          text: {
            ru: "Представить документы, подтверждающие представительские расходы.",
            kk: "Өкілдік шығыстарды растайтын құжаттарды ұсыну.",
          },
          deadline: "2027-01-22",
        },
        {
          title: { ru: "Исправить консолидированную отчётность", kk: "Шоғырландырылған есептілікті түзету" },
          text: {
            ru: "Исключить взаимные расчёты и представить исправленную отчётность.",
            kk: "Өзара есеп айырысуларды алып тастап, түзетілген есептілікті ұсыну.",
          },
          deadline: "2027-01-29",
        },
      ],
    },
  },
  {
    id: "e2b7a9c4-3f58-4d61-b0a3-7c94d15e2f12",
    source: "sva",
    auditType: "compliance",
    number: "СВА-2026-012",
    title: {
      ru: "Тестовый аудит учёта материальных запасов",
      kk: "Материалдық қорларды есепке алудың тесттік аудиті",
    },
    issuer: { ru: "Служба внутреннего аудита", kk: "Ішкі аудит қызметі" },
    start: "2026-12-01",
    end: "2026-12-23",
    report: {
      id: "91d6e4f8-2a7c-4b3d-95e1-c08f7a3b6d12",
      number: "12-АО",
      violations: [
        {
          title: { ru: "Инвентаризация", kk: "Түгендеу" },
          text: {
            ru: "Годовая инвентаризация материальных запасов проведена не в полном объёме.",
            kk: "Материалдық қорларды жылдық түгендеу толық көлемде жүргізілмеген.",
          },
        },
        {
          title: { ru: "Списание запасов", kk: "Қорларды есептен шығару" },
          text: {
            ru: "К трём актам на списание не приложены подтверждающие документы.",
            kk: "Есептен шығару туралы үш актіге растайтын құжаттар қоса берілмеген.",
          },
        },
      ],
    },
    prescription: {
      id: "5f3c1b7e-d942-4e08-a6b5-20e8c97f4a12",
      number: "12-ПР",
      points: [
        {
          title: { ru: "Провести инвентаризацию", kk: "Түгендеу жүргізу" },
          text: {
            ru: "Провести полную инвентаризацию материальных запасов и представить её результаты.",
            kk: "Материалдық қорларды толық түгендеп, оның нәтижелерін ұсыну.",
          },
          deadline: "2027-01-22",
        },
        {
          title: { ru: "Дополнить акты на списание", kk: "Есептен шығару актілерін толықтыру" },
          text: {
            ru: "Приложить подтверждающие документы к актам на списание.",
            kk: "Есептен шығару актілеріне растайтын құжаттарды қоса беру.",
          },
          deadline: "2027-01-29",
        },
      ],
    },
  },
];

function localPoints(points, lang) {
  return points.map((point, index) => ({
    ...point, id: String(index + 1), title: point.title[lang], text: point.text[lang],
  }));
}

function buildCase(item, lang, kinds) {
  const { report, prescription } = item;
  const shared = { version: 1, receipt: null, replies: [] };
  return {
    id: item.id, source: item.source, auditType: item.auditType, category: null, number: item.number,
    title: item.title[lang], issuer: item.issuer[lang],
    start: item.start, end: item.end, status: "execution",
    documents: [
      {
        ...shared, id: report.id, sourceId: "report", kind: "report", title: kinds[item.source].report,
        number: report.number, sentAt: REPORT_SENT, points: [], action: null,
        violations: report.violations.map((violation, index) => ({
          number: String(index + 1), title: violation.title[lang], text: violation.text[lang],
        })),
      },
      {
        ...shared, id: prescription.id, sourceId: "prescription", kind: "prescription",
        title: kinds[item.source].prescription, number: prescription.number, sentAt: PRESCRIPTION_SENT,
        points: localPoints(prescription.points, lang), relatedActId: report.id,
        action: { type: "points", deadline: null, options: [], allowRefusal: false, pending: true },
      },
    ],
  };
}

const notice = (item, document, sentAt) => ({
  id: document.id, sender: item.source, caseId: item.id, documentId: document.id, created_at: sentAt,
});

export function withAuditTests(demo) {
  const snapshots = Object.fromEntries(Object.entries(demo.snapshots).map(([lang, snapshot]) => [lang, {
    ...snapshot,
    data: {
      ...snapshot.data,
      profile: { ...snapshot.data.profile, address: address[lang] },
      cases: [...cases.map(item => buildCase(item, lang, snapshot.catalog.kinds)), ...snapshot.data.cases],
    },
  }]));
  return {
    ...demo,
    snapshots,
    notices: [
      ...cases.map(item => notice(item, item.prescription, PRESCRIPTION_SENT)),
      ...cases.map(item => notice(item, item.report, REPORT_SENT)),
      ...demo.notices,
    ],
  };
}
