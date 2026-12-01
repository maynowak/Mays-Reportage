import type { ReportageContent, ReportageEntry, Source } from './types';
import { buildReportage } from './types';

/**
 * Central, language-independent source list. Both language versions reference
 * exactly the same IDs S1–S14 and URLs. Original bibliographic titles remain.
 */
export const phagenSources: Source[] = [
  {
    id: 'S1',
    label: 'Deutschlandfunk, 23.12.2018 – „Die Wiederentdeckung“ (Teichwasser-Szene)',
    labelEn: 'Deutschlandfunk, 23 Dec 2018 – “Die Wiederentdeckung” (pond-water scene)',
    url: 'https://www.deutschlandfunk.de/die-wiederentdeckung-alte-wirkstoffe-gegen-neue-resistenzen-100.html',
  },
  {
    id: 'S2',
    label: 'Djebara et al., Viruses 2019;11(3):265 – Militärkrankenhaus Brüssel, 260 Anfragen',
    labelEn: 'Djebara et al., Viruses 2019;11(3):265 – Military Hospital Brussels, 260 requests',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6466067/',
  },
  {
    id: 'S3',
    label: 'Pirnay et al., Nature Microbiology 2024 – 100 konsekutive Fälle, 35 Kliniken',
    labelEn: 'Pirnay et al., Nature Microbiology 2024 – 100 consecutive cases, 35 clinics',
    url: 'https://www.nature.com/articles/s41564-024-01705-x',
  },
  {
    id: 'S4',
    label: 'Würstle et al., Nature Medicine, 21.09.2026 – Konsensleitlinie',
    labelEn: 'Würstle et al., Nature Medicine, 21 Sep 2026 – consensus guideline',
    url: 'https://www.nature.com/articles/s41591-026-04654-6',
  },
  {
    id: 'S5',
    label: 'EMA – Qualitätsanforderungen für Phagenarzneimittel (Entwurf, Konsultation bis 30.04.2026)',
    labelEn: 'EMA – quality requirements for phage medicinal products (draft, consultation until 30 Apr 2026)',
    url: 'https://www.ema.europa.eu/en/scientific-guidelines/quality-aspects-phage-therapy-medicinal-products',
  },
  {
    id: 'S6',
    label: 'G-BA Innovationsfonds – PhagoFlow, Beschluss vom 20.06.2025',
    labelEn: 'G-BA Innovation Fund – PhagoFlow, decision of 20 Jun 2025',
    url: 'https://innovationsfonds.g-ba.de/projekte/ptmhbp.251',
  },
  {
    id: 'S7',
    label: 'Hirszfeld-Institut, Polen – Phage Therapy Unit (seit 2005)',
    labelEn: 'Hirszfeld Institute, Poland – Phage Therapy Unit (since 2005)',
    url: 'https://hirszfeld.pl/en/structure/iitd-pan-medical-center/phage-therapy-unit/',
  },
  {
    id: 'S8',
    label: 'Phage Center Regensburg – Patienteninformationen',
    labelEn: 'Phage Center Regensburg – patient information',
    url: 'https://phagecenter-regensburg.de/de/unterstuetzung.html',
  },
  {
    id: 'S9',
    label: 'ARD alpha-doku – „Was ist gut an Viren?“',
    labelEn: 'ARD alpha-doku – “Was ist gut an Viren?”',
    url: 'https://www.ardmediathek.de/video/alpha-doku/was-ist-gut-an-viren/ard-alpha/Y3JpZDovL2JyLmRlL3ZpZGVvLzg2YzVhMmNhLWIyN2ItNDM1MS1hNzBiLTlhY2Q2YzcxYjQ1Zg',
  },
  {
    id: 'S10',
    label: 'ARTE Re: – „Hoffnung auf Heilung – Phagentherapie in Georgien“ (TV-Premiere 28.09.2022)',
    labelEn: 'ARTE Re: – “Hoffnung auf Heilung – Phagentherapie in Georgien” (TV premiere 28 Sep 2022)',
    url: 'https://www.fernsehserien.de/arte-re/folgen/938-hoffnung-auf-heilung-phagentherapie-in-georgien-1583573',
  },
  {
    id: 'S11',
    label: 'Bundestag, Wissenschaftliche Dienste – Rechtliche Grundlagen der Phagentherapie (Sachstand, Januar 2025)',
    labelEn: 'Bundestag, Research Services – “Rechtliche Grundlagen der Phagentherapie” (status report, January 2025)',
    url: 'https://www.bundestag.de/resource/blob/1038326/WD-8-086-24-pdf.pdf',
  },
  {
    id: 'S12',
    label: 'Deutsches Zentrum für Infektionsforschung – Leitlinie 2026',
    labelEn: 'German Centre for Infection Research – 2026 guideline',
    url: 'https://www.dzif.de/de/gemeinsame-standards-fuer-den-einsatz-von-phagen-gegen-schwer-behandelbare-infektionen',
  },
  {
    id: 'S13',
    label: 'Deutschlandfunk, 19.01.2022 – „Mit Viren gegen Bakterien“',
    labelEn: 'Deutschlandfunk, 19 Jan 2022 – “Mit Viren gegen Bakterien”',
    url: 'https://www.deutschlandfunk.de/bakteriophagen-killen-viren-100.html',
  },
  {
    id: 'S14',
    label: 'Willy & Bröcker, Bundesgesundheitsblatt 2025 – Phagentherapie in Deutschland, Update 2025',
    labelEn: 'Willy & Bröcker, Bundesgesundheitsblatt 2025 – “Phagentherapie in Deutschland, Update 2025”',
    url: 'https://link.springer.com/article/10.1007/s00103-025-04063-z',
  },
];

export const phagenDeContent: ReportageContent = {
  slug: 'bakteriophagen',
  title: 'Bakteriophagen gegen antibiotikaresistente Bakterien',
  seoTitle: 'Antibiotikaresistente Bakterien: Was Phagentherapie leisten kann',
  seoDescription:
    'Bakteriophagen gegen antibiotikaresistente Bakterien: Forschung, klinische Fallserien, Grenzen der Phagentherapie und geprüfte Quellen für Betroffene, Angehörige und Fachpersonal.',
  eyebrow: 'Die spektakuläre Reportage',
  headlineLead: 'Bacteria can be',
  headlineAccent: 'fought.',
  subheadline: 'Wenn Antibiotika an ihre Grenzen kommen, beginnt eine neue Geschichte.',
  teaser:
    'Was hinter Teichwasser, Phagentherapie und der militärischen Anwendung in Europa steckt.',
  readingTime: '12 Min',
  researchDate: '14. November 2026',
  tags: ['Medizin', 'Mikrobiologie', 'Antibiotikaresistenzen'],
  heroAlt:
    'KI-generierte Illustration: Eine erschrockene Frau links blickt auf eine riesige, pink leuchtende Bakterie rechts, die von mehreren leuchtenden Bakteriophagen angegriffen wird.',
  heroCaption:
    'KI-generierte Illustration: Bakteriophagen attackieren ein resistentes Bakterium. Keine Mikroskopaufnahme. Bild: Mays-Reportagen.',
  facts: [
    { value: '> 100', label: 'Jahre Forschung' },
    { value: '77,2 %', label: 'klinische Verbesserung', note: 'der dokumentierten Infektionen' },
    { value: '61,3 %', label: 'Erreger nicht mehr nachweisbar', note: 'der dokumentierten Infektionen' },
    { value: '35', label: 'Kliniken in 12 Ländern', note: 'Fallserie 2008–2022' },
  ],
  sections: [
    {
      id: 'biologie',
      kicker: '01 · Biologie',
      title: 'Die Biologie hinter der Phagentherapie',
      paragraphs: [
        'Bakteriophagen sind Viren, keine Würmer. Sie docken an geeignete Bakterien an und können sich in deren Zellen vermehren. Bei lytischen Phagen wird das Wirtsbakterium dabei zerstört. Sie wirken meist sehr spezifisch gegen bestimmte Bakterienarten oder sogar einzelne Stämme.',
      ],
      blocks: [
        {
          kind: 'callout',
          tone: 'info',
          title: 'Warum die Suche wieder aktuell ist',
          text: 'Die Entdeckung des Penicillins war ein Wendepunkt der Medizin. Doch der Erfolg gegen Bakterien ist nicht von Dauer: Resistenzen machen die einstigen Wunderwaffen stumpf. Die Deutschlandfunk-Reportage beschreibt genau diese Ausgangslage – und warum man sich wieder auf Bakteriophagen besinnt.',
          source: 'S1',
        },
        {
          kind: 'steps',
          title: 'Wie eine individuell angepasste Behandlung abläuft',
          items: [
            {
              title: 'Erreger identifizieren',
              text: 'Ärztinnen und Ärzte gewinnen eine klinische Probe und bestimmen das krankheitsverursachende Bakterium.',
            },
            {
              title: 'Passende Phagen suchen',
              text: 'Eine Phagenbank oder ein Speziallabor prüft, welche Phagen diesen Bakterienstamm angreifen.',
            },
            {
              title: 'Aufbereiten und prüfen',
              text: 'Geeignete Phagen werden unter Qualitätskontrolle vermehrt und von unerwünschten Bestandteilen gereinigt.',
            },
            {
              title: 'Gezielt anwenden',
              text: 'Die behandelnde Klinik entscheidet über Form, Dosis, mögliche Kombination mit Antibiotika und medizinische Überwachung.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'fact',
          title: 'Die Teichwasser-Spur: konkret belegt',
          text: 'In der Deutschlandfunk-Reportage „Die Wiederentdeckung“ (23.12.2018) sammelt Mikrobiologin Christine Rohde mit einem Reporter Teichwasser auf einem Institutsgelände, um neue Phagen zu isolieren. Sie sagt dort: „Wir schöpfen jetzt mal einen Liter Teichwasser!“',
          source: 'S1',
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Was die Wasserprobe bedeutet',
          text: 'Phagen können aus Teichen, Flüssen, Kläranlagen und klinischen Abwässern isoliert werden. Teichwasser selbst darf nicht als Therapie verwendet werden. Für den Einsatz am Menschen sind gezielte Isolierung, Erreger-Matching, Herstellung, Reinheitsprüfung und ärztliche Verantwortung erforderlich. Es ist auch nicht belegt, dass ein Patient in der gesuchten Dokumentation persönlich Teichwasser mitgebracht hat. Wichtig: Für die Wahl der Phagen ist der nachgewiesene Bakterienstamm ausschlaggebend – nicht der Wohnort des Patienten.',
          source: 'S1, S4, S8',
        },
      ],
    },
    {
      id: 'militaer',
      kicker: '02 · Militär & Zentren',
      title: 'Militär und internationale Zentren',
      paragraphs: [
        'Die militärische Verbindung ist real – sie bedeutet aber keine allgemeine Zulassung nur für Soldaten. Sowohl in Belgien als auch in Deutschland wurden individuelle Behandlungen unter speziellen medizinischen und rechtlichen Voraussetzungen durchgeführt.',
      ],
      blocks: [
        {
          kind: 'callout',
          tone: 'info',
          title: 'Belgien · Königin-Astrid-Militärkrankenhaus (Brüssel)',
          text: 'Seit 2007 setzte das Krankenhaus Phagen in ausgewählten Fällen ein. Eine 2019 veröffentlichte Auswertung dokumentierte 260 Therapieanfragen von April 2013 bis April 2018, aus denen 15 Behandlungen hervorgingen. Die Anfragen kamen überwiegend aus den Niederlanden, Belgien und Frankreich; 2,3 % der Anfragenden stammten aus Deutschland. Belgien etablierte einen besonderen Rahmen für patientenindividuelle, sogenannte magistrale Phagenzubereitungen.',
          source: 'S2',
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Deutschland · Bundeswehrkrankenhaus Berlin / PhagoFlow',
          text: 'Das Projekt PhagoFlow erprobte die individualisierte Herstellung und klinische Nutzung von Phagenpräparaten. Der Gemeinsame Bundesausschuss dokumentiert die Projektförderung und einen Beschluss vom 20. Juni 2025. Das ist ein Forschungs- und Versorgungsprojekt – keine generelle Marktzulassung.',
          source: 'S6, S14',
        },
        {
          kind: 'table',
          caption: 'Weitere bekannte Anlaufstellen (Stand: 14. November 2026)',
          head: ['Standort', 'Charakter der Behandlung / des Angebots'],
          rows: [
            [
              'Polen, Wrocław · Hirszfeld-Institut',
              'Phage Therapy Unit seit 2005. Behandlung nach einem von einer Bioethik-Kommission genehmigten Protokoll; Einzelfallprüfung. [S7]',
            ],
            [
              'Deutschland, Regensburg · Phage Center',
              'Phagen-Matching, Herstellung und Bereitstellung für individuelle Heilversuche in Zusammenarbeit mit behandelnden Kliniken. [S8]',
            ],
            [
              'Georgien, Tiflis · Eliava-Tradition',
              'Historischer Schwerpunkt der Phagentherapie; Georgien liegt außerhalb der EU. Eine Dokumentation begleitet die Reise eines Patienten dorthin. [S10]',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Wichtig für Betroffene',
          text: 'Die Verfügbarkeit hängt von Diagnose, Bakterienisolat, passendem Phagen, medizinischer Einschätzung und rechtlichem Rahmen ab. Keine der genannten Einrichtungen garantiert eine Behandlung.',
        },
      ],
    },
    {
      id: 'forschung',
      kicker: '03 · Forschung',
      title: 'Forschung, Erfolgschancen und Grenzen',
      paragraphs: [
        'Eine viel zitierte internationale Untersuchung analysierte 100 aufeinanderfolgende Patientenfälle mit insgesamt mehreren behandelten Infektionen in 35 Krankenhäusern in 29 Städten und zwölf Ländern. Der Beobachtungszeitraum reichte vom 1. Januar 2008 bis 30. April 2022; koordiniert wurde die Fallserie von einem belgischen Konsortium. Die Ergebnisse wurden 2024 in Nature Microbiology veröffentlicht.',
      ],
      blocks: [
        {
          kind: 'stats',
          items: [
            {
              value: '77,2 %',
              label: 'der dokumentierten Infektionen zeigten eine klinische Verbesserung',
            },
            {
              value: '61,3 %',
              label: 'der dokumentierten Infektionen wiesen den Zielerreger nicht mehr nach',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Diese Zahlen sind keine allgemeine Heilungswahrscheinlichkeit',
          text: 'Es handelte sich um eine retrospektive Beobachtungsstudie ohne randomisierte Kontrollgruppe. Phagen wurden häufig zusammen mit Antibiotika angewendet; die Autoren betonen die unkontrollierte Natur der Daten. In der Fallserie wurden 15 unerwünschte Ereignisse berichtet, darunter sieben nicht-schwere vermutete Arzneimittelreaktionen. Die Prozentwerte beziehen sich auf dokumentierte Infektionen, nicht auf alle Patientinnen und Patienten.',
          source: 'S3',
        },
        {
          kind: 'list',
          title: 'Warum ist das keine zugelassene Standardbehandlung?',
          items: [
            'Die Phagen müssen oft für einen konkreten Bakterienstamm ausgewählt werden; ein universelles Präparat reicht häufig nicht aus.',
            'Für Wirksamkeit, Sicherheit, Herstellung, Qualität und Langzeitbeobachtung sind standardisierte Daten und kontrollierte Studien notwendig.',
            'Individuell hergestellte Präparate passen nur eingeschränkt in klassische Verfahren für industriell gefertigte Arzneimittel.',
            'Wirtschaftliche und organisatorische Hürden können die Entwicklung zusätzlich bremsen; eine gezielte Sperre zugunsten der Antibiotikaindustrie ist jedoch nicht belegt.',
          ],
        },
        {
          kind: 'callout',
          tone: 'fact',
          title: 'Was ist 2026 neu?',
          text: 'Am 21. September 2026 wurde in Nature Medicine eine internationale Konsensleitlinie zur personalisierten Phagentherapie publiziert. Sie wurde unter Federführung der Deutschen Gesellschaft für Infektiologie im methodischen Rahmen der AWMF erarbeitet und enthält mehr als 60 Empfehlungen zu Grundprinzipien, Infrastruktur, Herstellung, Qualitätskontrolle, Anwendung und Forschung. Die EMA hatte einen Entwurf für Qualitätsanforderungen veröffentlicht; dessen Konsultation lief vom 23. Oktober 2025 bis 30. April 2026. Beides sind wichtige Standardisierungsschritte, keine pauschale Zulassung aller Phagenpräparate.',
          source: 'S4–S5, S12',
        },
      ],
    },
    {
      id: 'dokumentation',
      kicker: '04 · Spurensuche',
      title: 'Welche Dokumentation könnte es gewesen sein?',
      paragraphs: [
        'Die ursprüngliche Sendung ist noch nicht eindeutig identifiziert. Diese vier überprüfbaren Spuren sind besonders relevant:',
      ],
      blocks: [
        {
          kind: 'entries',
          title: 'Vier überprüfbare Spuren',
          items: [
            {
              id: 'A',
              title: 'Deutschlandfunk – „Die Wiederentdeckung“ (23.12.2018)',
              text: 'Sehr starke Übereinstimmung beim Wasser: dokumentierte Teichwasser-Probenahme mit Christine Rohde, DSMZ Braunschweig. Es handelt sich um einen Radiobeitrag, nicht um eine Fernsehdokumentation.',
              source: 'S1',
            },
            {
              id: 'B',
              title: 'ARD alpha – „Was ist gut an Viren?“ (22.11.2022)',
              text: 'Bericht über eine Patientin mit Mukoviszidose und multiresistenten Keimen; internationale Suche nach Phagenbehandlungen und Zulassungsproblematik.',
              source: 'S9',
            },
            {
              id: 'C',
              title: 'ARTE Re: – „Hoffnung auf Heilung – Phagentherapie in Georgien“ (2022)',
              text: 'Ein Mann aus Deutschland reist nach Tiflis, nachdem eine langjährige bakterielle Infektion infolge einer Knieoperation auf die übliche Behandlung nicht ansprach.',
              source: 'S10',
            },
            {
              id: 'D',
              title: 'Niederländische Fernsehdokumentationen (2017)',
              text: 'Die Fachpublikation des Brüsseler Militärkrankenhauses nennt die TV-Sendungen „Bacteriofagen: een alternatief voor antibiotica?“ (21.03.2017) und „Dokters van Morgen over bacteriën“ (24.10.2017). Danach stiegen dort die Therapieanfragen.',
              source: 'S2',
            },
          ],
        },
        {
          kind: 'quote',
          text: 'Sehr wahrscheinlich geht es um Bakteriophagen. Die Teichwasser-Szene und der Militärbezug lassen sich jeweils unabhängig belegen. Ob beide aus derselben Sendung stammen, bleibt offen.',
          attribution: 'Recherchebewertung',
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Einordnung der „militärischen Sonderzulassung“',
          text: 'Die verfügbare Literatur beschreibt einzelne Heilversuche, magistrale Zubereitungen und Forschungsprojekte. Eine pauschale Zulassung nur für das EU-Militär bei gleichzeitigem Ausschluss der Zivilbevölkerung lässt sich daraus nicht ableiten. Auch eine belegte absichtliche Blockade wegen wirtschaftlicher Interessen der Antibiotikabranche liegt in den herangezogenen Quellen nicht vor.',
          source: 'S2, S4–S6, S11',
        },
      ],
    },
    {
      id: 'quellen',
      kicker: '05 · Quellen',
      title: 'Quellen und weiterführende Links',
      paragraphs: [
        'Die folgenden wissenschaftlichen, behördlichen und journalistischen Quellen wurden für den Bericht herangezogen. Alle Einträge sind anklickbar. Stand der Recherche: 14. November 2026. Die Quellen wurden für diesen Stand auf Existenz, Metadaten und die jeweils verwendete Aussage geprüft.',
      ],
      blocks: [{ kind: 'sources', items: phagenSources }],
    },
  ],
  medicalNote:
    'Die Phagentherapie ist für ausgewählte schwere oder schwer behandelbare bakterielle Infektionen ein Forschungs- und Einzelfallverfahren. Die Anwendung setzt ärztliche Prüfung, Erregerdiagnostik und geprüfte Präparate voraus. Der Bericht dient der Information, nicht als Anleitung zur Selbstbehandlung.',
};

export const phagenEnContent: ReportageContent = {
  slug: 'bacteriophages',
  title: 'Bacteriophages against antibiotic-resistant bacteria',
  seoTitle: 'Antibiotic-Resistant Bacteria: The Potential of Phage Therapy',
  seoDescription:
    'Bacteriophages against antibiotic-resistant bacteria: research, clinical case series, limits of phage therapy and verified sources for patients, relatives and clinicians.',
  eyebrow: 'The spectacular reportage',
  headlineLead: 'Bacteria can be',
  headlineAccent: 'fought.',
  subheadline: 'When antibiotics reach their limits, a new story begins.',
  teaser: 'What lies behind pond water, phage therapy and military use in Europe.',
  readingTime: '12 min',
  researchDate: '14 November 2026',
  tags: ['Medicine', 'Microbiology', 'Antibiotic resistance'],
  heroAlt:
    'AI-generated illustration: a startled woman on the left looks at a huge, pink glowing bacterium on the right, which is being attacked by several glowing bacteriophages.',
  heroCaption:
    'AI-generated illustration: bacteriophages attack a resistant bacterium. Not a microscope image. Image: Mays-Reportagen.',
  facts: [
    { value: '> 100', label: 'years of research' },
    { value: '77.2%', label: 'clinical improvement', note: 'of the documented infections' },
    { value: '61.3%', label: 'pathogen no longer detectable', note: 'of the documented infections' },
    { value: '35', label: 'clinics in 12 countries', note: 'case series 2008–2022' },
  ],
  sections: [
    {
      id: 'biologie',
      kicker: '01 · Biology',
      title: 'The biology behind phage therapy',
      paragraphs: [
        'Bacteriophages are viruses, not worms. They attach to suitable bacteria and can multiply inside their cells. With lytic phages, the host bacterium is destroyed in the process. They usually act very specifically against particular bacterial species or even individual strains.',
      ],
      blocks: [
        {
          kind: 'callout',
          tone: 'info',
          title: 'Why the search is relevant again',
          text: 'The discovery of penicillin was a turning point in medicine. But success against bacteria does not last: resistance blunts the former wonder weapons. The Deutschlandfunk reportage describes exactly this starting point – and why bacteriophages are being rediscovered.',
          source: 'S1',
        },
        {
          kind: 'steps',
          title: 'How an individually tailored treatment works',
          items: [
            {
              title: 'Identify the pathogen',
              text: 'Physicians obtain a clinical sample and identify the bacterium causing the disease.',
            },
            {
              title: 'Find matching phages',
              text: 'A phage bank or specialist laboratory tests which phages attack this bacterial strain.',
            },
            {
              title: 'Prepare and test',
              text: 'Suitable phages are propagated under quality control and purified of unwanted components.',
            },
            {
              title: 'Apply in a targeted way',
              text: 'The treating clinic decides on the form, dose, possible combination with antibiotics and medical monitoring.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'fact',
          title: 'The pond-water trail: concretely documented',
          text: 'In the Deutschlandfunk reportage “Die Wiederentdeckung” (23 Dec 2018), microbiologist Christine Rohde and a reporter collect pond water on an institute site to isolate new phages. She says in German: “Wir schöpfen jetzt mal einen Liter Teichwasser!” – in English: “Let’s scoop a litre of pond water now!”',
          source: 'S1',
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'What the water sample means',
          text: 'Phages can be isolated from ponds, rivers, wastewater treatment plants and clinical wastewater. Pond water itself must not be used as a therapy. Use in humans requires targeted isolation, pathogen matching, production, purity testing and medical responsibility. There is also no evidence that a patient in the documentary being sought personally brought pond water along. Important: the choice of phages depends on the proven bacterial strain – not on where the patient lives.',
          source: 'S1, S4, S8',
        },
      ],
    },
    {
      id: 'militaer',
      kicker: '02 · Military & centres',
      title: 'The military and international centres',
      paragraphs: [
        'The military connection is real – but it does not mean general approval for soldiers only. In both Belgium and Germany, individual treatments were carried out under special medical and legal conditions.',
      ],
      blocks: [
        {
          kind: 'callout',
          tone: 'info',
          title: 'Belgium · Queen Astrid Military Hospital (Brussels)',
          text: 'Since 2007 the hospital has used phages in selected cases. An evaluation published in 2019 documented 260 therapy requests between April 2013 and April 2018, from which 15 treatments resulted. The requests came predominantly from the Netherlands, Belgium and France; 2.3% of applicants were from Germany. Belgium established a special framework for patient-specific, so-called magistral phage preparations.',
          source: 'S2',
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Germany · Bundeswehr Hospital Berlin / PhagoFlow',
          text: 'The PhagoFlow project tested the individualised production and clinical use of phage preparations. The Federal Joint Committee documents the project funding and a decision of 20 June 2025. This is a research and care project – not general marketing authorisation.',
          source: 'S6, S14',
        },
        {
          kind: 'table',
          caption: 'Other known points of contact (as of 14 November 2026)',
          head: ['Location', 'Character of the treatment / service'],
          rows: [
            [
              'Poland, Wrocław · Hirszfeld Institute',
              'Phage Therapy Unit since 2005. Treatment under a protocol approved by a bioethics committee; case-by-case review. [S7]',
            ],
            [
              'Germany, Regensburg · Phage Center',
              'Phage matching, production and provision for individual compassionate use in cooperation with treating clinics. [S8]',
            ],
            [
              'Georgia, Tbilisi · Eliava tradition',
              'Historic centre of phage therapy; Georgia lies outside the EU. A documentary follows one patient’s journey there. [S10]',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Important for those affected',
          text: 'Availability depends on the diagnosis, the bacterial isolate, a matching phage, medical assessment and the legal framework. None of the institutions named guarantees treatment.',
        },
      ],
    },
    {
      id: 'forschung',
      kicker: '03 · Research',
      title: 'Research, chances of success and limits',
      paragraphs: [
        'A widely cited international study analysed 100 consecutive patient cases with several treated infections in total at 35 hospitals in 29 cities and twelve countries. The observation period ran from 1 January 2008 to 30 April 2022; the case series was coordinated by a Belgian consortium. The results were published in Nature Microbiology in 2024.',
      ],
      blocks: [
        {
          kind: 'stats',
          items: [
            {
              value: '77.2%',
              label: 'of the documented infections showed clinical improvement',
            },
            {
              value: '61.3%',
              label: 'of the documented infections no longer tested positive for the target pathogen',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'These numbers are not a general probability of cure',
          text: 'This was a retrospective observational study without a randomised control group. Phages were often used together with antibiotics; the authors emphasise the uncontrolled nature of the data. The case series reported 15 adverse events, including seven non-serious suspected adverse drug reactions. The percentages refer to documented infections, not to all patients.',
          source: 'S3',
        },
        {
          kind: 'list',
          title: 'Why is this not an approved standard treatment?',
          items: [
            'Phages often have to be selected for a specific bacterial strain; a universal preparation is frequently not enough.',
            'Efficacy, safety, production, quality and long-term observation require standardised data and controlled trials.',
            'Individually produced preparations fit only partly into classic procedures for industrially manufactured medicines.',
            'Economic and organisational hurdles may also slow development; however, a deliberate blockade in favour of the antibiotic industry is not documented.',
          ],
        },
        {
          kind: 'callout',
          tone: 'fact',
          title: 'What is new in 2026?',
          text: 'On 21 September 2026, Nature Medicine published an international consensus guideline on personalised phage therapy. It was developed under the leadership of the German Society for Infectious Diseases within the methodological framework of the AWMF and contains more than 60 recommendations on basic principles, infrastructure, production, quality control, application and research. The EMA had published a draft on quality requirements; its consultation ran from 23 October 2025 to 30 April 2026. Both are important standardisation steps, not blanket approval of all phage preparations.',
          source: 'S4–S5, S12',
        },
      ],
    },
    {
      id: 'dokumentation',
      kicker: '04 · Tracing the story',
      title: 'Which documentary could it have been?',
      paragraphs: [
        'The original broadcast has not yet been clearly identified. These four verifiable trails are particularly relevant:',
      ],
      blocks: [
        {
          kind: 'entries',
          title: 'Four verifiable trails',
          items: [
            {
              id: 'A',
              title: 'Deutschlandfunk – “Die Wiederentdeckung” (23 Dec 2018)',
              text: 'Very strong correspondence on the water: documented pond-water sampling with Christine Rohde, DSMZ Braunschweig. This is a radio piece, not a television documentary.',
              source: 'S1',
            },
            {
              id: 'B',
              title: 'ARD alpha – “Was ist gut an Viren?” (22 Nov 2022)',
              text: 'Report on a patient with cystic fibrosis and multidrug-resistant bacteria; the international search for phage treatments and the approval problem.',
              source: 'S9',
            },
            {
              id: 'C',
              title: 'ARTE Re: – “Hoffnung auf Heilung – Phagentherapie in Georgien” (2022)',
              text: 'A man from Germany travels to Tbilisi after a long-standing bacterial infection following knee surgery failed to respond to standard treatment.',
              source: 'S10',
            },
            {
              id: 'D',
              title: 'Dutch television documentaries (2017)',
              text: 'The specialist publication from the Brussels military hospital names the TV programmes “Bacteriofagen: een alternatief voor antibiotica?” (21 Mar 2017) and “Dokters van Morgen over bacteriën” (24 Oct 2017). Therapy requests increased afterwards.',
              source: 'S2',
            },
          ],
        },
        {
          kind: 'quote',
          text: 'It is very likely about bacteriophages. The pond-water scene and the military connection can each be documented independently. Whether both come from the same broadcast remains open.',
          attribution: 'Research assessment',
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Assessing the “special military approval”',
          text: 'The available literature describes individual compassionate-use treatments, magistral preparations and research projects. A blanket approval for the EU military alone, while excluding the civilian population, cannot be derived from it. Nor do the sources examined document a deliberate blockade motivated by the economic interests of the antibiotic industry.',
          source: 'S2, S4–S6, S11',
        },
      ],
    },
    {
      id: 'quellen',
      kicker: '05 · Sources',
      title: 'Sources and further links',
      paragraphs: [
        'The following scientific, official and journalistic sources were used for this report. All entries are clickable. Research date: 14 November 2026. The sources were checked for existence, metadata and the statement used as of that date.',
      ],
      blocks: [{ kind: 'sources', items: phagenSources }],
    },
  ],
  medicalNote:
    'For selected severe or difficult-to-treat bacterial infections, phage therapy is a research and individual-case procedure. Its use requires medical review, pathogen diagnostics and tested preparations. This report is for information only and is not a guide to self-treatment.',
};

export const phagenEntry: ReportageEntry = {
  id: 'bakteriophagen',
  priority: 100,
  publishedAt: '2026-11-14',
  accent: { primary: '#2fe3da', secondary: '#ff8a78', warm: '#ffc46b' },
  hero: {
    src: '/media/phagen/phagen-hero-1280.webp',
    srcSet:
      '/media/phagen/phagen-hero-640.webp 640w, /media/phagen/phagen-hero-960.webp 960w, /media/phagen/phagen-hero-1280.webp 1280w, /media/phagen/phagen-hero-1672.webp 1672w',
    sizes: '100vw',
    width: 1672,
    height: 941,
    ogImage: '/media/phagen/og-phagen.jpg',
  },
  sources: phagenSources,
  translations: {
    de: { status: 'published', content: phagenDeContent },
    en: { status: 'published', content: phagenEnContent },
  },
};

/** Convenience views for components and tests. */
export const phagenReportage = buildReportage(phagenEntry, 'de', phagenDeContent);
export const phagenReportageEn = buildReportage(phagenEntry, 'en', phagenEnContent);
