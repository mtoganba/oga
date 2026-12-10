const removal = "remove_point";
const extension = "extend_deadline";

const copy = {
  ru: {
    action: "Действие по пункту",
    remove: "Снять пункт",
    extend: "Продлить срок",
    reason: "Основание снятия",
    date: "До какой даты продлить",
    optionalFiles: "Приложить документы",
    selectAction: "Выберите действие по пункту.",
    enterReason: "Укажите основание снятия пункта.",
    selectDate: "Выберите дату продления.",
    send: "Направить запрос",
    sent: "Запрос по пункту направлен на рассмотрение",
    removalRequest: "Запрос на снятие пункта с контроля",
    extensionRequest: "Запрос на продление срока",
    requestedDate: "Запрошенный срок",
  },
  kk: {
    action: "Тармақ бойынша әрекет",
    remove: "Тармақты бақылаудан алу",
    extend: "Мерзімді ұзарту",
    reason: "Бақылаудан алу негіздемесі",
    date: "Қай күнге дейін ұзарту қажет",
    optionalFiles: "Құжаттарды тіркеу",
    selectAction: "Тармақ бойынша әрекетті таңдаңыз.",
    enterReason: "Тармақты бақылаудан алу негіздемесін көрсетіңіз.",
    selectDate: "Мерзімді ұзарту күнін таңдаңыз.",
    send: "Өтініш жіберу",
    sent: "Тармақ бойынша өтініш қарауға жіберілді",
    removalRequest: "Тармақты бақылаудан алу туралы өтініш",
    extensionRequest: "Мерзімді ұзарту туралы өтініш",
    requestedDate: "Сұралған мерзім",
  },
};

function isCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Only the chosen action contributes fields to the saved reply.
export function readPointRequest(form) {
  const pointAction = form.get("pointAction");
  if (pointAction === removal) {
    const text = String(form.get("text") ?? "").trim();
    return text && text.length <= 8000 ? { pointAction, text } : null;
  }
  if (pointAction === extension) {
    const requestedDeadline = String(form.get("requestedDeadline") ?? "");
    return isCalendarDate(requestedDeadline) ? { pointAction, requestedDeadline, text: "" } : null;
  }
  return null;
}

export function pointProgress(replies, pointId) {
  const own = replies.filter(reply => reply.pointId === pointId);
  // An accepted reply from before the introduction of requests also closes the point.
  const closingReply = own.find(reply => reply.status === "accepted" && reply.pointAction !== extension);
  const latest = own.reduce((last, reply) => !last || reply.at >= last.at ? reply : last, null);
  const approved = own.filter(reply =>
    reply.status === "accepted" && reply.pointAction === extension && isCalendarDate(reply.requestedDeadline));
  const applied = approved.reduce((last, reply) =>
    !last || (reply.reviewedAt || reply.at) >= (last.reviewedAt || last.at) ? reply : last, null);
  let state = "awaiting";
  if (closingReply) state = "accepted";
  else if (latest?.status === "returned" || latest?.status === "submitted") state = latest.status;
  return { state, removed: closingReply?.pointAction === removal, approvedDeadline: applied?.requestedDeadline };
}

export function createPointRequests({ React, useCabinet, sendReply, makeRequestId, formatDate }) {
  const h = React.createElement;

  function PointReplyContents({ reply }) {
    const { lang } = useCabinet();
    const words = copy[lang];
    if (reply.pointAction === removal) {
      return h(React.Fragment, null,
        h("p", { className: "point-request-title" }, words.removalRequest),
        h("p", { className: "point-reply-text" }, h("strong", null, words.reason, " · "), reply.text));
    }
    if (reply.pointAction === extension) {
      return h(React.Fragment, null,
        h("p", { className: "point-request-title" }, words.extensionRequest),
        h("p", { className: "point-reply-text" }, words.requestedDate, " · ",
          h("time", { dateTime: reply.requestedDeadline }, formatDate(reply.requestedDeadline, lang))));
    }
    return reply.text ? h("p", { className: "point-reply-text" }, reply.text) : null;
  }

  function PointRequestForm({ d: document, point, onDone }) {
    const { lang, t, refresh, notify } = useCabinet();
    const words = copy[lang];
    const [action, setAction] = React.useState("");
    const [reason, setReason] = React.useState("");
    const [requestedDate, setRequestedDate] = React.useState("");
    const [error, setError] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [requestId] = React.useState(makeRequestId);
    const sending = React.useRef(false);
    const errorId = React.useId();

    async function submit(event) {
      event.preventDefault();
      if (sending.current) return;
      const form = event.currentTarget;
      const body = new FormData(form);
      const request = readPointRequest(body);
      if (!request) {
        const field = action === removal ? "text" : action === extension ? "requestedDeadline" : "pointAction";
        setError(action === removal ? words.enterReason : action === extension ? words.selectDate : words.selectAction);
        form.querySelector('[name="' + field + '"]').focus();
        return;
      }
      const files = Array.from(form.elements.files.files);
      if (files.some(file => !file.size || file.size > 8 * 1024 * 1024)) return setError(t.fileRequired);
      if (files.length > 10 || files.reduce((total, file) => total + file.size, 0) > 25 * 1024 * 1024) {
        return setError(t.filesInvalid);
      }
      body.set("requestId", requestId);
      body.set("pointId", point.id);
      // Browsers insert an unnamed, empty File for an untouched file input.
      body.delete("files");
      for (const file of files) body.append("files", file, file.name);
      sending.current = true;
      setBusy(true);
      setError("");
      try {
        await sendReply(document.id, body);
        await refresh();
        notify(words.sent);
        onDone();
      } catch (failure) {
        setError(failure.message);
      } finally {
        sending.current = false;
        setBusy(false);
      }
    }

    function choice(value, label, first = false) {
      return h("label", { className: "point-request-choice" },
        h("input", {
          type: "radio", name: "pointAction", value, checked: action === value, autoFocus: first,
          required: true, disabled: busy, onChange: () => { setAction(value); setError(""); },
        }), label);
    }

    return h("form", { className: "execution-form point-request-form", onSubmit: submit, noValidate: true,
      "aria-describedby": error ? errorId : undefined },
      h("fieldset", { className: "point-request-picker wide" },
        h("legend", null, words.action),
        h("div", { className: "point-request-options" },
          choice(removal, words.remove, true), choice(extension, words.extend))),
      action === removal && h("label", { className: "form-field wide" },
        h("span", null, words.reason),
        h("textarea", { name: "text", required: true, rows: 3, maxLength: 8000, disabled: busy, value: reason,
          onChange: event => { setReason(event.target.value); setError(""); } })),
      action === extension && h("label", { className: "form-field wide point-request-date" },
        h("span", null, words.date),
        h("input", { name: "requestedDeadline", type: "date", required: true, disabled: busy, value: requestedDate,
          onChange: event => { setRequestedDate(event.target.value); setError(""); } })),
      action && h("details", { className: "point-request-files wide" },
        h("summary", null, words.optionalFiles),
        h("label", { className: "form-field" },
          h("span", null, t.attachments, " · ", t.attachmentsHint),
          h("input", { type: "file", name: "files", multiple: true, disabled: busy,
            onChange: () => setError("") }))),
      error && h("div", { className: "form-error wide", role: "alert", id: errorId }, error),
      h("div", { className: "actions wide" },
        h("button", { type: "submit", className: "button primary", disabled: busy }, words.send),
        h("button", { type: "button", className: "button outline", disabled: busy, onClick: onDone }, t.cancel)));
  }
  return { PointRequestForm, PointReplyContents };
}
