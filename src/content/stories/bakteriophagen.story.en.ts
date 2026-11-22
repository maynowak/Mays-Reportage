import { phagenEnContent, phagenSources } from '../bakteriophagen';
import type { Story } from '../../story/types';

/**
 * English translation of the interactive title story. Chapter and item IDs are
 * intentionally identical to the German story so that deep links such as
 * `/en/reportages/bacteriophages#forschung` remain stable when switching language.
 */
export const phagenStoryEn: Story = {
  slug: 'bacteriophages',
  title: 'BACTERIA CAN BE FOUGHT.',
  chapters: [
    {
      kind: 'intro',
      sourceIds: ['S1', 'S3', 'S4', 'S8'],
      id: 'bedrohung',
      navLabel: 'Threat',
      question: 'What if nature already knows an answer?',
      kicker: '01 · The invisible threat',
      title: 'When antibiotics stop working',
      lead: 'This story does not begin with a wonder drug, but with an open question: what can be done when bacterial infections no longer respond to standard treatment?',
      paragraphs: [
        'Antibiotics are among the most important tools of modern medicine. The discovery of penicillin was a turning point – but bacteria can develop resistance, and the former wonder weapon grows blunt. This is exactly the situation described in the Deutschlandfunk reportage “Die Wiederentdeckung”.',
        'For bacterial infections that do not respond to standard treatments, researchers and clinics are looking for alternatives. One of them is phage therapy. It is not a finished standard product, but a research and individual-case procedure that requires medical review and matching phages.',
        'This reportage follows the trail: from the idea and the environmental sample to the centres working with bacteriophages today – and to the question of what research can actually prove.',
      ],
      pullquote: {
        text: 'Humankind’s victory over bacteria does not last.',
        attribution: 'Deutschlandfunk, 23 Dec 2018 · Source S1 · translated from German',
      },
    },
    {
      kind: 'phage-cycle',
      id: 'biologie',
      navLabel: 'Bacteria eaters',
      question: 'A virus that attacks bacteria – how does that work?',
      kicker: '02 · The bacteria eaters',
      title: 'How a phage attacks a bacterium',
      lead: 'Bacteriophages are viruses that infect bacteria. The lytic cycle can be explained in five stages – scientifically simplified and schematic.',
      stages: [
        {
          title: 'Approach',
          short: 'The phage encounters a suitable bacterium.',
          detail:
            'Bacteriophages are highly specific. They do not attach to arbitrary cells, but to suitable bacterial species or even individual strains.',
          sourceIds: ['S1'],
        },
        {
          title: 'Attachment',
          short: 'The phage attaches to the bacterial surface.',
          detail:
            'The phage fibres recognise structures on the bacterial envelope. If the phage does not match the pathogen, the cycle does not start.',
          sourceIds: ['S1', 'S4'],
        },
        {
          title: 'Genetic material',
          short: 'The phage genetic material enters the bacterial cell.',
          detail:
            'After attachment, the phage’s genetic material can enter the bacterium. The cell is then repurposed for phage replication.',
          sourceIds: ['S1', 'S4'],
        },
        {
          title: 'Replication',
          short: 'New phage components are produced.',
          detail:
            'Inside the bacterium, components of new phages are produced and assembled. The bacterial cell no longer produces its own proteins.',
          sourceIds: ['S1', 'S4'],
        },
        {
          title: 'Bursting',
          short: 'With lytic phages, the bacterial cell bursts.',
          detail:
            'Lytic phages destroy the host cell and release new phages. Not all phages behave this way; this illustration shows the lytic cycle.',
          sourceIds: ['S1', 'S4'],
        },
      ],
      caption:
        'Schematic illustration, scientifically simplified. Not a microscope image. The illustration shows a lytic cycle.',
    },
    {
      kind: 'process',
      id: 'teichwasser',
      navLabel: 'Pond water',
      question: 'A drop of water. Millions of invisible possibilities.',
      kicker: '03 · The trail in the pond water',
      title: 'From water sample to tested preparation',
      lead: 'The Deutschlandfunk reportage shows how phages are obtained from an environmental sample. Five steps lead from the sample to medical quality control – in between lies controlled laboratory work.',
      steps: [
        {
          title: 'Environmental sample',
          text:
            'Microbiologist Dr Christine Rohde and a reporter take pond water on an institute site of the DSMZ in Braunschweig in order to isolate new phages.',
          sourceIds: ['S1'],
        },
        {
          title: 'Laboratory analysis',
          text:
            'The samples are processed in the laboratory. Phages can be isolated from ponds, rivers, wastewater treatment plants and clinical wastewater.',
          sourceIds: ['S1'],
        },
        {
          title: 'Phage identification',
          text:
            'Specialist laboratories test which phages attack the specific bacterial strain. The proven pathogen is decisive, not where the patient lives.',
          sourceIds: ['S1', 'S4', 'S8'],
        },
        {
          title: 'Efficacy testing',
          text:
            'A phage bank or specialist laboratory tests activity against the bacterial isolate. Only matching phages are considered for further processing.',
          sourceIds: ['S8', 'S4'],
        },
        {
          title: 'Medical quality control',
          text:
            'Suitable phages are propagated, purified and characterised under quality control. Production and use remain a medical responsibility.',
          sourceIds: ['S4', 'S8'],
        },
      ],
      warning:
        'A water sample is not a medicine. A matching phage is selected under controlled laboratory conditions. This page does not provide instructions for cultivation or medical self-treatment.',
      warningSourceIds: ['S1', 'S4', 'S8'],
    },
    {
      kind: 'timeline',
      id: 'militaer',
      navLabel: 'Europe & military',
      question: 'Why is a military hospital researching this of all places?',
      kicker: '04 · Europe and military medicine',
      title: 'A history in stations',
      lead: 'The military connection is real – but it does not mean general approval for soldiers only. The timeline follows the documented stations of European phage research.',
      events: [
        {
          id: 'timeline-frueh',
          date: 'Early 20th century',
          title: 'Phage research and its displacement',
          text:
            'Bacteriophages are discovered and tested in medicine. In the West, phage therapy is largely abandoned around the 1940s; in Eastern Europe and the former Soviet Union it survives, with the Eliava Institute in Tbilisi as its centre.',
          tag: 'Research',
          sourceIds: ['S2', 'S7'],
        },
        {
          id: 'timeline-wroclaw',
          date: '2005',
          title: 'Phage Therapy Unit in Wrocław',
          text:
            'The Hirszfeld Institute opens its own Phage Therapy Unit. Treatments follow a protocol approved by a bioethics committee and are reviewed case by case.',
          tag: 'Europe',
          sourceIds: ['S7'],
        },
        {
          id: 'timeline-bruessel',
          date: '2007',
          title: 'Queen Astrid Military Hospital, Brussels',
          text:
            'The Belgian military hospital begins using phages in selected cases. The basis is individual compassionate use, not general approval.',
          tag: 'Military',
          sourceIds: ['S2'],
        },
        {
          id: 'timeline-anfragen',
          date: '2013–2018',
          title: '260 therapy requests in Belgium',
          text:
            'The Brussels hospital documents 260 requests, from which 15 treatments result. The requests come predominantly from the Netherlands, Belgium and France; 2.3% are from Germany.',
          tag: 'Military',
          sourceIds: ['S2'],
        },
        {
          id: 'timeline-publikation',
          date: '2019',
          title: 'Analysis of the Brussels requests',
          text:
            'Djebara et al. publish the analysis of the 260 requests and 15 treatments in the journal Viruses.',
          tag: 'Publication',
          sourceIds: ['S2'],
        },
        {
          id: 'timeline-studie',
          date: '2024',
          title: '100 consecutive cases',
          text:
            'An international case series analyses 100 consecutive patient cases from 35 clinics in twelve countries. The data are retrospective and uncontrolled.',
          tag: 'Research',
          sourceIds: ['S3'],
        },
        {
          id: 'timeline-phagoflow',
          date: '20 Jun 2025',
          title: 'Decision on PhagoFlow',
          text:
            'The Federal Joint Committee documents the decision on the PhagoFlow project at the Bundeswehr Hospital Berlin. It is a research and care project, not a marketing authorisation.',
          tag: 'Germany',
          sourceIds: ['S6', 'S14'],
        },
        {
          id: 'timeline-ema',
          date: '23 Oct 2025–30 Apr 2026',
          title: 'EMA consultation on quality requirements',
          text:
            'The European Medicines Agency consults on a draft guideline on quality requirements for phage medicinal products. The draft is not an approved medicine.',
          tag: 'Regulation',
          sourceIds: ['S5'],
        },
        {
          id: 'timeline-leitlinie',
          date: '21 Sep 2026',
          title: 'International consensus guideline',
          text:
            'Nature Medicine publishes a consensus-based guideline on personalised phage therapy with more than 60 recommendations. It is a standardisation step, not blanket approval.',
          tag: 'Regulation',
          sourceIds: ['S4', 'S12'],
        },
      ],
    },
    {
      kind: 'evidence',
      id: 'forschung',
      navLabel: 'Science',
      question: 'What do the studies really say?',
      kicker: '05 · What does science say?',
      title: 'Two numbers and their limits',
      lead: 'The widely cited case series from 2024 names two percentages. Both refer to documented infections – not to the probability that a person will be cured.',
      metrics: [
        {
          id: 'metric-improvement',
          display: '77.2%',
          value: 77.2,
          label: 'clinical improvement',
          denominator: 'of the documented infections',
          caveat: 'Not a probability of cure for any individual.',
          sourceIds: ['S3'],
        },
        {
          id: 'metric-eradication',
          display: '61.3%',
          value: 61.3,
          label: 'pathogen no longer detectable',
          denominator: 'of the documented infections',
          caveat: 'No evidence of permanent eradication in every affected person.',
          sourceIds: ['S3'],
        },
      ],
      limitations: [
        'Retrospective observational study without a randomised control group.',
        '100 consecutive cases from 35 clinics in twelve countries, observation period 2008–2022.',
        'Phages were often used together with antibiotics; eradication was less frequent without antibiotics.',
        'The authors emphasise the uncontrolled nature of the data; causality cannot be derived from them.',
      ],
      adverse: {
        title: 'Documented adverse events',
        text:
          'The case series reported 15 adverse events, including seven non-serious suspected adverse drug reactions. These figures do not replace an individual risk assessment.',
        sourceIds: ['S3'],
      },
    },
    {
      kind: 'institutions',
      id: 'zentren',
      navLabel: 'Centres',
      question: 'Where does research end – and where does treatment begin?',
      kicker: '06 · Where is research done and treatment offered?',
      title: 'Research, study, compassionate use, service',
      lead: 'Not every institution that researches phages also treats patients. The following cards distinguish research, clinical research, individual compassionate use and services that are actually available.',
      categories: [
        {
          id: 'forschung',
          label: 'Research institutions',
          description: 'Isolate, characterise and test phages – this does not automatically lead to treatment.',
        },
        {
          id: 'studien',
          label: 'Clinical research',
          description: 'Case series and research projects. They are not regular approval and do not create a right to treatment.',
        },
        {
          id: 'heilversuche',
          label: 'Individual compassionate use',
          description: 'Treatment after medical review and with a matching phage – case by case, without guarantee.',
        },
        {
          id: 'angebote',
          label: 'Available services',
          description: 'According to the sources, only with case-by-case review; availability and the legal framework may change.',
        },
      ],
      places: [
        {
          id: 'place-dsmz',
          name: 'DSMZ Braunschweig',
          location: 'Germany',
          categories: ['forschung'],
          type: 'Research environment',
          text:
            'The German Collection of Microorganisms and Cell Cultures is the setting of the pond-water sampling and the isolation of new phages in the reportage. The source does not describe treatment of patients.',
          offer: 'No treatment offer named in the source.',
          sourceIds: ['S1'],
        },
        {
          id: 'place-regensburg',
          name: 'Phage Center Regensburg',
          location: 'Germany',
          categories: ['forschung', 'heilversuche', 'angebote'],
          type: 'Research and compassionate use',
          text:
            'The centre carries out phage matching, production and quality control. Phage preparations are provided as part of individual compassionate use in cooperation with treating clinics.',
          offer: 'Individual compassionate use after a medical request; no general guarantee of treatment.',
          sourceIds: ['S8'],
        },
        {
          id: 'place-wroclaw',
          name: 'Hirszfeld Institute, Phage Therapy Unit',
          location: 'Wrocław, Poland',
          categories: ['forschung', 'heilversuche', 'angebote'],
          type: 'Research and case-by-case treatment',
          text:
            'The unit, opened in 2005, treats patients under a protocol approved by a bioethics committee and reviews every case individually. The institute has researched bacteriophages for decades.',
          offer: 'Case-by-case review; no guarantee of admission or treatment.',
          sourceIds: ['S7'],
        },
        {
          id: 'place-eliava',
          name: 'Eliava Institute',
          location: 'Tbilisi, Georgia',
          categories: ['forschung'],
          type: 'Historic research centre',
          text:
            'Tbilisi is regarded as a historic centre of phage therapy. Georgia lies outside the EU; the ARTE reportage follows one patient’s journey there.',
          offer: 'Outside the EU regulatory framework; no blanket promise of treatment.',
          sourceIds: ['S2', 'S10'],
        },
        {
          id: 'place-bruessel',
          name: 'Queen Astrid Military Hospital',
          location: 'Brussels, Belgium',
          categories: ['heilversuche', 'angebote'],
          type: 'Military hospital',
          text:
            'Since 2007 phages have been used in selected cases. Between 2013 and 2018, 260 requests were received, 15 of which led to treatment.',
          offer: 'Individual cases; no general approval for soldiers only.',
          sourceIds: ['S2'],
        },
        {
          id: 'place-studie',
          name: 'Belgian phage consortium',
          location: 'Belgium / international',
          categories: ['studien'],
          type: 'Retrospective case series',
          text:
            'The evaluation published in 2024 covers 100 consecutive cases from 35 clinics in twelve countries. It describes outcomes but does not recruit new patients.',
          offer: 'No treatment offer; scientific evaluation.',
          sourceIds: ['S3'],
        },
        {
          id: 'place-phagoflow',
          name: 'PhagoFlow · Bundeswehr Hospital Berlin',
          location: 'Berlin, Germany',
          categories: ['studien'],
          type: 'Research and care project',
          text:
            'PhagoFlow tested the individualised production and clinical use of phage preparations. The G-BA documents the funding and a decision of 20 June 2025.',
          offer: 'Research and care project; no general marketing authorisation.',
          sourceIds: ['S6', 'S14'],
        },
      ],
      caveat:
        'None of the institutions named guarantees treatment. Availability depends on diagnosis, bacterial isolate, a matching phage, medical assessment and the legal framework. This overview does not replace individual medical advice.',
    },
    {
      kind: 'factcheck',
      id: 'faktencheck',
      navLabel: 'Fact check',
      question: 'What is actually true?',
      kicker: '07 · Fact check',
      title: 'Six questions, six answers',
      lead: 'Short answers to common assumptions – each with a traceable source reference. The answers are not treatment recommendations.',
      items: [
        {
          id: 'fact-worms',
          question: 'Are bacteriophages worms?',
          answer:
            'No. Bacteriophages are viruses that infect bacteria. They attach to suitable bacteria and can multiply inside their cells.',
          sourceIds: ['S1'],
        },
        {
          id: 'fact-pond',
          question: 'Do phages occur in pond water?',
          answer:
            'Yes. Phages can be isolated from ponds, rivers, wastewater treatment plants and clinical wastewater. Pond water itself is not a medicine and must not be used as a therapy.',
          sourceIds: ['S1'],
        },
        {
          id: 'fact-resistant',
          question: 'Can phages attack antibiotic-resistant bacteria?',
          answer:
            'Phages act specifically against particular bacterial species or strains and can also hit pathogens that no longer respond to antibiotics. Whether a specific phage matches a specific pathogen must be tested in the laboratory.',
          sourceIds: ['S1', 'S3', 'S4'],
        },
        {
          id: 'fact-approved',
          question: 'Is phage therapy generally approved?',
          answer:
            'No. In the EU it is not an approved standard procedure. Treatments take place as individual compassionate use or within research; the EMA consulted on quality requirements, and a consensus guideline was published in 2026.',
          sourceIds: ['S4', 'S5', 'S8', 'S9'],
        },
        {
          id: 'fact-military',
          question: 'Is it used exclusively by the military?',
          answer:
            'No. Military hospitals were important stations, but civilian institutions in Wrocław and Regensburg and international case series also work on phage therapy. A blanket special approval for the military alone cannot be derived from the sources.',
          sourceIds: ['S2', 'S7', 'S8'],
        },
        {
          id: 'fact-replace',
          question: 'Can phages replace antibiotics completely?',
          answer:
            'There is no evidence for that. In the case series, phages were often used together with antibiotics; eradication was less frequent without antibiotics. Personalised selection and combination remain the subject of research and guidelines.',
          sourceIds: ['S3', 'S4'],
        },
      ],
      note:
        'These answers summarise the state of the reviewed sources. They are not a recommendation for self-treatment and do not replace medical advice.',
    },
  ],
  sources: phagenSources,
  medicalNote: phagenEnContent.medicalNote,
};
