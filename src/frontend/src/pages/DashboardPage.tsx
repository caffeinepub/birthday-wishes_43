import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreateBirthday,
  useDeleteBirthday,
  useListMyBirthdays,
  useUpdateBirthday,
} from "@/hooks/useBirthdayApi";
import type { Birthday } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  CalendarHeart,
  Check,
  Copy,
  Edit2,
  Image,
  Link2,
  PartyPopper,
  Plus,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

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
  "December",
];

function daysInMonth(month: number): number {
  return new Date(2024, month, 0).getDate();
}

function formatBirthday(month: bigint, day: bigint): string {
  const m = Number(month);
  const d = Number(day);
  const monthName = MONTHS[m - 1] ?? "";
  return `${monthName} ${d}`;
}

function daysUntil(month: bigint, day: bigint): number {
  const now = new Date();
  const m = Number(month);
  const d = Number(day);
  const next = new Date(now.getFullYear(), m - 1, d);
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  return Math.round((next.getTime() - now.getTime()) / 86400000);
}

function sortedBirthdays(list: Birthday[]): Birthday[] {
  return [...list].sort(
    (a, b) => daysUntil(a.month, a.day) - daysUntil(b.month, b.day),
  );
}

function getInviteUrl(token: string): string {
  return `${window.location.origin}/celebrate/${token}`;
}

// ─── Birthday Form ────────────────────────────────────────────────────────────

interface BirthdayFormProps {
  initial?: { name: string; month: number; day: number };
  onSubmit: (name: string, month: bigint, day: bigint) => void;
  onCancel: () => void;
  loading: boolean;
}

function BirthdayForm({
  initial,
  onSubmit,
  onCancel,
  loading,
}: BirthdayFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [month, setMonth] = useState(initial?.month ?? 1);
  const [day, setDay] = useState(initial?.day ?? 1);
  const maxDay = daysInMonth(month);

  const handleMonthChange = (val: number) => {
    setMonth(val);
    setDay((prev) => Math.min(prev, daysInMonth(val)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim(), BigInt(month), BigInt(day));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="bday-name">Person's name</Label>
        <Input
          id="bday-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Emma, Dad, Alex…"
          data-ocid="form-name"
          autoFocus
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="bday-month">Month</Label>
          <select
            id="bday-month"
            value={month}
            onChange={(e) => handleMonthChange(Number(e.target.value))}
            data-ocid="form-month"
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bday-day">Day</Label>
          <select
            id="bday-day"
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            data-ocid="form-day"
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <Button
          type="submit"
          disabled={loading || !name.trim()}
          className="flex-1 bg-primary text-primary-foreground"
          data-ocid="form-submit"
        >
          {loading ? "Saving…" : initial ? "Save changes" : "Create birthday"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="form-cancel"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Birthday Card ────────────────────────────────────────────────────────────

interface BirthdayCardProps {
  birthday: Birthday;
  index: number;
  onEdit: (b: Birthday) => void;
  onDelete: (id: bigint) => void;
}

function BirthdayCard({
  birthday,
  index,
  onEdit,
  onDelete,
}: BirthdayCardProps) {
  const [copied, setCopied] = useState(false);
  const days = daysUntil(birthday.month, birthday.day);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(getInviteUrl(birthday.inviteToken));
    setCopied(true);
    toast.success("Invite link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const urgencyLabel =
    days === 0
      ? "Today! 🎂"
      : days === 1
        ? "Tomorrow! 🥳"
        : days <= 7
          ? `In ${days} days`
          : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
    >
      <Card className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-smooth group">
        <div className="flex items-start justify-between gap-3">
          {/* Date badge + name */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 w-14 h-16 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary leading-none">
                {MONTHS[Number(birthday.month) - 1]?.slice(0, 3)}
              </span>
              <span className="text-2xl font-display font-bold text-primary leading-tight">
                {Number(birthday.day)}
              </span>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-foreground truncate leading-snug">
                {birthday.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatBirthday(birthday.month, birthday.day)}
              </p>
              {urgencyLabel && (
                <Badge
                  className="mt-1 text-xs bg-accent/15 text-accent border-accent/30"
                  variant="outline"
                  data-ocid="birthday-urgency"
                >
                  {urgencyLabel}
                </Badge>
              )}
            </div>
          </div>

          {/* Edit / delete */}
          <div className="flex items-center gap-1 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-smooth">
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-primary"
              onClick={() => onEdit(birthday)}
              aria-label="Edit birthday"
              data-ocid="birthday-edit"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(birthday.id)}
              aria-label="Delete birthday"
              data-ocid="birthday-delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* CTA row */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs flex-1 min-w-[110px]"
            onClick={handleCopyLink}
            data-ocid="birthday-copy-link"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-primary" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copied ? "Copied!" : "Copy invite link"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs flex-1 min-w-[110px]"
            asChild
            data-ocid="birthday-view-link"
          >
            <a
              href={getInviteUrl(birthday.inviteToken)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Link2 className="w-3.5 h-3.5" />
              View page
            </a>
          </Button>

          <Button
            size="sm"
            className="gap-1.5 text-xs flex-1 min-w-[110px] bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
            data-ocid="birthday-stickers"
          >
            <Link
              to="/stickers/$birthdayId"
              params={{ birthdayId: String(birthday.id) }}
            >
              <Image className="w-3.5 h-3.5" />
              Manage stickers
            </Link>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Skeleton card ────────────────────────────────────────────────────────────

function BirthdayCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton className="w-14 h-16 rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-2 pt-1">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex gap-1">
            <Skeleton className="w-8 h-8 rounded-md" />
            <Skeleton className="w-8 h-8 rounded-md" />
          </div>
        </div>
        <div className="flex gap-2 pt-2 border-t border-border">
          <Skeleton className="h-8 flex-1 rounded-md" />
          <Skeleton className="h-8 flex-1 rounded-md" />
          <Skeleton className="h-8 flex-1 rounded-md" />
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="text-center py-20 px-6"
      data-ocid="empty-state"
    >
      <div className="inline-flex w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-5">
        <CalendarHeart className="w-9 h-9 text-primary" />
      </div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-2">
        No birthdays yet
      </h2>
      <p className="text-muted-foreground mb-7 max-w-xs mx-auto text-sm">
        Add someone special and share a unique celebration page — friends can
        send wishes and stickers without needing an account!
      </p>
      <Button
        onClick={onAdd}
        className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        data-ocid="empty-add-cta"
      >
        <Plus className="w-4 h-4" />
        Add your first birthday
      </Button>
    </motion.div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { data: birthdays = [], isLoading } = useListMyBirthdays();
  const createBirthday = useCreateBirthday();
  const updateBirthday = useUpdateBirthday();
  const deleteBirthday = useDeleteBirthday();

  const [showCreate, setShowCreate] = useState(false);
  const [editingBirthday, setEditingBirthday] = useState<Birthday | null>(null);

  const sorted = sortedBirthdays(birthdays);

  const handleCreate = async (name: string, month: bigint, day: bigint) => {
    try {
      await createBirthday.mutateAsync({ name, month, day });
      setShowCreate(false);
      toast.success(`🎂 ${name}'s birthday added!`);
    } catch {
      toast.error("Couldn't create birthday. Please try again.");
    }
  };

  const handleUpdate = async (name: string, month: bigint, day: bigint) => {
    if (!editingBirthday) return;
    try {
      await updateBirthday.mutateAsync({
        id: editingBirthday.id,
        name,
        month,
        day,
      });
      setEditingBirthday(null);
      toast.success("Birthday updated!");
    } catch {
      toast.error("Couldn't update birthday. Please try again.");
    }
  };

  const handleDelete = async (id: bigint) => {
    const bday = birthdays.find((b) => b.id === id);
    if (!bday) return;
    if (!window.confirm(`Remove ${bday.name}'s birthday?`)) return;
    try {
      await deleteBirthday.mutateAsync(id);
      toast.success("Birthday removed.");
    } catch {
      toast.error("Couldn't delete birthday. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-2">
              <PartyPopper className="w-7 h-7 text-primary" />
              My Birthdays
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {birthdays.length > 0
                ? `${birthdays.length} birthday${birthdays.length > 1 ? "s" : ""} — sorted by upcoming date`
                : "Celebrate the people you love"}
            </p>
          </div>

          {birthdays.length > 0 && (
            <Button
              onClick={() => setShowCreate(true)}
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0"
              data-ocid="add-birthday-btn"
            >
              <Plus className="w-4 h-4" />
              Add birthday
            </Button>
          )}
        </div>

        {/* List / skeleton / empty */}
        {isLoading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <BirthdayCardSkeleton key={i} delay={i * 0.1} />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <EmptyState onAdd={() => setShowCreate(true)} />
        ) : (
          <div className="space-y-4" data-ocid="birthday-list">
            {sorted.map((b, i) => (
              <BirthdayCard
                key={String(b.id)}
                birthday={b}
                index={i}
                onEdit={setEditingBirthday}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent
          className="rounded-2xl bg-card sm:max-w-md"
          data-ocid="create-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Add a birthday 🎂
            </DialogTitle>
          </DialogHeader>
          <BirthdayForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            loading={createBirthday.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Edit dialog */}
      <Dialog
        open={editingBirthday !== null}
        onOpenChange={(open) => {
          if (!open) setEditingBirthday(null);
        }}
      >
        <DialogContent
          className="rounded-2xl bg-card sm:max-w-md"
          data-ocid="edit-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl flex items-center gap-2">
              <Edit2 className="w-5 h-5 text-primary" />
              Edit birthday
            </DialogTitle>
          </DialogHeader>
          {editingBirthday && (
            <BirthdayForm
              initial={{
                name: editingBirthday.name,
                month: Number(editingBirthday.month),
                day: Number(editingBirthday.day),
              }}
              onSubmit={handleUpdate}
              onCancel={() => setEditingBirthday(null)}
              loading={updateBirthday.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
