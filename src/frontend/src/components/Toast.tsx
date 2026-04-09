import { Toaster } from "@/components/ui/sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4500,
        classNames: {
          toast: "font-body",
          title: "font-semibold",
          description: "text-muted-foreground text-sm",
          actionButton: "bg-primary text-primary-foreground",
          cancelButton: "bg-muted text-muted-foreground",
          success: "border-l-4 border-l-[oklch(var(--primary))]",
          error: "border-l-4 border-l-[oklch(var(--destructive))]",
        },
      }}
    />
  );
}
