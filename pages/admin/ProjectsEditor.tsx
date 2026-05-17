import { useEffect, useState, useRef } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { adminApi, uploadImage } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save, Trash2, Plus, ChevronDown, ChevronUp, ImagePlus, X } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageFilename: string;
  imageUrl?: string | null;
}

const newTemplate: Omit<Project, "id"> = {
  title: "", category: "", description: "", imageFilename: "", imageUrl: null,
};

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

export default function ProjectsEditor() {
  const [items, setItems] = useState<Project[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [saving, setSaving] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState({ ...newTemplate });
  const [newImageUrl, setNewImageUrl] = useState<string>("");

  useEffect(() => {
    adminApi.content.projects().then((data) => setItems(data as unknown as Project[])).catch(() => {});
  }, []);

  const update = (id: number, key: keyof Project, value: string) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, [key]: value } : p)));

  const handleSave = async (item: Project) => {
    setSaving(item.id);
    try {
      await adminApi.admin.updateProject(item.id, item as unknown as Record<string, unknown>);
      toast.success(`„${item.title}" gespeichert`);
    } catch {
      toast.error("Fehler beim Speichern");
    } finally {
      setSaving(null);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`„${title}" wirklich löschen?`)) return;
    try {
      await adminApi.admin.deleteProject(id);
      setItems((prev) => prev.filter((p) => p.id !== id));
      toast.success("Referenz gelöscht");
    } catch {
      toast.error("Fehler beim Löschen");
    }
  };

  const handleCreate = async () => {
    if (!newItem.title || !newItem.category) { toast.error("Titel und Kategorie sind Pflichtfelder"); return; }
    const payload = { ...newItem, imageUrl: newImageUrl || null };
    try {
      const created = await adminApi.admin.createProject(payload as unknown as Record<string, unknown>);
      setItems((prev) => [...prev, created as unknown as Project]);
      setNewItem({ ...newTemplate });
      setNewImageUrl("");
      setAdding(false);
      toast.success("Referenz hinzugefügt");
    } catch {
      toast.error("Fehler beim Erstellen");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Referenzen</h1>
            <p className="text-muted-foreground text-sm mt-1">{items.length} Projekte</p>
          </div>
          <Button onClick={() => setAdding(!adding)} variant="outline" data-testid="button-add-project">
            <Plus className="h-4 w-4 mr-2" />
            Neues Projekt
          </Button>
        </div>

        {adding && (
          <div className="bg-white rounded-xl border-2 border-[hsl(22,65%,52%)] p-6 mb-4 space-y-4">
            <h3 className="font-semibold text-foreground">Neues Referenzprojekt</h3>
            <ImageUploader current={newImageUrl || null} onUploaded={setNewImageUrl} />
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Titel</Label><Input value={newItem.title} onChange={(e) => setNewItem((n) => ({ ...n, title: e.target.value }))} /></div>
              <div className="space-y-1.5"><Label>Kategorie</Label><Input value={newItem.category} onChange={(e) => setNewItem((n) => ({ ...n, category: e.target.value }))} /></div>
            </div>
            <div className="space-y-1.5"><Label>Beschreibung</Label><Textarea value={newItem.description} onChange={(e) => setNewItem((n) => ({ ...n, description: e.target.value }))} rows={3} className="resize-none" /></div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setAdding(false)}>Abbrechen</Button>
              <Button onClick={handleCreate} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white">Hinzufügen</Button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="flex items-center px-6 py-4">
                <button
                  className="flex-1 flex items-center gap-3 text-left"
                  onClick={() => setOpen(open === item.id ? null : item.id)}
                >
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt="" className="w-10 h-8 rounded object-cover flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-muted-foreground text-sm ml-2">{item.category}</span>
                  </div>
                  {open === item.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </button>
                <button onClick={() => handleDelete(item.id, item.title)} className="ml-3 text-muted-foreground hover:text-red-500 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {open === item.id && (
                <div className="px-6 pb-6 space-y-4 border-t border-border pt-5">
                  <ImageUploader
                    current={item.imageUrl}
                    onUploaded={(url) => update(item.id, "imageUrl", url)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5"><Label>Titel</Label><Input value={item.title} onChange={(e) => update(item.id, "title", e.target.value)} /></div>
                    <div className="space-y-1.5"><Label>Kategorie</Label><Input value={item.category} onChange={(e) => update(item.id, "category", e.target.value)} /></div>
                  </div>
                  <div className="space-y-1.5"><Label>Beschreibung</Label><Textarea value={item.description} onChange={(e) => update(item.id, "description", e.target.value)} rows={4} className="resize-none" /></div>
                  <div className="flex justify-end">
                    <Button onClick={() => handleSave(item)} disabled={saving === item.id} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white">
                      <Save className="h-4 w-4 mr-2" />
                      {saving === item.id ? "Wird gespeichert…" : "Speichern"}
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
