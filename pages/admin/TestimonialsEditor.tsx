import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { adminApi } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save, Trash2, Plus, ChevronDown, ChevronUp } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  date: string;
  service: string;
  body: string;
}

const newTemplate: Omit<Testimonial, "id"> = {
  name: "", location: "", rating: 5, date: "", service: "", body: "",
};

export default function TestimonialsEditor() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [saving, setSaving] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState({ ...newTemplate });

  useEffect(() => {
    adminApi.content.testimonials().then((data) => setItems(data as unknown as Testimonial[])).catch(() => {});
  }, []);

  const update = (id: number, key: keyof Testimonial, value: string | number) =>
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, [key]: value } : t)));

  const handleSave = async (item: Testimonial) => {
    setSaving(item.id);
    try {
      await adminApi.admin.updateTestimonial(item.id, item as unknown as Record<string, unknown>);
      toast.success("Kundenstimme gespeichert");
    } catch {
      toast.error("Fehler beim Speichern");
    } finally {
      setSaving(null);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`„${name}" wirklich löschen?`)) return;
    try {
      await adminApi.admin.deleteTestimonial(id);
      setItems((prev) => prev.filter((t) => t.id !== id));
      toast.success("Kundenstimme gelöscht");
    } catch {
      toast.error("Fehler beim Löschen");
    }
  };

  const handleCreate = async () => {
    if (!newItem.name || !newItem.body) { toast.error("Name und Text sind Pflichtfelder"); return; }
    try {
      const created = await adminApi.admin.createTestimonial(newItem as unknown as Record<string, unknown>);
      setItems((prev) => [...prev, created as unknown as Testimonial]);
      setNewItem({ ...newTemplate });
      setAdding(false);
      toast.success("Kundenstimme hinzugefügt");
    } catch {
      toast.error("Fehler beim Erstellen");
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Kundenstimmen</h1>
            <p className="text-muted-foreground text-sm mt-1">{items.length} Bewertungen</p>
          </div>
          <Button onClick={() => setAdding(!adding)} variant="outline" data-testid="button-add-testimonial">
            <Plus className="h-4 w-4 mr-2" />
            Neue Kundenstimme
          </Button>
        </div>

        {adding && (
          <div className="bg-white rounded-xl border-2 border-[hsl(22,65%,52%)] p-6 mb-4 space-y-4">
            <h3 className="font-semibold text-foreground">Neue Kundenstimme</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Name</Label><Input value={newItem.name} onChange={(e) => setNewItem((n) => ({ ...n, name: e.target.value }))} data-testid="input-new-testimonial-name" /></div>
              <div className="space-y-1.5"><Label>Ort</Label><Input value={newItem.location} onChange={(e) => setNewItem((n) => ({ ...n, location: e.target.value }))} /></div>
              <div className="space-y-1.5"><Label>Datum</Label><Input value={newItem.date} onChange={(e) => setNewItem((n) => ({ ...n, date: e.target.value }))} placeholder="März 2024" /></div>
              <div className="space-y-1.5"><Label>Leistung</Label><Input value={newItem.service} onChange={(e) => setNewItem((n) => ({ ...n, service: e.target.value }))} /></div>
            </div>
            <div className="space-y-1.5"><Label>Bewertungstext</Label><Textarea value={newItem.body} onChange={(e) => setNewItem((n) => ({ ...n, body: e.target.value }))} rows={3} className="resize-none" data-testid="input-new-testimonial-body" /></div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setAdding(false)}>Abbrechen</Button>
              <Button onClick={handleCreate} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white" data-testid="button-create-testimonial">Hinzufügen</Button>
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
                  data-testid={`toggle-testimonial-${item.id}`}
                >
                  <div className="flex-1">
                    <span className="font-semibold text-foreground">{item.name}</span>
                    <span className="text-muted-foreground text-sm ml-2">{item.location}</span>
                  </div>
                  {open === item.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </button>
                <button onClick={() => handleDelete(item.id, item.name)} className="ml-3 text-muted-foreground hover:text-red-500 transition-colors" data-testid={`button-delete-testimonial-${item.id}`}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {open === item.id && (
                <div className="px-6 pb-6 space-y-4 border-t border-border pt-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5"><Label>Name</Label><Input value={item.name} onChange={(e) => update(item.id, "name", e.target.value)} /></div>
                    <div className="space-y-1.5"><Label>Ort</Label><Input value={item.location} onChange={(e) => update(item.id, "location", e.target.value)} /></div>
                    <div className="space-y-1.5"><Label>Datum</Label><Input value={item.date} onChange={(e) => update(item.id, "date", e.target.value)} /></div>
                    <div className="space-y-1.5"><Label>Leistung</Label><Input value={item.service} onChange={(e) => update(item.id, "service", e.target.value)} /></div>
                  </div>
                  <div className="space-y-1.5"><Label>Bewertungstext</Label><Textarea value={item.body} onChange={(e) => update(item.id, "body", e.target.value)} rows={4} className="resize-none" /></div>
                  <div className="flex justify-end">
                    <Button onClick={() => handleSave(item)} disabled={saving === item.id} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white" data-testid={`button-save-testimonial-${item.id}`}>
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
