import type { StaticRouteKey } from '../routes';

/** Text may contain inline emphasis, internal routes or external links. */
export type RichTextSegment =
  | string
  | { strong: string }
  | { internal: StaticRouteKey; linkLabel: string }
  | { external: string; linkLabel: string };

export type RichText = RichTextSegment[];

export interface HomeExplainer {
  title: string;
  text: string;
  target: string;
}

export interface AboutPrinciple {
  title: string;
  text: string;
}

export interface Messages {
  brand: {
    claim: string;
    claimShort: string;
    issue: string;
  };
  common: {
    siteName: string;
    skipToContent: string;
    home: string;
    menuOpen: string;
    menuClose: string;
    mainNavigation: string;
    mobileNavigation: string;
    languageSwitch: string;
    german: string;
    english: string;
    currentLanguage: string;
    readingTime: string;
    sources: string;
    source: string;
    openOriginalSource: string;
    allReportages: string;
    close: string;
    all: string;
    planned: string;
    published: string;
    titleStory: string;
    inPreparation: string;
    research: string;
    imageCredit: string;
    scrollToExplore: string;
    sourceCode: string;
    license: string;
  };
  header: {
    nav: {
      home: string;
      archive: string;
      research: string;
      about: string;
    };
    titleStory: string;
    mobileTitleStory: string;
    mobileNote: string;
  };
  footer: {
    description: string;
    magazine: string;
    titleStory: string;
    transparency: string;
    legal: string;
    home: string;
    allReportages: string;
    about: string;
    bacteriophages: string;
    research: string;
    sources: string;
    imageCredits: string;
    medicalNote: string;
    sourceCode: string;
    license: string;
    imprint: string;
    privacy: string;
    tagline: string;
    disclaimer: string;
  };
  home: {
    discoverReportage: string;
    howDoesItWork: string;
    factsAria: string;
    factsSource: string;
    positioningKicker: string;
    positioningTitleLead: string;
    positioningTitleAccent: string;
    positioningText: string;
    allReportages: string;
    howWeWork: string;
    trustIndependenceTitle: string;
    trustIndependenceText: string;
    trustSourcesTitle: string;
    trustSourcesText: string;
    trustTransparencyTitle: string;
    trustTransparencyText: string;
    explainerKicker: string;
    explainerTitle: string;
    allBackground: string;
    explainers: HomeExplainer[];
    more: string;
    archiveKicker: string;
    archiveTitle: string;
    archiveNote: string;
    archiveOpen: string;
    readTitleStory: string;
    inPreparation: string;
    planned: string;
    trustKicker: string;
    trustTitle: string;
    trustNote: string;
    trustSourceLabel: string;
    trustSourceText: string;
    trustResearchLabel: string;
    trustResearchStrong: string;
    trustResearchText: string;
    trustImageLabel: string;
    trustImageStrong: string;
    trustImageText: string;
    closingKicker: string;
    closingTitleLead: string;
    closingTitleAccent: string;
    closingText: string;
  };
  archive: {
    kicker: string;
    title: string;
    intro: string;
    archiveKicker: string;
    headingSingular: string;
    headingPlural: string;
    note: string;
    readReportage: string;
    inPreparation: string;
    planned: string;
  };
  about: {
    kicker: string;
    titleLead: string;
    titleAccent: string;
    intro: string;
    whyKicker: string;
    whyTitle: string;
    whyParagraphs: string[];
    workKicker: string;
    workTitle: string;
    principles: AboutPrinciple[];
    transparencyKicker: string;
    transparencyTitle: string;
    transparencyText: string;
    transparencyFine: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaButton: string;
    back: string;
  };
  reportage: {
    articleAria: string;
    medicalNoteTitle: string;
    articleFooterResearch: string;
    articleFooterText: string;
    breadcrumbs: string;
    breadcrumbHome: string;
    breadcrumbReportages: string;
    articleInfo: string;
    sourceBased: string;
    topics: string;
    relatedKicker: string;
    relatedTitle: string;
    relatedPublished: string;
    relatedUpcoming: string;
    relatedRead: string;
  };
  notFound: {
    kicker: string;
    title: string;
    text: string;
    home: string;
    read: string;
  };
  article: {
    tocAria: string;
    tocLabel: string;
    backToTop: string;
    sourcePrefix: string;
    openOriginalSource: string;
  };
  story: {
    articleAria: string;
    medicalNoteTitle: string;
    footerResearch: string;
    footerText: string;
    allReportages: string;
    navAria: string;
    navLabel: string;
    sourcesLink: string;
    mobileStatus: string;
    mobileChoose: string;
    dialogTitle: string;
    dialogAria: string;
    dialogClose: string;
    sourceChipsLabel: string;
    sourceChipAria: string;
    sourcesKicker: string;
    sourcesTitle: string;
    sourcesIntro: string;
    openOriginalSource: string;
    phageSvgTitle: string;
    phageStageLabel: string;
    phageStepLabel: string;
    phageBack: string;
    phageNext: string;
    phageStepsAria: string;
    phageStepAria: string;
    glossaryTitle: string;
    glossaryTrigger: string;
    glossaryCapsid: string;
    glossaryCapsidText: string;
    glossaryTailFibres: string;
    glossaryTailFibresText: string;
    glossaryLytic: string;
    glossaryLyticText: string;
    glossarySpecific: string;
    glossarySpecificText: string;
    glossaryDialogClose: string;
    processWarningTitle: string;
    timelineRailAria: string;
    timelineNote: string;
    evidenceLimitsTitle: string;
    evidenceGlossaryTitle: string;
    evidenceGlossaryTrigger: string;
    evidenceRetrospective: string;
    evidenceRetrospectiveText: string;
    evidenceObservational: string;
    evidenceObservationalText: string;
    evidenceRandomised: string;
    evidenceRandomisedText: string;
    evidenceNote: string;
    institutionsFilterAria: string;
    institutionsAll: string;
    institutionsCountSingular: string;
    institutionsCountPlural: string;
    institutionsAllSuffix: string;
    institutionsCategorySuffix: string;
    institutionsCategoriesAria: string;
    institutionsOffer: string;
    institutionsCaveatTitle: string;
    factcheckOpenAll: string;
    factcheckCloseAll: string;
  };
  share: {
    kicker: string;
    title: string;
    share: string;
    copyLink: string;
    email: string;
    copied: string;
    copyFailed: string;
    shared: string;
    note: string;
  };
  legal: {
    kicker: string;
    draftTitle: string;
    draftBody: string;
    fieldOperator: string;
    fieldAddress: string;
    fieldEmail: string;
    fieldName: string;
    fieldSameAddress: string;
    fieldHosting: string;
    placeholder: string;
    updatedLabel: string;
    translationNotice?: string;
    imprint: {
      title: string;
      intro: string;
      providerHeading: string;
      responsibleHeading: string;
      responsibleIntro: string;
      imagesHeading: string;
      images: RichText;
    };
    privacy: {
      title: string;
      intro: string;
      responsibleHeading: string;
      responsiblePostal: RichText;
      hostingHeading: string;
      hostingIntro: RichText;
      hostingNotes: RichText[];
      cookiesHeading: string;
      cookiesText: string;
      fontsHeading: string;
      fontsText: string;
      rightsHeading: string;
      rightsText: string;
      rightsContact: string;
    };
    credits: {
      title: string;
      intro: string;
      storyHeading: string;
      storyTexts: RichText[];
      storyFiles: RichText;
      referencesHeading: string;
      referencesText: RichText;
      principleHeading: string;
      principleText: string;
    };
  };
  seo: {
    home: { title: string; description: string };
    archive: { title: string; description: string };
    about: { title: string; description: string };
    imprint: { title: string; description: string };
    privacy: { title: string; description: string };
    credits: { title: string; description: string };
    notFound: { title: string; description: string };
    reportageNotFound: { title: string; description: string };
  };
  tour: {
    "01a.banner.expanded": string;
    "01a.banner.collapsed": string;
  };
  dashboard: {
    demoMode: string;
  };
}
