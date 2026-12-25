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
      emptyHint: "Откройте проверку и нажмите «Подать возражение» у аудиторского отчёта или «Подать жалобу» у предписания.",
      noMatches: "Жалобы и возражения по этому запросу не найдены",
    },
    complaint: {
      action: "Подать жалобу",
      issuer: "Орган аудита",
      unavailableHint: "Откройте предписание в карточке проверки.",
      printIssuer: "Наименование органа, проводившего аудит",
      linkedAct: "Связанный аудиторский отчёт",
    },
    objection: {
      action: "Подать возражение",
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
      address: "Место нахождения",
      grounds: "Обстоятельства и доказательства",
      point: "Пункт аудиторского отчёта",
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
        address: "Укажите место нахождения.",
        place: "Укажите место составления.",
        point: "Выберите пункт аудиторского отчёта.",
        circumstances: "Укажите доводы по этому пункту.",
        deadline: "Срок подачи возражения по этому отчёту истёк.",
      },
      pointLabel: point => `Пункт ${point.number} отчёта`,
    },
    until: date => `до ${date}`,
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
      evidence: "Доказательства:",
      files: "Перечень прилагаемых документов:",
      filesOf: number => `К пункту № ${number}:`,
      leader: "Руководитель объекта государственного аудита:",
      signature: "Подпись",
    },
  },
  kk: {
    registry: {
      registry: "Шағымдар мен қарсылықтар",
      empty: "Әзірге берілген шағымдар мен қарсылықтар жоқ",
      emptyHint: "Тексеруді ашып, аудиторлық есептің жанындағы «Қарсылық беру» немесе нұсқаманың жанындағы «Шағым беру» батырмасын басыңыз.",
      noMatches: "Сұрау бойынша шағымдар мен қарсылықтар табылмады",
    },
    complaint: {
      action: "Шағым беру",
      issuer: "Аудит органы",
      unavailableHint: "Тексеру карточкасынан нұсқаманы ашыңыз.",
      printIssuer: "Аудит жүргізген органның атауы",
      linkedAct: "Байланысты аудиторлық есеп",
    },
    objection: {
      action: "Қарсылық беру",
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
      point: "Аудиторлық есептің тармағы",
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
        address: "Орналасқан жерін көрсетіңіз.",
        place: "Жасалған жерін көрсетіңіз.",
        point: "Аудиторлық есептің тармағын таңдаңыз.",
        circumstances: "Осы тармақ бойынша дәлелдерді көрсетіңіз.",
        deadline: "Осы есеп бойынша қарсылық беру мерзімі аяқталды.",
      },
      pointLabel: point => `Есептің ${point.number}-тармағы`,
    },
    until: date => `${date} дейін`,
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
      evidence: "Дәлелдемелер:",
      files: "Қоса тіркелген құжаттар тізімі:",
      filesOf: number => `№ ${number} тармаққа:`,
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

export function reportPoints(document) {
  return document.points.map(point => ({
    id: `report:${point.id}`, kind: "report-point", number: point.id, title: point.title ?? "", detail: point.text,
  }));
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

  function AppealAction({ auditCase, document }) {
    const { lang } = useCabinet();
    const deadline = appealDeadline(auditCase, document);
    if (!deadline) return null;
    const target = { source: auditCase.source, kind: document.kind, caseId: auditCase.id, documentId: document.id };
    const audit = isAudit(auditCase.source);
    if (deadline < today()) {
      return audit ? h("span", null, words[lang].expired[appealType(target)](formatDate(deadline, lang))) : null;
    }
    return h(React.Fragment, null,
      h(Link, { to: appealFormPath(target), className: "text-button reply-link" },
        h(Icon, { name: "file", size: 14 }), appealWords(baseWords[lang], lang, target).action),
      audit && h("span", null, words[lang].until(formatDate(deadline, lang))));
  }

  // В окне отчёта: ознакомление регистрируется вместе с поданным возражением.
  function ObjectionButton({ auditCase, document, onOpen }) {
    const { lang } = useCabinet();
    if (!isAudit(auditCase.source) || !isObjection(document) || appealDeadline(auditCase, document) < today()) return null;
    const own = words[lang].objection;
    return h(Link, {
      className: "button outline", onClick: onOpen,
      to: appealFormPath({ kind: document.kind, caseId: auditCase.id, documentId: document.id }),
    }, h(Icon, { name: "file", size: 16 }), document.receipt ? own.action : own.acknowledge);
  }

  function ObjectionPaper({ content, submitted }) {
    const { lang, applicant, target, grounds } = content;
    const text = words[lang].paper;
    const blank = "____________________";
    const attached = grounds.filter(({ attachments }) => attachments.length);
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
          h("h4", null, text.point(point?.number ?? "__"), " ", point?.title),
          h("p", { className: "complaint-paper-text" }, circumstances || "—"),
          h("p", null, text.evidence, " ", attachments.map(file => file.filename).join(", ") || "—")))),
      section(5, text.files, ...(attached.length
        ? attached.map(({ point, attachments }, index) =>
          h("div", { className: "complaint-paper-ground", key: point?.id ?? index },
            h("h4", null, text.filesOf(point?.number ?? "__")),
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

  return { AppealAction, ObjectionButton, ObjectionPaper };
}
