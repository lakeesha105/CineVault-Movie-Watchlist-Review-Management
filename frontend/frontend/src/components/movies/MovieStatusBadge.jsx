import { Check, Clock, Play } from "lucide-react";
import { STATUS } from "../../utils/format";

const ICONS = { PLANNED: Clock, WATCHING: Play, WATCHED: Check };

export default function MovieStatusBadge({ status, withIcon = false, size = "sm", className = "" }) {
  const s = STATUS[status];
  if (!s) return null;
  const Icon = ICONS[status];
  const sizing = size === "md" ? "gap-1.5 px-3 py-1 font-label text-label-md" : "gap-1 px-2 py-0.5 font-label text-label-sm";
  return (
    <span className={`inline-flex items-center rounded-full ${sizing} ${s.badge} ${className}`}>
      {withIcon && <Icon className={size === "md" ? "h-3.5 w-3.5" : "h-3 w-3"} aria-hidden="true" />}
      {s.label}
    </span>
  );
}
