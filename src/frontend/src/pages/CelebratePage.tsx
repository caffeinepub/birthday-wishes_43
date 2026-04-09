import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetBirthdayByToken,
  useGetStickersByToken,
  useGetWishesByToken,
  usePostWish,
} from "@/hooks/useBirthdayApi";
import type { Wish } from "@/types";
import { useParams } from "@tanstack/react-router";
import { Cake, Heart, PartyPopper, Send, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const MONTH_NAMES = [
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

const ORDINAL_SUFFIXES = ["th", "st", "nd", "rd"];
function ordinal(n: number): string {
  const v = n % 100;
  return (
    n +
    (ORDINAL_SUFFIXES[(v - 20) % 10] ??
      ORDINAL_SUFFIXES[v] ??
      ORDINAL_SUFFIXES[0])
  );
}

function formatBirthdayDate(
  month: bigint,
  day: bigint,
): {
  monthName: string;
  dayOrdinal: string;
  monthShort: string;
  dayNum: string;
} {
  const m = Number(month);
  const d = Number(day);
  return {
    monthName: MONTH_NAMES[m - 1] ?? "—",
    monthShort: (MONTH_NAMES[m - 1] ?? "—").slice(0, 3).toUpperCase(),
    dayOrdinal: ordinal(d),
    dayNum: String(d),
  };
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const date = new Date(ms);
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getAvatarInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const AVATAR_COLORS = [
  "bg-primary/20 text-primary",
  "bg-accent/20 text-accent",
  "bg-secondary/30 text-foreground",
  "bg-muted text-muted-foreground",
];

function WishCard({ wish, index }: { wish: Wish; index: number }) {
  const initials = getAvatarInitials(wish.posterName || "A");
  const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="flex gap-3 items-start p-4 rounded-2xl bg-card border border-border/60 shadow-sm"
      data-ocid={`wish-card-${wish.id}`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${colorClass}`}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground">
            {wish.posterName || "Anonymous"}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTimestamp(wish.timestamp)}
          </span>
        </div>
        <p className="mt-1 text-sm text-foreground/90 break-words leading-relaxed">
          {wish.text}
        </p>
      </div>
    </motion.div>
  );
}

function StickerGallery({ token }: { token: string }) {
  const { data: stickers, isLoading } = useGetStickersByToken(token);

  if (isLoading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="w-24 h-24 rounded-2xl shrink-0" />
        ))}
      </div>
    );
  }

  if (!stickers || stickers.length === 0) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground italic py-3">
        <Sparkles className="w-4 h-4" />
        No stickers yet — the birthday organizer can upload them!
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
      {stickers.map((sticker, i) => (
        <motion.div
          key={String(sticker.id)}
          initial={{ opacity: 0, scale: 0.85, rotate: i % 2 === 0 ? -3 : 3 }}
          animate={{ opacity: 1, scale: 1, rotate: i % 2 === 0 ? -2 : 2 }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          className="shrink-0 snap-start"
        >
          <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-card shadow-md bg-muted relative group">
            <img
              src={sticker.image.getDirectURL()}
              alt={`Sticker ${i + 1}`}
              className="w-full h-full object-cover transition-smooth group-hover:scale-110"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function WishFeed({ token }: { token: string }) {
  const { data: wishes, isLoading } = useGetWishesByToken(token);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex gap-3 items-start p-4 rounded-2xl bg-card border border-border/60"
          >
            <Skeleton className="w-9 h-9 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-3 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!wishes || wishes.length === 0) {
    return (
      <div
        className="text-center py-10 rounded-2xl bg-muted/40 border border-border/60"
        data-ocid="wishes-empty"
      >
        <Heart className="w-8 h-8 text-accent mx-auto mb-2 opacity-60" />
        <p className="text-muted-foreground text-sm font-medium">
          Be the first to send a wish! 🎉
        </p>
      </div>
    );
  }

  const sorted = [...wishes].sort(
    (a, b) => Number(a.timestamp) - Number(b.timestamp),
  );

  return (
    <div className="space-y-3" data-ocid="wishes-feed">
      <AnimatePresence>
        {sorted.map((wish, i) => (
          <WishCard key={String(wish.id)} wish={wish} index={i} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function PostWishForm({
  token,
  birthdayName,
}: { token: string; birthdayName: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { mutateAsync: postWish, isPending } = usePostWish();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedMsg = message.trim();
    if (!trimmedMsg) return;

    try {
      await postWish({
        token,
        posterName: name.trim() || "Anonymous",
        text: trimmedMsg,
      });
      setName("");
      setMessage("");
      toast.success("Your wish was sent! 🎂");
    } catch {
      toast.error("Failed to send wish. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3"
      data-ocid="post-wish-form"
    >
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name (optional)"
        maxLength={60}
        disabled={isPending}
        className="rounded-xl bg-background border-input text-sm"
        data-ocid="wish-name-input"
      />
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={`Write your birthday wish for ${birthdayName}...`}
        rows={3}
        maxLength={500}
        disabled={isPending}
        required
        className="rounded-xl bg-background border-input resize-none text-sm"
        data-ocid="wish-message-input"
      />
      <Button
        type="submit"
        disabled={isPending || !message.trim()}
        className="w-full gap-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth"
        data-ocid="post-wish-submit"
      >
        {isPending ? (
          <>
            <span className="animate-spin w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
            Sending…
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            POST WISH
          </>
        )}
      </Button>
    </form>
  );
}

export default function CelebratePage() {
  const { token } = useParams({ from: "/celebrate/$token" });
  const {
    data: birthday,
    isLoading: birthdayLoading,
    isError,
  } = useGetBirthdayByToken(token);

  if (birthdayLoading) {
    return (
      <Layout showNav={false}>
        <div className="max-w-2xl mx-auto px-4 py-12 space-y-6">
          <Skeleton className="h-12 w-3/4 mx-auto rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </Layout>
    );
  }

  if (isError || !birthday) {
    return (
      <Layout showNav={false}>
        <div
          className="max-w-lg mx-auto px-4 py-24 text-center"
          data-ocid="celebrate-error"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Cake className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Invitation not found
          </h1>
          <p className="text-muted-foreground text-sm">
            This birthday link may be invalid or expired. Check with the
            birthday organizer for the correct link.
          </p>
        </div>
      </Layout>
    );
  }

  const { monthName, monthShort, dayOrdinal, dayNum } = formatBirthdayDate(
    birthday.month,
    birthday.day,
  );

  return (
    <Layout showNav={false}>
      {/* Festive background top band */}
      <div className="gradient-warm h-2 w-full" />

      <div className="max-w-2xl mx-auto px-4 pb-16">
        {/* Hero heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-8 pb-4"
          data-ocid="celebrate-hero"
        >
          <div className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            <PartyPopper className="w-4 h-4" />
            Celebrate!
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight">
            Happy Birthday, {birthday.name}!
          </h1>
        </motion.div>

        {/* Date card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-card border border-border/70 rounded-3xl p-5 shadow-md flex items-center gap-5 mb-6"
          data-ocid="celebrate-date-card"
        >
          <div className="flex flex-col items-center justify-center bg-primary/10 rounded-2xl px-4 py-3 shrink-0 border border-primary/20">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              {monthShort}
            </span>
            <span className="font-display text-4xl font-bold text-primary leading-none mt-0.5">
              {dayNum}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-0.5">
              {birthday.name}&apos;s Special Day
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-foreground truncate">
              {monthName} {dayOrdinal}!
            </p>
          </div>
          <Cake className="w-10 h-10 text-accent shrink-0 opacity-80" />
        </motion.div>

        {/* Sticker Gallery */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mb-6"
          data-ocid="sticker-gallery"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-foreground mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Sticker Gallery
          </h2>
          <StickerGallery token={token} />
        </motion.section>

        {/* Wish Feed */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mb-6"
          data-ocid="wish-feed-section"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-foreground mb-3 flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-accent" />
            Wish Feed
          </h2>
          <WishFeed token={token} />
        </motion.section>

        {/* Post Wish */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="bg-card border border-border/70 rounded-3xl p-5 shadow-sm"
          data-ocid="send-wish-section"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-foreground mb-4 flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-primary" />
            Send a Wish
          </h2>
          <PostWishForm token={token} birthdayName={birthday.name} />
        </motion.section>
      </div>
    </Layout>
  );
}
