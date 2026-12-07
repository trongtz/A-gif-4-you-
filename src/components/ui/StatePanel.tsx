import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";

type Props = { kind: "loading" | "empty" | "error"; title: string; description: string; action?: React.ReactNode };

export function StatePanel({ kind, title, description, action }: Props) {
  const Icon = kind === "loading" ? LoaderCircle : kind === "error" ? AlertCircle : Inbox;
  return <div className={`state-panel state-${kind}`} role={kind === "error" ? "alert" : "status"}><span className="state-icon"><Icon size={21} /></span><h2>{title}</h2><p>{description}</p>{action}</div>;
}
