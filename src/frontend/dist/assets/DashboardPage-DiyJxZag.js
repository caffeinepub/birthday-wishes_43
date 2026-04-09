import { j as jsxRuntimeExports, c as cn, r as reactExports, b as ue, S as Skeleton, L as Link } from "./index-BU0VYd3D.js";
import { c as createLucideIcon, a as createSlot, L as Layout, P as PartyPopper, B as Button } from "./Layout-BA0NUU12.js";
import { B as Badge, I as Image } from "./badge-seF_UD_X.js";
import { R as Root$1, C as Content, a as Close, T as Title, P as Portal, O as Overlay, b as Trash2 } from "./index-D3djD1cp.js";
import { I as Input } from "./input-CxQrktT4.js";
import { u as useListMyBirthdays, a as useCreateBirthday, b as useUpdateBirthday, c as useDeleteBirthday } from "./useBirthdayApi-BVthq39r.js";
import { m as motion } from "./proxy-teGwIH5f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7", key: "136lmk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "path",
    {
      d: "M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z",
      key: "1t7hil"
    }
  ]
];
const CalendarHeart = createLucideIcon("calendar-heart", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root$1, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function daysInMonth(month) {
  return new Date(2024, month, 0).getDate();
}
function formatBirthday(month, day) {
  const m = Number(month);
  const d = Number(day);
  const monthName = MONTHS[m - 1] ?? "";
  return `${monthName} ${d}`;
}
function daysUntil(month, day) {
  const now = /* @__PURE__ */ new Date();
  const m = Number(month);
  const d = Number(day);
  const next = new Date(now.getFullYear(), m - 1, d);
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  return Math.round((next.getTime() - now.getTime()) / 864e5);
}
function sortedBirthdays(list) {
  return [...list].sort(
    (a, b) => daysUntil(a.month, a.day) - daysUntil(b.month, b.day)
  );
}
function getInviteUrl(token) {
  return `${window.location.origin}/celebrate/${token}`;
}
function BirthdayForm({
  initial,
  onSubmit,
  onCancel,
  loading
}) {
  const [name, setName] = reactExports.useState((initial == null ? void 0 : initial.name) ?? "");
  const [month, setMonth] = reactExports.useState((initial == null ? void 0 : initial.month) ?? 1);
  const [day, setDay] = reactExports.useState((initial == null ? void 0 : initial.day) ?? 1);
  const maxDay = daysInMonth(month);
  const handleMonthChange = (val) => {
    setMonth(val);
    setDay((prev) => Math.min(prev, daysInMonth(val)));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim(), BigInt(month), BigInt(day));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bday-name", children: "Person's name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "bday-name",
          value: name,
          onChange: (e) => setName(e.target.value),
          placeholder: "e.g. Emma, Dad, Alex…",
          "data-ocid": "form-name",
          autoFocus: true,
          required: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bday-month", children: "Month" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "bday-month",
            value: month,
            onChange: (e) => handleMonthChange(Number(e.target.value)),
            "data-ocid": "form-month",
            className: "w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
            children: MONTHS.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i + 1, children: m }, m))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bday-day", children: "Day" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "bday-day",
            value: day,
            onChange: (e) => setDay(Number(e.target.value)),
            "data-ocid": "form-day",
            className: "w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
            children: Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d }, d))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: loading || !name.trim(),
          className: "flex-1 bg-primary text-primary-foreground",
          "data-ocid": "form-submit",
          children: loading ? "Saving…" : initial ? "Save changes" : "Create birthday"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "form-cancel",
          children: "Cancel"
        }
      )
    ] })
  ] });
}
function BirthdayCard({
  birthday,
  index,
  onEdit,
  onDelete
}) {
  var _a;
  const [copied, setCopied] = reactExports.useState(false);
  const days = daysUntil(birthday.month, birthday.day);
  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(getInviteUrl(birthday.inviteToken));
    setCopied(true);
    ue.success("Invite link copied!");
    setTimeout(() => setCopied(false), 2e3);
  };
  const urgencyLabel = days === 0 ? "Today! 🎂" : days === 1 ? "Tomorrow! 🥳" : days <= 7 ? `In ${days} days` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay: index * 0.07 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-smooth group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 w-14 h-16 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-widest text-primary leading-none", children: (_a = MONTHS[Number(birthday.month) - 1]) == null ? void 0 : _a.slice(0, 3) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-bold text-primary leading-tight", children: Number(birthday.day) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground truncate leading-snug", children: birthday.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: formatBirthday(birthday.month, birthday.day) }),
              urgencyLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: "mt-1 text-xs bg-accent/15 text-accent border-accent/30",
                  variant: "outline",
                  "data-ocid": "birthday-urgency",
                  children: urgencyLabel
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-smooth", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "w-8 h-8 text-muted-foreground hover:text-primary",
                onClick: () => onEdit(birthday),
                "aria-label": "Edit birthday",
                "data-ocid": "birthday-edit",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "w-8 h-8 text-muted-foreground hover:text-destructive",
                onClick: () => onDelete(birthday.id),
                "aria-label": "Delete birthday",
                "data-ocid": "birthday-delete",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-4 pt-4 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs flex-1 min-w-[110px]",
              onClick: handleCopyLink,
              "data-ocid": "birthday-copy-link",
              children: [
                copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                copied ? "Copied!" : "Copy invite link"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs flex-1 min-w-[110px]",
              asChild: true,
              "data-ocid": "birthday-view-link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: getInviteUrl(birthday.inviteToken),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-3.5 h-3.5" }),
                    "View page"
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs flex-1 min-w-[110px] bg-accent text-accent-foreground hover:bg-accent/90",
              asChild: true,
              "data-ocid": "birthday-stickers",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/stickers/$birthdayId",
                  params: { birthdayId: String(birthday.id) },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-3.5 h-3.5" }),
                    "Manage stickers"
                  ]
                }
              )
            }
          )
        ] })
      ] })
    }
  );
}
function BirthdayCardSkeleton({ delay = 0 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.3, delay },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border border-border rounded-2xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-14 h-16 rounded-xl flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-md" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-md" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1 rounded-md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1 rounded-md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1 rounded-md" })
        ] })
      ] })
    }
  );
}
function EmptyState({ onAdd }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4 },
      className: "text-center py-20 px-6",
      "data-ocid": "empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarHeart, { className: "w-9 h-9 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "No birthdays yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-7 max-w-xs mx-auto text-sm", children: "Add someone special and share a unique celebration page — friends can send wishes and stickers without needing an account!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: onAdd,
            className: "gap-2 bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "empty-add-cta",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add your first birthday"
            ]
          }
        )
      ]
    }
  );
}
function DashboardPage() {
  const { data: birthdays = [], isLoading } = useListMyBirthdays();
  const createBirthday = useCreateBirthday();
  const updateBirthday = useUpdateBirthday();
  const deleteBirthday = useDeleteBirthday();
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [editingBirthday, setEditingBirthday] = reactExports.useState(null);
  const sorted = sortedBirthdays(birthdays);
  const handleCreate = async (name, month, day) => {
    try {
      await createBirthday.mutateAsync({ name, month, day });
      setShowCreate(false);
      ue.success(`🎂 ${name}'s birthday added!`);
    } catch {
      ue.error("Couldn't create birthday. Please try again.");
    }
  };
  const handleUpdate = async (name, month, day) => {
    if (!editingBirthday) return;
    try {
      await updateBirthday.mutateAsync({
        id: editingBirthday.id,
        name,
        month,
        day
      });
      setEditingBirthday(null);
      ue.success("Birthday updated!");
    } catch {
      ue.error("Couldn't update birthday. Please try again.");
    }
  };
  const handleDelete = async (id) => {
    const bday = birthdays.find((b) => b.id === id);
    if (!bday) return;
    if (!window.confirm(`Remove ${bday.name}'s birthday?`)) return;
    try {
      await deleteBirthday.mutateAsync(id);
      ue.success("Birthday removed.");
    } catch {
      ue.error("Couldn't delete birthday. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PartyPopper, { className: "w-7 h-7 text-primary" }),
            "My Birthdays"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm", children: birthdays.length > 0 ? `${birthdays.length} birthday${birthdays.length > 1 ? "s" : ""} — sorted by upcoming date` : "Celebrate the people you love" })
        ] }),
        birthdays.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowCreate(true),
            className: "gap-2 bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0",
            "data-ocid": "add-birthday-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add birthday"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BirthdayCardSkeleton, { delay: i * 0.1 }, i)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onAdd: () => setShowCreate(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "birthday-list", children: sorted.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        BirthdayCard,
        {
          birthday: b,
          index: i,
          onEdit: setEditingBirthday,
          onDelete: handleDelete
        },
        String(b.id)
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showCreate, onOpenChange: setShowCreate, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "rounded-2xl bg-card sm:max-w-md",
        "data-ocid": "create-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl", children: "Add a birthday 🎂" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BirthdayForm,
            {
              onSubmit: handleCreate,
              onCancel: () => setShowCreate(false),
              loading: createBirthday.isPending
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: editingBirthday !== null,
        onOpenChange: (open) => {
          if (!open) setEditingBirthday(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "rounded-2xl bg-card sm:max-w-md",
            "data-ocid": "edit-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-xl flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-5 h-5 text-primary" }),
                "Edit birthday"
              ] }) }),
              editingBirthday && /* @__PURE__ */ jsxRuntimeExports.jsx(
                BirthdayForm,
                {
                  initial: {
                    name: editingBirthday.name,
                    month: Number(editingBirthday.month),
                    day: Number(editingBirthday.day)
                  },
                  onSubmit: handleUpdate,
                  onCancel: () => setEditingBirthday(null),
                  loading: updateBirthday.isPending
                }
              )
            ]
          }
        )
      }
    )
  ] });
}
export {
  DashboardPage as default
};
