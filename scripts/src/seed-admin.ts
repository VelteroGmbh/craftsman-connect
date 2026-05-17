import { db } from "@workspace/db";
import {
  adminUsersTable,
  siteHeroTable,
  siteServicesTable,
  siteTestimonialsTable,
  siteProjectsTable,
  siteAboutTable,
  siteContactTable,
} from "@workspace/db";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  const adminUsername = process.env.ADMIN_USERNAME ?? "admin";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";

  const existing = await db.select().from(adminUsersTable).limit(1);
  if (existing.length === 0) {
    const hash = await bcrypt.hash(adminPassword, 12);
    await db.insert(adminUsersTable).values({ username: adminUsername, passwordHash: hash });
    console.log(`Admin user created: ${adminUsername} / ${adminPassword}`);
  } else {
    console.log("Admin user already exists, skipping.");
  }

  const hero = await db.select().from(siteHeroTable).limit(1);
  if (hero.length === 0) {
    await db.insert(siteHeroTable).values({
      badge: "Meisterbetrieb in Hamburg",
      headline: "Handwerk mit Bestand. Dächer für Generationen.",
      subheadline: "Seit über 20 Jahren stehen wir für ehrliches Dachdeckerhandwerk in Hamburg. Zuverlässig, norddeutsch, bodenständig.",
      ctaPrimaryText: "Kostenlose Beratung",
      ctaSecondaryText: "0173 4577797",
    });
    console.log("Hero content seeded.");
  }

  const services = await db.select().from(siteServicesTable).limit(1);
  if (services.length === 0) {
    await db.insert(siteServicesTable).values([
      { slug: "dacheindeckung", title: "Dacheindeckung", description: "Ein neues Dach ist eine Investition in die Zukunft Ihres Hauses. Wir decken Ihr Dach nach modernsten Standards und mit Materialien, die dem Hamburger Wetter Jahrzehnte trotzen.", detail1: "Tonziegel", detail2: "Betondachsteine", detail3: "Schieferdeckungen", detail4: "Metalldächer (Kupfer, Zink)", imageFilename: "leistung-dacheindeckung.png", sortOrder: 0 },
      { slug: "dachsanierung", title: "Dachsanierung", description: "Mit einer energetischen Dachsanierung sparen Sie nicht nur Heizkosten, sondern verbessern auch das Wohnklima spürbar. Wir bringen Ihr Dach auf den neuesten Stand der Technik.", detail1: "Aufsparrendämmung", detail2: "Zwischensparrendämmung", detail3: "Abdichtung nach GEG", detail4: "Fassadenverkleidung", imageFilename: "leistung-dachsanierung.png", sortOrder: 1 },
      { slug: "dachreparatur", title: "Dachreparatur", description: "Ein Sturmschaden oder eine undichte Stelle? Wir sind schnell zur Stelle. Kleine Schäden beheben wir sofort, bevor sie zu großen Problemen werden.", detail1: "Sturmschadenbeseitigung", detail2: "Austausch defekter Pfannen", detail3: "Rinnenreinigung", detail4: "Wartungsverträge", imageFilename: "leistung-dachreparatur.png", sortOrder: 2 },
      { slug: "dachfenster", title: "Dachfenster", description: "Mehr Tageslicht unterm Dach wertet jeden Raum auf. Wir bauen neue Fenster ein oder tauschen Ihre alten Modelle gegen moderne, energieeffiziente Alternativen aus.", detail1: "Velux & Roto Fachpartner", detail2: "Klapp-Schwing-Fenster", detail3: "Sonnenschutz & Rollläden", detail4: "Austausch ohne Schmutz", imageFilename: "roof-window.png", sortOrder: 3 },
      { slug: "dachausbau", title: "Dachausbau", description: "Machen Sie mehr aus Ihrem Dachboden. Wir schaffen neuen Wohnraum – von der Planung über die Dämmung bis zum fachgerechten Innenausbau.", detail1: "Gaupenbau", detail2: "Innenausbau", detail3: "Dämmarbeiten", detail4: "Raumaufteilung", imageFilename: "leistung-dachausbau.png", sortOrder: 4 },
    ]);
    console.log("Services seeded.");
  }

  const testimonials = await db.select().from(siteTestimonialsTable).limit(1);
  if (testimonials.length === 0) {
    await db.insert(siteTestimonialsTable).values([
      { name: "Markus Behrens", location: "Eppendorf", rating: 5, date: "März 2024", service: "Dachsanierung", body: "Herr Goldberg hat unser altes Schieferdach komplett saniert. Von der ersten Besichtigung bis zur Abnahme war alles klar und transparent. Keine versteckten Kosten, keine Überraschungen. Das Team war pünktlich, sauber und höflich. Das Dach sieht aus wie neu.", sortOrder: 0 },
      { name: "Ingrid Schroeder", location: "Blankenese", rating: 5, date: "Januar 2024", service: "Dachreparatur", body: "Nach dem Sturm hatten wir einen ernsthaften Schaden am Dach. Ich habe morgens angerufen, nachmittags war jemand da. Die Reparatur war am nächsten Tag erledigt. Schnell, fair berechnet und wirklich gute Arbeit.", sortOrder: 1 },
      { name: "Thomas Wiese", location: "Othmarschen", rating: 5, date: "November 2023", service: "Dachfenster", body: "Wir wollten unseren Dachboden ausbauen und brauchten drei neue Dachfenster. Herr Goldberg hat uns beim Aufmaß beraten, die besten Positionen für das Licht empfohlen und alles sauber eingebaut.", sortOrder: 2 },
      { name: "Hausverwaltung Alsterblick GmbH", location: "Hamburg-Nord", rating: 5, date: "September 2023", service: "Wartung & Inspektion", body: "Wir betreuen mehrere Objekte in Hamburg und arbeiten seit Jahren mit Goldberg Dachdeckerei zusammen. Zuverlässige Jahresinspektionen, schnelle Reaktion bei Notfällen, faire Preise.", sortOrder: 3 },
      { name: "Petra Hoffmann", location: "Poppenbüttel", rating: 5, date: "Juni 2023", service: "Dacheindeckung", body: "Komplett neues Dach für unser Einfamilienhaus. Herr Goldberg hat sich Zeit genommen, uns die verschiedenen Materialien zu erklären, ohne uns etwas aufzuschwatzen. Das Ergebnis übertrifft unsere Erwartungen.", sortOrder: 4 },
      { name: "Klaus-Dieter Paulsen", location: "Barmbek", rating: 5, date: "April 2023", service: "Dachausbau", body: "Gaupe eingebaut, Dachboden gedämmt und ausgebaut. Alles aus einer Hand, alles professionell. Die Jungs haben auf der Baustelle aufgeräumt wie sie es vorgefunden haben.", sortOrder: 5 },
    ]);
    console.log("Testimonials seeded.");
  }

  const projects = await db.select().from(siteProjectsTable).limit(1);
  if (projects.length === 0) {
    await db.insert(siteProjectsTable).values([
      { title: "Stadtvilla Eppendorf", category: "Dachsanierung & Klempnerarbeiten", description: "Komplette energetische Sanierung nach neuesten GEG-Standards. Neudeckung mit mattschwarzen Tonziegeln und aufwändige Kupferarbeiten an den Gauben und Kehlen.", imageFilename: "referenz-eppendorf.png", sortOrder: 0 },
      { title: "Rotklinkerhaus Blankenese", category: "Schieferdacheindeckung", description: "Abriss des alten Daches und Neudeckung mit hochwertigem Naturschiefer in altdeutscher Deckung. Ein Meisterstück traditioneller Handwerkskunst.", imageFilename: "referenz-blankenese.png", sortOrder: 1 },
      { title: "Reihenhaus Othmarschen", category: "Dachausbau & Fenster", description: "Einbau von vier großen Dachflächenfenstern mit Regensensor und elektrischen Rollläden zur Schaffung eines hellen, neuen Wohnraums unterm Dach.", imageFilename: "roof-window.png", sortOrder: 2 },
      { title: "Einfamilienhaus Poppenbüttel", category: "Dachsanierung", description: "Dachsanierung inklusive neuer Aufsparrendämmung und Eindeckung mit klassischen roten Hohlpfannen.", imageFilename: "referenz-poppenbuetel.png", sortOrder: 3 },
    ]);
    console.log("Projects seeded.");
  }

  const about = await db.select().from(siteAboutTable).limit(1);
  if (about.length === 0) {
    await db.insert(siteAboutTable).values({
      headline: "Ein Handwerk, das bleibt.",
      body: "Andreas Goldberg führt seinen Betrieb seit über 20 Jahren mit Leidenschaft und Verantwortung. Was 2003 als kleiner Zwei-Mann-Betrieb in Altona begann, ist heute ein eingespieltes Team aus Meistern und Gesellen, das Hamburgs Dächer von Blankenese bis Rahlstedt betreut. Kein Subunternehmer, kein Callcenter – sondern echtes Handwerk von Menschen, die ihr Handwerk lieben.",
      yearsExperience: 20,
    });
    console.log("About seeded.");
  }

  const contact = await db.select().from(siteContactTable).limit(1);
  if (contact.length === 0) {
    await db.insert(siteContactTable).values({
      phone: "0173 4577797",
      email: "",
      street: "Laubsängerweg 17 f",
      city: "Hamburg",
      zip: "22547",
      hours: "Mo–Do: 08:00 – 16:00 Uhr, Fr: 09:00 – 15:30 Uhr",
    });
    console.log("Contact seeded.");
  }

  console.log("Seeding complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
