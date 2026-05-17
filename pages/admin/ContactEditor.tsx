import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminApi } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save } from "lucide-react";

interface ContactData { phone: string; email: string; street: string; city: string; zip: string; hours: string; }

const defaults: ContactData = {
  phone: "0173 4577797", email: "",
  street: "Laubsängerweg 17 f", city: "Hamburg", zip: "22547",
  hours: "Mo–Do: 08:00 – 16:00 Uhr, Fr: 09:00 – 15:30 Uhr",
};

export default function ContactEditor() {
  const [form, setForm] = useState<ContactData>(defaults);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi.content.contact().then((data) => { if (data) setForm(data as unknown as ContactData); }).catch(() => {});
  }, []);

  const set = (key: keyof ContactData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminApi.admin.updateContact(form as unknown as Record<string, unknown>);
      toast.success("Kontaktdaten gespeichert");
    } catch { toast.error("Fehler beim Speichern"); }
    finally { setSaving(false); }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Kontaktdaten</h1>
            <p className="text-muted-foreground text-sm mt-1">Telefon, E-Mail, Adresse und Öffnungszeiten.</p>
          </div>
          <Button onClick={handleSave} disabled={saving} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white" data-testid="button-save-contact">
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Wird gespeichert…" : "Speichern"}
          </Button>
        </div>
        <div className="bg-white rounded-xl border border-border p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="phone">Telefonnummer</Label>
              <Input id="phone" value={form.phone} onChange={set("phone")} data-testid="input-contact-phone" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">E-Mail</Label>
              <Input id="email" type="email" value={form.email} onChange={set("email")} data-testid="input-contact-email" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="street">Straße & Hausnummer</Label>
              <Input id="street" value={form.street} onChange={set("street")} data-testid="input-contact-street" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="zip">PLZ</Label>
              <Input id="zip" value={form.zip} onChange={set("zip")} data-testid="input-contact-zip" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city">Stadt</Label>
            <Input id="city" value={form.city} onChange={set("city")} className="max-w-xs" data-testid="input-contact-city" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hours">Bürozeiten</Label>
            <Input id="hours" value={form.hours} onChange={set("hours")} data-testid="input-contact-hours" />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
