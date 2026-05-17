import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "wouter";

const formSchema = z.object({
  name: z.string().min(2, "Bitte geben Sie Ihren Namen ein."),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  telefon: z.string().min(6, "Bitte geben Sie eine Telefonnummer an."),
  leistung: z.string().min(1, "Bitte wählen Sie eine Leistung aus."),
  nachricht: z.string().min(10, "Bitte beschreiben Sie kurz Ihr Anliegen."),
  datenschutz: z.boolean().refine(val => val === true, "Sie müssen der Datenschutzerklärung zustimmen."),
});

export function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      telefon: "",
      leistung: "",
      nachricht: "",
      datenschutz: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success("Anfrage erfolgreich gesendet", {
      description: "Wir werden uns schnellstmöglich bei Ihnen melden.",
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name / Firma</FormLabel>
              <FormControl>
                <Input placeholder="Max Mustermann" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>E-Mail</FormLabel>
                <FormControl>
                  <Input placeholder="mail@beispiel.de" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="telefon"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefonnummer</FormLabel>
                <FormControl>
                  <Input placeholder="040 123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="leistung"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gewünschte Leistung</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Bitte wählen..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="dacheindeckung">Dacheindeckung</SelectItem>
                  <SelectItem value="dachsanierung">Dachsanierung</SelectItem>
                  <SelectItem value="dachreparatur">Dachreparatur</SelectItem>
                  <SelectItem value="dachfenster">Dachfenster</SelectItem>
                  <SelectItem value="dachausbau">Dachausbau</SelectItem>
                  <SelectItem value="sonstiges">Sonstiges</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="nachricht"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ihre Nachricht</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Beschreiben Sie kurz Ihr Projekt oder Ihr Anliegen..." 
                  className="min-h-[120px]"
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="datenschutz"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 border rounded-md">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-normal text-muted-foreground">
                  Ich stimme zu, dass meine Angaben aus dem Kontaktformular zur Beantwortung meiner Anfrage erhoben und verarbeitet werden. Detaillierte Informationen finden Sie in unserer <Link href="/datenschutz" className="text-primary underline">Datenschutzerklärung</Link>.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-white" size="lg" data-testid="button-submit-contact">
          Anfrage absenden
        </Button>
      </form>
    </Form>
  );
}
