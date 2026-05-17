import { useEffect, useState, useRef } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { adminApi, uploadImage } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save, ChevronDown, ChevronUp, ImagePlus, X } from "lucide-react";

interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  detail1: string;
  detail2: string;
  detail3: string;
  detail4: string;
  imageUrl?: string | null;
}

function ImageUploader({ current, onUploaded }: { current?: string | null; onUploaded: (url: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(current ?? null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onUploaded(url);
      toast.success("Bild hochgeladen");
    } catch {
      toast.error("Upload fehlgeschlagen");
      setPreview(current ?? null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label>Bild</Label>
      <div className="flex items-start gap-3">
        {preview ? (
          <div className="relative w-28 h-20 rounded-lg overflow-hidden border border-border flex-shrink-0">
            <img src={preview} alt="Vorschau" className="w-full h-full object-cover" />
            <button
              onClick={() => { setPreview(null); onUploaded(""); }}
              className="absolute top-1 right-1 bg-black/60 rounded-full p-0.5 text-white hover:bg-black/80"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div className="w-28 h-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted/30 flex-shrink-0">
            <ImagePlus className="h-6 w-6 text-muted-foreground/50" />
          </div>
        )}
        <div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => ref.current?.click()}
            disabled={uploading}
            type="button"
          >
            {uploading ? "Wird hochgeladen…" : preview ? "Bild ändern" : "Bild hochladen"}
          </Button>
          <p className="text-xs text-muted-foreground mt-1.5">JPG, PNG, WebP · max. 8 MB</p>
          <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </div>
      </div>
    </div>
  );
}

export default function ServicesEditor() {
  const [services, setServices] = useState<Service[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [saving, setSaving] = useState<number | null>(null);

  useEffect(() => {
    adminApi.content.services().then((data) => setServices(data as unknown as Service[])).catch(() => {});
  }, []);

  const update = (id: number, key: keyof Service, value: string) =>
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: value } : s)));

  const handleSave = async (service: Service) => {
    setSaving(service.id);
    try {
      await adminApi.admin.updateService(service.id, service as unknown as Record<string, unknown>);
      toast.success(`„${service.title}" gespeichert`);
    } catch {
      toast.error("Fehler beim Speichern");
    } finally {
      setSaving(null);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Leistungen</h1>
          <p className="text-muted-foreground text-sm mt-1">Klappen Sie eine Leistung auf, um sie zu bearbeiten.</p>
        </div>

        <div className="space-y-3">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-xl border border-border overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-muted/30 transition-colors"
                onClick={() => setOpen(open === service.id ? null : service.id)}
                data-testid={`toggle-service-${service.id}`}
              >
                <div className="flex items-center gap-3">
                  {service.imageUrl && (
                    <img src={service.imageUrl} alt="" className="w-8 h-8 rounded object-cover" />
                  )}
                  <span className="font-semibold text-foreground">{service.title}</span>
                </div>
                {open === service.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
              </button>

              {open === service.id && (
                <div className="px-6 pb-6 space-y-4 border-t border-border pt-5">
                  <ImageUploader
                    current={service.imageUrl}
                    onUploaded={(url) => update(service.id, "imageUrl", url)}
                  />
                  <div className="space-y-1.5">
                    <Label>Titel</Label>
                    <Input value={service.title} onChange={(e) => update(service.id, "title", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Beschreibung</Label>
                    <Textarea value={service.description} onChange={(e) => update(service.id, "description", e.target.value)} rows={4} className="resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(["detail1", "detail2", "detail3", "detail4"] as const).map((key, i) => (
                      <div key={key} className="space-y-1.5">
                        <Label>Punkt {i + 1}</Label>
                        <Input value={service[key]} onChange={(e) => update(service.id, key, e.target.value)} />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end pt-2">
                    <Button
                      onClick={() => handleSave(service)}
                      disabled={saving === service.id}
                      className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving === service.id ? "Wird gespeichert…" : "Speichern"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
