const labels = {
  ru: {
    needsReply: "Требуют ответа",
    accepted: "Приняты",
    overdue: "Срок истёк",
    earlierReplies: "Предыдущие ответы",
    removed: "Снят с контроля",
    extended: "Срок продлён",
  },
  kk: {
    needsReply: "Жауап қажет",
    accepted: "Қабылданды",
    overdue: "Мерзімі өтті",
    earlierReplies: "Алдыңғы жауаптар",
    removed: "Бақылаудан алынды",
    extended: "Мерзім ұзартылды",
  },
};

function comparable(text) {
  return text.trim().replace(/\s+/gu, " ").replace(/№\s+(?=\d)/gu, "№");
}

function pointCopy(point) {
  const text = (point.text || "").trim();
  // Earlier deliveries can include the instruction as the last line of the description.
  const instruction = /(?:^|\n)[ \t]*(?:Предписание|Нұсқама)[ \t]*:[ \t]*([^\r\n]+)$/iu.exec(text);
  const title = point.title?.trim() || instruction?.[1].trim() || "";
  const repeated = instruction && comparable(instruction[1]) === comparable(title);
  const body = repeated ? text.slice(0, instruction.index).trimEnd() : text;
  return { title, body: comparable(body) === comparable(title) ? "" : body };
}

export function createExecutionPanel({
  React, Icon, ReplyForm, ReplyContents, useCabinet, collectReplies, pointProgress,
  formatDate, formatDateTime, today, attachmentUrl,
}) {
  const h = React.createElement;

  function ReplyRecord({ reply }) {
    const { lang, t } = useCabinet();
    return h("article", { className: "point-reply" },
      h("header", { className: "point-reply-meta" },
        h("time", { dateTime: reply.at }, formatDateTime(reply.at, lang)),
        h("span", { className: "reply-status " + reply.status }, t.replyStates[reply.status]),
      ),
      h(ReplyContents, { reply }),
      h("small", null, reply.actor, reply.completed && " · " + t.done(formatDate(reply.completed, lang))),
      reply.status === "returned" && reply.reviewReason &&
        h("p", { className: "point-review-reason" }, t.returnedReason(reply.reviewReason)),
      reply.attachments?.length > 0 &&
        h("ul", { className: "point-files" }, reply.attachments.map(file =>
          h("li", { key: file.id },
            h("a", { href: attachmentUrl(file.id), download: file.filename },
              h(Icon, { name: "download", size: 15 }), file.filename,
            ),
          ),
        )),
    );
  }

  function ReplyHistory({ replies }) {
    const { lang, t } = useCabinet();
    const latest = replies.at(-1);
    const earlier = replies.slice(0, -1).reverse();
    return h("section", { className: "point-history" },
      h("h4", null, t.sentReplies),
      h(ReplyRecord, { reply: latest }),
      earlier.length > 0 && h("details", { className: "point-earlier" },
        h("summary", null, labels[lang].earlierReplies, " (", earlier.length, ")"),
        earlier.map(reply => h(ReplyRecord, { key: reply.id, reply })),
      ),
    );
  }

  function ExecutionPoint({ prescription, point, number, progress, replies, closed }) {
    const { lang, t } = useCabinet();
    const [editing, setEditing] = React.useState(false);
    const trigger = React.useRef(null);
    const headingId = React.useId();
    const formId = React.useId();
    const { title, body } = pointCopy(point);
    const { state, removed, approvedDeadline } = progress;
    const stateLabel = removed ? labels[lang].removed :
      state === "awaiting" && approvedDeadline ? labels[lang].extended : t.pointStates[state];
    const canReply = !closed && state !== "accepted";
    const overdue = point.deadline && state !== "accepted" && point.deadline < today();

    function closeForm() {
      setEditing(false);
      requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
    }

    return h("li", { className: "prescription-item", "aria-labelledby": headingId },
      h("div", { className: "point-overview" },
        h("div", { className: "point-copy" },
          h("div", { className: "point-kicker" },
            h("h3", { id: headingId }, t.pointN(String(number))),
            h("span", { className: "point-status", "data-state": state }, stateLabel),
          ),
          title && h("p", { className: "point-instruction" }, title),
          body && h("p", { className: title ? "point-description" : "point-description standalone" }, body),
        ),
        h("div", { className: "point-tools" },
          h("div", { className: "point-due", "data-overdue": overdue || undefined },
            h(Icon, { name: "calendar", size: 19 }),
            h("div", null,
              h("span", null, overdue ? labels[lang].overdue : t.deadline),
              point.deadline
                ? h("time", { dateTime: point.deadline }, formatDate(point.deadline, lang))
                : h("span", { className: "point-no-date" }, "—"),
            ),
          ),
          canReply && !editing && h("button", {
            type: "button", className: "button primary point-answer", ref: trigger,
            "aria-controls": formId, "aria-describedby": headingId, onClick: () => setEditing(true),
          }, h(Icon, { name: "reply", size: 16 }), replies.length && state !== "awaiting" ? t.addToPoint : t.answerPoint),
        ),
      ),
      h("div", { id: formId, hidden: !canReply || !editing }, canReply && editing &&
        h(ReplyForm, { d: prescription, point, onDone: closeForm })),
      replies.length > 0 && h(ReplyHistory, { replies }),
    );
  }

  function Count({ state, label, value }) {
    return h("div", { className: "prescription-count", "data-state": state },
      h("dt", null, label), h("dd", null, value),
    );
  }

  return function ExecutionPanel({ c: auditCase, d: prescription }) {
    const { lang, t, open } = useCabinet();
    const allReplies = collectReplies(prescription);
    const items = prescription.points.map(point => ({
      point, progress: pointProgress(allReplies, point.id),
      replies: allReplies.filter(reply => reply.pointId === point.id),
    }));
    const accepted = items.filter(item => item.progress.state === "accepted").length;
    const submitted = items.filter(item => item.progress.state === "submitted").length;
    const titleId = React.useId();

    return h("section", { className: "panel execution-panel", "aria-labelledby": titleId },
      h("header", { className: "prescription-header" },
        h("div", { className: "prescription-intro" },
          h("span", { className: "prescription-label" }, t.executionEyebrow),
          h("h2", { id: titleId }, h("button", {
            type: "button", className: "text-button prescription-document",
            onClick: () => open({ kind: "document", id: prescription.id }),
          }, prescription.title, " ", h("span", null, "№ ", prescription.number, h(Icon, { name: "next", size: 16 })))),
          h("p", null, t.executionLead),
        ),
        h("dl", { className: "prescription-summary" },
          h(Count, { state: "awaiting", label: labels[lang].needsReply, value: items.length - accepted - submitted }),
          h(Count, { state: "submitted", label: t.pointStates.submitted, value: submitted }),
          h(Count, { state: "accepted", label: labels[lang].accepted, value: accepted }),
        ),
      ),
      h("ol", { className: "prescription-items", role: "list" },
        items.map((item, index) => h(ExecutionPoint, {
          key: item.point.id, prescription, ...item, number: index + 1, closed: auditCase.status === "closed",
        })),
      ),
    );
  };
}
