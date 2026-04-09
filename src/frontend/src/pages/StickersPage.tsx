import { Layout } from "@/components/Layout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDeleteSticker,
  useGetStickersByToken,
  useListMyBirthdays,
  useUploadSticker,
} from "@/hooks/useBirthdayApi";
import type { Sticker } from "@/types";
import { useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function StickerCard({
  sticker,
  onDelete,
}: {
  sticker: Sticker;
  token?: string;
  onDelete: (id: bigint) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-smooth aspect-square">
      {imgError ? (
        <div className="w-full h-full flex items-center justify-center bg-muted">
          <ImagePlus className="w-8 h-8 text-muted-foreground" />
        </div>
      ) : (
        <img
          src={sticker.image.getDirectURL()}
          alt="Birthday sticker"
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
          data-ocid="sticker-image"
        />
      )}

      {/* Delete overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-smooth flex items-center justify-center">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              aria-label="Delete sticker"
              className="opacity-0 group-hover:opacity-100 transition-smooth bg-destructive text-destructive-foreground rounded-full p-2 hover:scale-110"
              data-ocid="sticker-delete-trigger"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this sticker?</AlertDialogTitle>
              <AlertDialogDescription>
                This sticker will be permanently removed from the birthday page.
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-ocid="sticker-delete-cancel">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(sticker.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-ocid="sticker-delete-confirm"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

function UploadZone({
  onFiles,
  uploading,
}: {
  onFiles: (files: File[]) => void;
  uploading: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const files = Array.from(e.dataTransfer.files).filter((f) =>
        f.type.startsWith("image/"),
      );
      if (files.length) onFiles(files);
    },
    [onFiles],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length) onFiles(files);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <button
      type="button"
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={
        handleDrop as unknown as React.DragEventHandler<HTMLButtonElement>
      }
      onClick={() => !uploading && inputRef.current?.click()}
      aria-label="Upload sticker images"
      data-ocid="sticker-upload-zone"
      className={`
        relative w-full cursor-pointer rounded-2xl border-2 border-dashed p-10 flex flex-col items-center justify-center gap-4 transition-smooth text-left
        ${
          dragOver
            ? "border-primary bg-primary/10 scale-[1.01]"
            : "border-border bg-muted/30 hover:border-primary/60 hover:bg-primary/5"
        }
        ${uploading ? "pointer-events-none opacity-60" : ""}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        multiple
        className="sr-only"
        onChange={handleChange}
        data-ocid="sticker-file-input"
      />

      {uploading ? (
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      ) : (
        <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center">
          <Upload className="w-8 h-8 text-primary" />
        </div>
      )}

      <div className="text-center">
        <p className="font-display font-semibold text-foreground text-lg">
          {uploading ? "Uploading…" : "Drop stickers here"}
        </p>
        <p className="text-muted-foreground text-sm mt-1">
          {uploading
            ? "Please wait while your sticker is being saved"
            : "or click to browse — PNG, JPG, WEBP supported"}
        </p>
      </div>
    </button>
  );
}

function UploadProgressBar({ progress }: { progress: number }) {
  if (progress <= 0) return null;
  return (
    <div className="w-full mt-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-muted-foreground font-medium">
          Uploading sticker
        </span>
        <span className="text-xs text-primary font-semibold">
          {Math.round(progress)}%
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
          data-ocid="sticker-upload-progress"
        />
      </div>
    </div>
  );
}

function StickerGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => (
        <Skeleton key={k} className="aspect-square rounded-2xl" />
      ))}
    </div>
  );
}

export default function StickersPage() {
  const { birthdayId } = useParams({ from: "/stickers/$birthdayId" });
  const birthdayIdBigInt = BigInt(birthdayId);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Get birthday info from the list to find the token
  const { data: birthdays, isLoading: birthdaysLoading } = useListMyBirthdays();
  const birthday = birthdays?.find((b) => b.id === birthdayIdBigInt) ?? null;
  const token = birthday?.inviteToken ?? "";

  const { data: stickers, isLoading: stickersLoading } =
    useGetStickersByToken(token);
  const uploadMutation = useUploadSticker();
  const deleteMutation = useDeleteSticker();

  const handleFiles = async (files: File[]) => {
    if (!birthday) return;
    for (const file of files) {
      setIsUploading(true);
      setUploadProgress(0);
      try {
        await uploadMutation.mutateAsync({
          birthdayId: birthdayIdBigInt,
          file,
          token,
          onProgress: (pct) => setUploadProgress(pct),
        });
        toast.success("Sticker uploaded!");
      } catch {
        toast.error("Upload failed. Please try again.");
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
    }
  };

  const handleDelete = async (stickerId: bigint) => {
    try {
      await deleteMutation.mutateAsync({
        birthdayId: birthdayIdBigInt,
        stickerId,
        token,
      });
      toast.success("Sticker deleted.");
    } catch {
      toast.error("Could not delete sticker. Please try again.");
    }
  };

  const isLoading = birthdaysLoading || (!!token && stickersLoading);
  const stickerList: Sticker[] = stickers ?? [];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 group"
          data-ocid="stickers-back-link"
        >
          <ArrowLeft className="w-4 h-4 transition-smooth group-hover:-translate-x-1" />
          Back to My Birthdays
        </Link>

        {/* Header */}
        <div className="bg-card border border-border rounded-3xl px-8 py-6 shadow-sm">
          {birthdaysLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-7 w-56" />
              <Skeleton className="h-4 w-36" />
            </div>
          ) : birthday ? (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground leading-tight">
                  {birthday.name}'s Stickers
                </h1>
                <p className="text-muted-foreground mt-1">
                  Birthday:{" "}
                  <span className="text-foreground font-medium">
                    {MONTH_NAMES[Number(birthday.month) - 1]}{" "}
                    {String(birthday.day)}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-xl px-4 py-2">
                <ImagePlus className="w-4 h-4 text-primary" />
                <span>
                  <strong className="text-foreground">
                    {stickerList.length}
                  </strong>{" "}
                  {stickerList.length === 1 ? "sticker" : "stickers"}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">Birthday not found.</p>
          )}
        </div>

        {/* Upload zone */}
        <section className="space-y-3" aria-label="Upload stickers">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Add Stickers
          </h2>
          <UploadZone onFiles={handleFiles} uploading={isUploading} />
          <UploadProgressBar progress={uploadProgress} />
        </section>

        {/* Gallery */}
        <section aria-label="Sticker gallery" className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Sticker Gallery
          </h2>

          {isLoading ? (
            <StickerGridSkeleton />
          ) : stickerList.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 gap-4 bg-muted/20 rounded-3xl border border-dashed border-border"
              data-ocid="sticker-empty-state"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <ImagePlus className="w-10 h-10 text-primary/60" />
              </div>
              <div className="text-center space-y-1">
                <p className="font-display text-lg font-semibold text-foreground">
                  No stickers yet
                </p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Upload PNG or JPG images above to decorate the birthday page
                  with custom stickers.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  document
                    .querySelector<HTMLInputElement>(
                      "[data-ocid='sticker-file-input']",
                    )
                    ?.click()
                }
                className="gap-2"
                data-ocid="sticker-empty-upload-btn"
              >
                <Upload className="w-4 h-4" />
                Upload your first sticker
              </Button>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
              data-ocid="sticker-gallery-grid"
            >
              {stickerList.map((sticker) => (
                <StickerCard
                  key={String(sticker.id)}
                  sticker={sticker}
                  token={token}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
