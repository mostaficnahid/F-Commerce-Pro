import { useRef, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Loader2, Store, Trash2, Upload } from "lucide-react";
import {
  getGetShopLogoQueryKey,
  useDeleteShopLogo,
  useGetShopLogo,
  useUploadShopLogo,
} from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const MAX_LOGO_BYTES = 512 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set(["image/png", "image/jpeg"]);

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read the selected image."));
      }
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

export default function Settings() {
  const inputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const logoQuery = useGetShopLogo({
    query: { queryKey: getGetShopLogoQueryKey(), retry: false },
  });

  const refreshLogo = async () => {
    await queryClient.invalidateQueries({ queryKey: getGetShopLogoQueryKey() });
  };

  const uploadMutation = useUploadShopLogo({
    mutation: {
      onSuccess: async () => {
        await refreshLogo();
        toast({ title: "Logo updated", description: "Your logo will appear on invoices." });
      },
      onError: (error) => {
        toast({
          title: "Logo upload failed",
          description: error.message,
          variant: "destructive",
        });
      },
    },
  });

  const deleteMutation = useDeleteShopLogo({
    mutation: {
      onSuccess: async () => {
        await refreshLogo();
        toast({ title: "Logo removed", description: "Invoices will use the default icon." });
      },
      onError: (error) => {
        toast({
          title: "Could not remove logo",
          description: error.message,
          variant: "destructive",
        });
      },
    },
  });

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
      toast({
        title: "Unsupported image",
        description: "Choose a PNG or JPEG image.",
        variant: "destructive",
      });
      return;
    }

    if (file.size > MAX_LOGO_BYTES) {
      toast({
        title: "Image is too large",
        description: "Choose an image smaller than 512 KB.",
        variant: "destructive",
      });
      return;
    }

    try {
      const logoDataUrl = await readFileAsDataUrl(file);
      uploadMutation.mutate({ data: { logoDataUrl } });
    } catch (error) {
      toast({
        title: "Could not read image",
        description: error instanceof Error ? error.message : "Try selecting the image again.",
        variant: "destructive",
      });
    }
  };

  const isBusy = uploadMutation.isPending || deleteMutation.isPending;

  return (
    <Layout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Personalize</p>
          <h1 className="mt-1 font-display text-3xl font-black text-foreground">Shop Settings</h1>
          <p className="mt-2 text-muted-foreground">
            Add your shop logo to make printed and downloaded invoices feel like your brand.
          </p>
        </div>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-card-foreground">Invoice logo</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                PNG or JPEG, up to 512 KB. Your logo is private to your account.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-muted/40">
              {logoQuery.isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              ) : logoQuery.data?.logoDataUrl ? (
                <img
                  src={logoQuery.data.logoDataUrl}
                  alt="Current shop logo"
                  className="h-full w-full object-contain p-3"
                />
              ) : (
                <ImagePlus className="h-10 w-10 text-muted-foreground" />
              )}
            </div>

            <div className="space-y-3">
              <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={handleFileChange}
                disabled={isBusy}
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={isBusy}
                >
                  {uploadMutation.isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Upload />
                  )}
                  {logoQuery.data?.logoDataUrl ? "Change logo" : "Upload logo"}
                </Button>
                {logoQuery.data?.logoDataUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => deleteMutation.mutate()}
                    disabled={isBusy}
                  >
                    {deleteMutation.isPending ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <Trash2 />
                    )}
                    Remove
                  </Button>
                )}
              </div>
              {logoQuery.isError && (
                <p role="alert" className="text-sm text-destructive">
                  Could not load your logo. Refresh the page and try again.
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                The logo appears beside your shop name on invoices and PDF downloads.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
