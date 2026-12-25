// Возражения на аудиторский отчёт и жалобы на предписание в делах ВГА и СВА.
const OBJECTION_WORKING_DAYS = 10;

const isAudit = source => source === "vga" || source === "sva";
export const isObjection = target => target?.kind === "report";

export const appealFormPath = ({ kind, caseId, documentId }) =>
  `/checks/${caseId}/${kind === "report" ? "objection" : "complaint"}/${documentId}`;
export const appealPath = (target, id) => `/${isObjection(target) ? "objections" : "complaints"}/${id}`;

const words = {
  ru: {
    registry: {
      registry: "Жалобы и возражения",
      filed: "Подано",
      empty: "Поданных жалоб и возражений пока нет",
      emptyHint: "Откройте проверку и нажмите «Направить возражение» у аудиторского отчёта или «Направить жалобу» у предписания.",
      noMatches: "Жалобы и возражения по этому запросу не найдены",
    },
    complaint: {
      issuer: "Орган аудита",
      unavailableHint: "Откройте предписание в карточке проверки.",
      printIssuer: "Наименование органа, проводившего аудит",
      linkedAct: "Связанный аудиторский отчёт",
    },
    objection: {
      action: "Направить возражение",
      acknowledge: "Ознакомиться с возражением",
      formTitle: "Подача возражения",
      complaint: "Возражение",
      documentFiled: "Возражение направлено",
      submittedComplaint: "Направленное возражение",
      backToComplaints: "К жалобам и возражениям",
      headings: { report: "Возражение на аудиторский отчёт" },
      document: "Аудиторский отчёт",
      issuer: "Орган аудита",
      language: "Язык возражения",
      sections: "Разделы возражения",
      place: "Место составления",
      address: "Местонахождение",
      grounds: "Обстоятельства и доказательства",
      point: "Оспариваемый пункт",
      actPoints: "Пункты отчёта",
      circumstances: "Доводы",
      circumstancesHint: "Укажите обстоятельства, на которых основаны ваши требования",
      attachments: "Доказательства",
      demoSubmit: "Демоверсия. Возражение сохраняется в этом браузере. При подаче регистрируется и ознакомление с отчётом.",
      draftTitle: "Черновик возражения",
      signAndSubmit: "Подписать и подать возражение",
      signatureTitle: "Подписание возражения",
      signing: "Подписываем возражение…",
      unavailable: "Подача возражения недоступна",
      unavailableHint: "Откройте аудиторский отчёт в карточке проверки.",
      storageError: "Не удалось сохранить возражение. Повторите попытку.",
      alreadySubmitted: "Этот черновик уже подписан и подан. Возражение доступно в разделе «Апелляционная комиссия».",
      issues: {
        place: "Укажите место составления.",
        point: "Выберите пункт отчёта или нарушение.",
        circumstances: "Укажите доводы по этому пункту.",
        deadline: "Срок подачи возражения по этому отчёту истёк.",
      },
      pointLabel: point => point.kind === "violation"
        ? `Нарушение № ${point.number} · п. ${point.section} отчёта`
        : `Пункт ${point.number} отчёта`,
    },
    until: { objection: date => `Возражение до ${date}`, complaint: date => `Жалоба до ${date}` },
    expired: { objection: date => `Срок подачи возражения истёк ${date}`, complaint: date => `Срок подачи жалобы истёк ${date}` },
    review: {
      complaint: {
        draftDecision: "Апелляционная комиссия предварительно изучила доводы жалобы и материалы аудита. Если у вас есть замечания к проекту решения, направьте их с подтверждающими документами в срок, указанный в карточке обращения.",
      },
      objection: {
        request: "Для рассмотрения возражения просим представить пояснения по указанным в нём обстоятельствам и подтверждающие документы при их наличии.",
        draftDecision: "Апелляционная комиссия предварительно изучила доводы возражения и материалы аудита. Если у вас есть замечания к проекту решения, направьте их с подтверждающими документами в срок, указанный в карточке обращения.",
        finalAnswer: "Апелляционная комиссия завершила рассмотрение возражения и поступивших по нему материалов. Настоящий документ является окончательным ответом по возражению.",
      },
    },
    // Тексты печатной формы повторяют утверждённый образец возражения.
    paper: {
      to: "Возражение Апелляционной комиссии при уполномоченном органе по внутреннему государственному аудиту и финансовому контролю",
      copy: "Копия:",
      signedOn: date => date,
      title: "Возражение",
      subject: (number, date) => `На аудиторский отчёт № ${number} от ${date}`,
      applicant: "Фамилия, имя, отчество (при его наличии) либо полное наименование лица, подающего возражение, его место жительства (место нахождения):",
      bin: "Бизнес-идентификационный номер:",
      issuer: "Наименование уполномоченного органа по внутреннему государственному аудиту, проводившего государственный аудит:",
      grounds: "Обстоятельства, на которые объект государственного аудита, подавший возражение, основывает свои требования, и доказательства, подтверждающие эти обстоятельства.",
      point: number => `Пункт № ${number}.`,
      violation: (number, section) => `Нарушение № ${number} (пункт ${section} отчёта).`,
      evidence: "Доказательства:",
      files: "Перечень прилагаемых документов:",
      filesOf: number => `К пункту № ${number}:`,
      filesOfViolation: number => `К нарушению № ${number}:`,
      leader: "Руководитель объекта государственного аудита:",
      signature: "Подпись",
    },
  },
  kk: {
    registry: {
      registry: "Шағымдар мен қарсылықтар",
      empty: "Әзірге берілген шағымдар мен қарсылықтар жоқ",
      emptyHint: "Тексеруді ашып, аудиторлық есептің жанындағы «Қарсылық жолдау» немесе нұсқаманың жанындағы «Шағым жолдау» батырмасын басыңыз.",
      noMatches: "Сұрау бойынша шағымдар мен қарсылықтар табылмады",
    },
    complaint: {
      issuer: "Аудит органы",
      unavailableHint: "Тексеру карточкасынан нұсқаманы ашыңыз.",
      printIssuer: "Аудит жүргізген органның атауы",
      linkedAct: "Байланысты аудиторлық есеп",
    },
    objection: {
      action: "Қарсылық жолдау",
      acknowledge: "Қарсылық білдіріп танысу",
      formTitle: "Қарсылық беру",
      complaint: "Қарсылық",
      documentFiled: "Қарсылық жолданды",
      submittedComplaint: "Жолданған қарсылық",
      backToComplaints: "Шағымдар мен қарсылықтарға",
      headings: { report: "Аудиторлық есепке қарсылық" },
      document: "Аудиторлық есеп",
      issuer: "Аудит органы",
      deadline: "Қарсылық беру мерзімі",
      language: "Қарсылық тілі",
      sections: "Қарсылық бөлімдері",
      place: "Жасалған жері",
      address: "Орналасқан жері",
      grounds: "Мән-жайлар мен дәлелдемелер",
      point: "Дауланатын тармақ",
      actPoints: "Есептің тармақтары",
      circumstances: "Дәлелдер",
      circumstancesHint: "Талаптарыңыз негізделетін мән-жайларды көрсетіңіз",
      attachments: "Дәлелдемелер",
      demoSubmit: "Демонстрациялық нұсқа. Қарсылық осы браузерде сақталады. Қарсылық берілгенде есеппен танысу да тіркеледі.",
      draftTitle: "Қарсылық жобасы",
      signAndSubmit: "Қол қою және қарсылық беру",
      signatureTitle: "Қарсылыққа қол қою",
      signing: "Қарсылыққа қол қойылуда…",
      unavailable: "Қарсылық беру қолжетімсіз",
      unavailableHint: "Тексеру карточкасынан аудиторлық есепті ашыңыз.",
      storageError: "Қарсылықты сақтау мүмкін болмады. Қайта көріңіз.",
      alreadySubmitted: "Бұл жобаға қол қойылып, ол берілді. Қарсылық «Апелляциялық комиссия» бөлімінде қолжетімді.",
      issues: {
        place: "Жасалған жерін көрсетіңіз.",
        point: "Есептің тармағын немесе бұзушылықты таңдаңыз.",
        circumstances: "Осы тармақ бойынша дәлелдерді көрсетіңіз.",
        deadline: "Осы есеп бойынша қарсылық беру мерзімі аяқталды.",
      },
      pointLabel: point => point.kind === "violation"
        ? `№ ${point.number} бұзушылық · есептің ${point.section}-тармағы`
        : `Есептің ${point.number}-тармағы`,
    },
    until: { objection: date => `Қарсылық ${date} дейін`, complaint: date => `Шағым ${date} дейін` },
    expired: { objection: date => `Қарсылық беру мерзімі ${date} аяқталды`, complaint: date => `Шағым беру мерзімі ${date} аяқталды` },
    review: {
      complaint: {
        draftDecision: "Апелляциялық комиссия шағымның уәждерін және аудит материалдарын алдын ала зерделеді. Шешім жобасына ескертулеріңіз болса, оларды растайтын құжаттармен бірге өтініш карточкасында көрсетілген мерзімде жолдаңыз.",
      },
      objection: {
        request: "Қарсылықты қарау үшін онда көрсетілген мән-жайлар бойынша түсініктемелерді және бар болса, растайтын құжаттарды ұсынуыңызды сұраймыз.",
        draftDecision: "Апелляциялық комиссия қарсылықтың уәждерін және аудит материалдарын алдын ала зерделеді. Шешім жобасына ескертулеріңіз болса, оларды растайтын құжаттармен бірге өтініш карточкасында көрсетілген мерзімде жолдаңыз.",
        finalAnswer: "Апелляциялық комиссия қарсылықты және ол бойынша келіп түскен материалдарды қарауды аяқтады. Осы құжат қарсылық бойынша түпкілікті жауап болып табылады.",
      },
    },
    paper: {
      to: "Ішкі мемлекеттік аудит және қаржылық бақылау жөніндегі уәкілетті органның жанындағы апелляциялық комиссия",
      copy: "Көшірмесі:",
      signedOn: date => `${date} ж.`,
      title: "Қарсылық",
      subject: (number, date) => `${date} жылғы № ${number} аудиторлық есепке`,
      applicant: "Тегі, аты, әкесінің аты (ол болған жағдайда) немесе қарсылық иесінің толық атауы, оның тұрғылықты жері (орналасқан жері):",
      bin: "Бизнес-сәйкестендіру нөмірі:",
      issuer: "Мемлекеттік аудит жүргізген ішкі мемлекеттік аудит жөніндегі уәкілетті органның атауы:",
      grounds: "Қарсылық беретін мемлекеттік аудит объектісі өз талаптарын негіздейтін мән-жайлар және осы мән-жайларды растайтын дәлелдемелер.",
      point: number => `№ ${number}.`,
      violation: (number, section) => `№ ${number} бұзушылық (есептің ${section}-тармағы).`,
      evidence: "Дәлелдемелер:",
      files: "Қоса тіркелген құжаттар тізімі:",
      filesOf: number => `№ ${number} тармаққа:`,
      filesOfViolation: number => `№ ${number} бұзушылыққа:`,
      leader: "Мемлекеттік аудит объектісінің басшысы:",
      signature: "Қолы",
    },
  },
};

const appealType = target => isObjection(target) ? "objection" : "complaint";

// Базовые тексты написаны для жалоб профконтроля. У ВГА и СВА часть формулировок своя.
export function appealWords(base, lang, target) {
  if (!isAudit(target?.source)) return base;
  const own = words[lang][appealType(target)];
  return {
    ...base, ...own,
    headings: { ...base.headings, ...own.headings },
    issues: { ...base.issues, ...own.issues },
  };
}

export const registryWords = (base, lang) => ({ ...base, ...words[lang].registry });
export const objectionTitle = (lang, form) => words[lang].objection[form ? "formTitle" : "complaint"];

export function reviewBody({ lang, target }, kind, base) {
  return isAudit(target.source) ? words[lang].review[appealType(target)][kind] ?? base : base;
}

// Пункты печатных форм отчёта. findings: пункт, в котором описаны выявленные нарушения.
const reportForms = {
  compliance: {
    name: { ru: "Аудит соответствия", kk: "Сәйкестік аудиті" },
    findings: 11,
    items: {
      ru: [
        "Наименование объекта государственного аудита",
        "Тип внутреннего государственного аудита",
        "Вид проверки",
        "Поручение на проведение аудиторского мероприятия",
        "Внутренний государственный аудит проведен",
        "Цель, предмет внутреннего государственного аудита",
        "Период, охваченный внутренним государственным аудитом",
        "Сроки проведения внутреннего государственного аудита",
        "Должностные лица объекта государственного аудита",
        "Сведения о результатах предыдущего государственного аудита (контроля) и проверок",
        "Сведения о результатах проведенного внутреннего государственного аудита",
        "Оценка в области государственного аудита или деятельности объекта аудита на предмет соответствия выявленных результатов показателям государственного аудита",
        "Воспрепятствования в проведении внутреннего государственного аудита",
        "Меры, принятые в ходе внутреннего государственного аудита",
        "Уведомление о выявленных нарушениях субъектов предпринимательства и иных лиц (статья 37 Закона)",
      ],
      kk: [
        "Мемлекеттік аудит объектісінің атауы",
        "Ішкі мемлекеттік аудит типі",
        "Тексеру түрі",
        "Аудиторлық іс-шараны жүргізуге тапсырма",
        "Ішкі мемлекеттік аудитті жүргізген",
        "Ішкі мемлекеттік аудиттің мақсаты, нысанасы",
        "Ішкі мемлекеттік аудитпен қамтылған кезең",
        "Ішкі мемлекеттік аудит жүргізу мерзімдері",
        "Мемлекеттік аудит объектісінің лауазымды адамдары",
        "Алдыңғы мемлекеттік аудит (бақылау) және тексерулер нәтижелері туралы мәліметтер",
        "Жүргізілген ішкі мемлекеттік аудит нәтижелері туралы мәліметтер",
        "Анықталған нәтижелердің мемлекеттік аудит көрсеткіштеріне сәйкестігі тұрғысынан мемлекеттік аудит саласындағы немесе аудит объектісінің қызметін бағалау",
        "Ішкі мемлекеттік аудит жүргізуге кедергі келтіру",
        "Ішкі мемлекеттік аудит барысында қабылданған шаралар",
        "Кәсіпкерлік субъектілерін және өзге де тұлғаларды анықталған бұзушылықтар туралы хабардар ету (Заңның 37-бабы)",
      ],
    },
  },
  consolidated: {
    name: { ru: "Аудит консолидированной финансовой отчётности", kk: "Шоғырландырылған қаржылық есептілік аудиті" },
    findings: 7,
    items: {
      ru: [
        "Мы провели аудит",
        "Должностные лица объекта государственного аудита",
        "Ответственность руководства государственного органа (учреждения) за консолидированную финансовую отчетность",
        "Ответственность аудитора",
        "Сведения о результатах предыдущего внутреннего государственного аудита",
        "Воспрепятствования в проведении внутреннего государственного аудита",
        "Основание для выражения аудиторского мнения",
        "Мнение аудитора",
        "Меры, принятые объектом в ходе государственного аудита",
      ],
      kk: [
        "Біз аудит жүргіздік",
        "Мемлекеттік аудит объектісінің лауазымды адамдары",
        "Мемлекеттік орган (мекеме) басшылығының шоғырландырылған қаржылық есептілік үшін жауапкершілігі",
        "Аудитордың жауапкершілігі",
        "Алдыңғы ішкі мемлекеттік аудит нәтижелері туралы мәліметтер",
        "Ішкі мемлекеттік аудит жүргізуге кедергі келтіру",
        "Аудиторлық пікір білдіру үшін негіз",
        "Аудитордың пікірі",
        "Мемлекеттік аудит барысында объект қабылдаған шаралар",
      ],
    },
  },
};

const auditTypeLabel = { ru: "Тип аудита", kk: "Аудит типі" };
export const addressLabel = { ru: "Местонахождение", kk: "Орналасқан жері" };

export function auditTypeFact(auditCase, lang) {
  const form = reportForms[auditCase.auditType];
  return form ? { label: auditTypeLabel[lang], value: form.name[lang] } : null;
}

// Оспорить можно любой пункт отчёта или отдельное нарушение.
export function reportPoints(auditCase, document, lang) {
  const { items, findings } = reportForms[auditCase.auditType] ?? reportForms.compliance;
  return [
    ...items[lang].map((title, index) => ({
      id: `report-item:${index + 1}`, kind: "report-point", number: String(index + 1), title,
    })),
    ...(document.violations ?? []).map(violation => ({
      id: `violation:${violation.number}`, kind: "violation", number: violation.number, section: findings,
      title: violation.title, detail: violation.text,
    })),
  ];
}

export function createAppealRules({ addWorkingDays, complaintDeadline, dayOf }) {
  const receivedOn = document => dayOf(new Date(document.sentAt));

  function appealDeadline(auditCase, document) {
    if (auditCase.source === "prof") return complaintDeadline(document);
    if (!isAudit(auditCase.source)) return null;
    // Срок считается со дня, следующего за днём поступления отчёта.
    if (document.kind === "report") return addWorkingDays(receivedOn(document), OBJECTION_WORKING_DAYS);
    if (document.kind === "prescription") return complaintDeadline({ complaintKnownOn: receivedOn(document) });
    return null;
  }

  const issuedOn = (auditCase, document) =>
    document.issuedOn ?? (isAudit(auditCase.source) ? receivedOn(document) : null);

  return { appealDeadline, issuedOn };
}

export function createAuditAppeals({ React, Icon, Link, useCabinet, appealDeadline, baseWords, formatDate, today, attachmentUrl }) {
  const h = React.createElement;

  const targetOf = (auditCase, document) =>
    ({ source: auditCase.source, kind: document.kind, caseId: auditCase.id, documentId: document.id });

  // Ссылка на жалобу в профконтроле, срок подачи в ВГА и СВА.
  function AppealAction({ auditCase, document }) {
    const { lang } = useCabinet();
    const deadline = appealDeadline(auditCase, document);
    if (!deadline) return null;
    const target = targetOf(auditCase, document);
    const expired = deadline < today();
    if (isAudit(auditCase.source)) {
      const note = words[lang][expired ? "expired" : "until"][appealType(target)];
      return h("span", null, note(formatDate(deadline, lang)));
    }
    return expired ? null : h(Link, { to: appealFormPath(target), className: "text-button reply-link" },
      h(Icon, { name: "file", size: 14 }), baseWords[lang].action);
  }

  function AppealButton({ auditCase, document, onOpen, acknowledging = false }) {
    const { lang } = useCabinet();
    if (!isAudit(auditCase.source)) return null;
    const deadline = appealDeadline(auditCase, document);
    if (!deadline || deadline < today()) return null;
    const target = targetOf(auditCase, document);
    const own = appealWords(baseWords[lang], lang, target);
    // В окне отчёта ознакомление регистрируется вместе с поданным возражением.
    const label = acknowledging && isObjection(target) && !document.receipt ? own.acknowledge : own.action;
    return h(Link, { className: "button outline appeal-button", onClick: onOpen, to: appealFormPath(target) },
      h(Icon, { name: "file", size: 16 }), label);
  }

  function ObjectionPaper({ content, submitted }) {
    const { lang, applicant, target, grounds } = content;
    const text = words[lang].paper;
    const blank = "____________________";
    const attached = grounds.filter(({ attachments }) => attachments.length);
    const pointTitle = point => point?.kind === "violation"
      ? text.violation(point.number, point.section) : text.point(point?.number ?? "__");
    const filesTitle = point => point?.kind === "violation"
      ? text.filesOfViolation(point.number) : text.filesOf(point?.number ?? "__");
    const section = (number, title, ...body) =>
      h("section", null, h("h3", null, `${number}. ${title}`), ...body);

    return h("article", { className: "complaint-paper", lang },
      h("header", { className: "complaint-letter-header" },
        h("p", null, text.to),
        h("p", null, h("strong", null, text.copy), " ", target.issuer),
        h("p", null, content.place || blank),
        h("p", null, submitted ? text.signedOn(formatDate(submitted.submittedAt, lang)) : blank)),
      h("h2", null, text.title),
      h("p", { className: "complaint-paper-related" }, text.subject(target.number, formatDate(target.issuedOn, lang))),
      section(1, text.applicant, h("p", null, applicant.name, ", ", content.postalAddress || blank)),
      section(2, text.bin, h("p", null, applicant.id)),
      section(3, text.issuer, h("p", null, target.issuer)),
      section(4, text.grounds, ...grounds.map(({ point, circumstances, attachments }, index) =>
        h("div", { className: "complaint-paper-ground", key: point?.id ?? index },
          h("h4", null, pointTitle(point), " ", point?.title),
          h("p", { className: "complaint-paper-text" }, circumstances || "—"),
          h("p", null, text.evidence, " ", attachments.map(file => file.filename).join(", ") || "—")))),
      section(5, text.files, ...(attached.length
        ? attached.map(({ point, attachments }, index) =>
          h("div", { className: "complaint-paper-ground", key: point?.id ?? index },
            h("h4", null, filesTitle(point)),
            h("ul", null, attachments.map(file => h("li", { key: file.id },
              submitted ? h("a", { href: attachmentUrl(file.id), download: file.filename }, file.filename) : file.filename)))))
        : [h("p", { key: "none" }, "—")])),
      h("section", null,
        h("h3", null, text.leader),
        h("p", null, content.leaderPosition || blank, ", ", content.leader || blank, ", ",
          submitted?.signature
            ? `${baseWords[lang].signedDemo} · ${formatDate(submitted.signature.at, lang)}`
            : `${text.signature} ${blank}`)));
  }

  return { AppealAction, AppealButton, ObjectionPaper };
}
