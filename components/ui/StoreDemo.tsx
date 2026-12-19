"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import Ltr from "@/components/ui/Ltr";

type Tab = "orders" | "debts" | "tasks";
type View = "app" | "code";
type Status = "pending" | "active" | "done";

type Order = { id: string; name: string; amount: string; status: Status };
type Debt = { name: string; amount: string; due: string };
type Task = { text: string; done: boolean };

const tabs: Tab[] = ["orders", "debts", "tasks"];
const nextStatus: Record<Status, Status> = { pending: "active", active: "done", done: "pending" };

const code: Record<Tab, string> = {
  orders: `type Order = {
  id: string;
  customer: string;
  amount: number;
  status: "pending" | "active" | "done";
};

const open = orders.filter(
  (order) => order.status !== "done"
);`,
  debts: `const due = debts.filter(
  (debt) => !debt.paid && isDue(debt)
);

for (const debt of due) {
  await whatsapp.send(
    debt.phone,
    reminder(debt)
  );
}`,
  tasks: `function toggle(id: string) {
  const task = tasks.find(
    (item) => item.id === id
  );
  task.done = !task.done;
  save(tasks);
}`,
};

const tokenPattern =
  /("[^"]*")|\b(type|const|function|return|for|of|await)\b|\b(string|number|boolean)\b/g;

function highlight(source: string) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  for (const match of source.matchAll(tokenPattern)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(source.slice(last, index));
    const className = match[1] ? "text-[#ff6b78]" : match[2] ? "font-bold text-white" : "text-white/70 italic";
    nodes.push(
      <span key={index} className={className}>
        {match[0]}
      </span>
    );
    last = index + match[0].length;
  }
  nodes.push(source.slice(last));
  return nodes;
}

export default function StoreDemo() {
  const t = useTranslations("demo");

  const [view, setView] = useState<View>("app");
  const [tab, setTab] = useState<Tab>("orders");
  const [orders, setOrders] = useState<Order[]>(() => t.raw("orders") as Order[]);
  const debts = t.raw("debts") as Debt[];
  const [paid, setPaid] = useState<boolean[]>(() => debts.map(() => false));
  const [tasks, setTasks] = useState<Task[]>(() => t.raw("tasks") as Task[]);

  const counts: Record<Tab, number> = {
    orders: orders.filter((order) => order.status !== "done").length,
    debts: paid.filter((isPaid) => !isPaid).length,
    tasks: tasks.filter((task) => !task.done).length,
  };

  const segment = (active: boolean) =>
    `min-h-11 px-4 text-sm font-bold transition-colors duration-200 ${
      active ? "bg-fg text-ink" : "text-soft hover:text-fg"
    }`;

  return (
    <figure className="m-0">
      <figcaption className="mb-3 text-[0.95rem] text-soft">{t("label")}</figcaption>

      <div className="border border-rule bg-raised">
        {/* Title bar */}
        <div className="flex items-center justify-between gap-4 border-b border-rule ps-4 sm:ps-5">
          <p className="m-0 flex items-baseline gap-3">
            <span dir="ltr" className="font-bold [font-stretch:112%]">
              {t("title")}
            </span>
            <span className="text-sm text-faint">{t("today")}</span>
          </p>
          <div role="group" aria-label={t("viewSwitch")} className="flex border-s border-rule">
            <button
              type="button"
              aria-pressed={view === "app"}
              onClick={() => setView("app")}
              className={segment(view === "app")}
            >
              {t("viewApp")}
            </button>
            <button
              type="button"
              aria-pressed={view === "code"}
              onClick={() => setView("code")}
              className={segment(view === "code")}
            >
              {t("viewCode")}
            </button>
          </div>
        </div>

        {/* Section tabs double as the day's summary */}
        <div role="tablist" aria-label={t("tabsLabel")} className="grid grid-cols-3 border-b border-rule">
          {tabs.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`demo-tab-${key}`}
              aria-selected={tab === key}
              aria-controls="demo-panel"
              onClick={() => setTab(key)}
              className={`border-e border-rule px-3 py-3 text-start transition-colors duration-200 last:border-e-0 sm:px-5 ${
                tab === key ? "bg-ground" : "hover:bg-ground/60"
              }`}
            >
              <span className={`num block text-3xl font-extrabold leading-none ${tab === key ? "text-red" : "text-fg"}`}>
                {counts[key]}
              </span>
              <span className="mt-2 block text-sm font-bold">{t(`tabs.${key}`)}</span>
              <span className="hidden text-xs text-faint sm:block">{t(`summary.${key}`)}</span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="demo-panel"
          aria-labelledby={`demo-tab-${tab}`}
          className="min-h-[17.5rem]"
        >
          {view === "code" ? (
            <div className="p-4 sm:p-5">
              <pre
                dir="ltr"
                className="m-0 overflow-x-auto text-start font-mono text-[0.82rem] leading-relaxed text-white/85 sm:text-sm"
              >
                <code>{highlight(code[tab])}</code>
              </pre>
              <p className="mt-4 text-sm text-faint">{t("codeNote")}</p>
            </div>
          ) : (
            <ul className="m-0 list-none p-0">
              {tab === "orders" &&
                orders.map((order, index) => (
                  <li
                    key={order.id}
                    className="flex min-h-[4.25rem] items-center gap-3 border-b border-rule px-4 py-3 last:border-b-0 sm:gap-4 sm:px-5"
                  >
                    <span className="num hidden text-sm text-faint sm:block">{order.id}</span>
                    <span className={`min-w-0 flex-1 ${order.status === "done" ? "text-faint line-through" : ""}`}>
                      {order.name}
                    </span>
                    <Ltr className="font-bold">{order.amount}</Ltr>
                    <button
                      type="button"
                      onClick={() =>
                        setOrders((list) =>
                          list.map((item, i) =>
                            i === index ? { ...item, status: nextStatus[item.status] } : item
                          )
                        )
                      }
                      aria-label={`${order.name}: ${t(`status.${order.status}`)}. ${t("advance")}`}
                      className={`min-h-10 w-[7.25rem] shrink-0 border px-2 text-sm font-bold transition-colors duration-200 ${
                        order.status === "pending"
                          ? "border-fg text-fg hover:bg-fg hover:text-ink"
                          : order.status === "active"
                            ? "border-red bg-red text-white hover:bg-[#c41224]"
                            : "border-rule text-faint hover:text-fg"
                      }`}
                    >
                      {t(`status.${order.status}`)}
                    </button>
                  </li>
                ))}

              {tab === "debts" &&
                debts.map((debt, index) => (
                  <li
                    key={debt.name}
                    className="flex min-h-[4.25rem] items-center gap-3 border-b border-rule px-4 py-3 last:border-b-0 sm:gap-4 sm:px-5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className={`block ${paid[index] ? "text-faint line-through" : ""}`}>{debt.name}</span>
                      <span className="block text-sm text-faint">
                        {paid[index] ? t("collected") : debt.due}
                      </span>
                    </span>
                    <Ltr className="font-bold">{debt.amount}</Ltr>
                    <button
                      type="button"
                      onClick={() => setPaid((list) => list.map((value, i) => (i === index ? !value : value)))}
                      className={`min-h-10 w-[7.25rem] shrink-0 border px-2 text-sm font-bold transition-colors duration-200 ${
                        paid[index]
                          ? "border-rule text-faint hover:text-fg"
                          : "border-fg text-fg hover:bg-fg hover:text-ink"
                      }`}
                    >
                      {paid[index] ? t("undo") : t("collect")}
                    </button>
                  </li>
                ))}

              {tab === "tasks" &&
                tasks.map((task, index) => (
                  <li key={task.text} className="border-b border-rule last:border-b-0">
                    <label className="flex min-h-[4.25rem] cursor-pointer items-center gap-4 px-4 py-3 sm:px-5">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          setTasks((list) =>
                            list.map((item, i) => (i === index ? { ...item, done: !item.done } : item))
                          )
                        }
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center border transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red ${
                          task.done ? "border-red bg-red text-white" : "border-fg"
                        }`}
                      >
                        {task.done && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className={task.done ? "text-faint line-through" : ""}>{task.text}</span>
                    </label>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-faint">{t("foot")}</p>
    </figure>
  );
}
