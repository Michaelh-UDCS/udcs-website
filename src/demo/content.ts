import { siteConfig } from '../config/siteConfig';
import { aboutContent } from '../content/about';

export interface DemoNavLink {
  name: string;
  href: string;
}

export interface DemoPathCard {
  id: 'industrial' | 'small-business';
  trackLabel: string;
  title: string;
  subtitle: string;
  bullets: string[];
  linkLabel: string;
  linkHref: string;
  featured?: boolean;
}

export interface BomRow {
  item: string;
  spec: string;
  dimensions: string;
  qty: string;
}

export interface ProcurementEvent {
  time: string;
  title: string;
  detail: string;
  pill?: string;
  icon: 'ingest' | 'quote' | 'po' | 'erp';
}

export interface ErpKpi {
  label: string;
  value: string;
  progressPercent?: number;
  tone?: 'gold' | 'cream' | 'ok';
}

export interface TicketLine {
  mark: string;
  qty: string;
  description: string;
}

export interface ScheduleRow {
  skid: string;
  priority: string;
  due: string;
  load: string;
  status: string;
}

export interface DocStatusItem {
  label: string;
  status: string;
  archivedNote?: string;
  verified?: boolean;
}

export interface ThreeWayNode {
  title: string;
  meta: string;
}

export interface WorkflowModule {
  id: 'estimating' | 'erp' | 'procurement';
  index: string;
  title: string;
  summary: string;
}

export const demoContent = {
  brand: {
    name: siteConfig.brand.toUpperCase(),
    tagline: 'CONSULTING SERVICES LLC',
    legalName: siteConfig.businessName,
    location: `${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}`,
    email: siteConfig.email,
    phoneDisplay: siteConfig.phoneDisplay,
    formSubmitEndpoint: siteConfig.formSubmitEndpoint,
    thankYouUrl: `${siteConfig.domain}/thank-you`,
  },

  nav: {
    links: [
      { name: 'Operations', href: '#industrial' },
      { name: 'Websites', href: '#small-business' },
      { name: 'About Michael', href: '#founder' },
      { name: 'Savings', href: '#comparison' },
      { name: 'Proof', href: '#case-study' },
      { name: 'Talk to Us', href: '#contact' },
    ] as DemoNavLink[],
    ctaLabel: 'Book a Call',
    ctaHref: '#contact',
  },

  hero: {
    eyebrow: 'Universal Dynamic Consulting Services LLC • Lake Jackson, TX',
    headlineLine1: 'No more chaos and reacting.',
    headlineLine2: 'Plan the project start to finish—from day one.',
    headlineSub:
      'For industrial and B2B operators tired of firefighting—plain English, not agency fluff.',
    description:
      'Too many logins. Too many subscriptions. Spreadsheets, emails, buying portals, and job notes that never quite line up—so every week feels like catch-up. I help you plan the work up front, keep it organized, and stop living in reaction mode. You don’t need to become a tech person. That’s the gap I fill.',
    primaryCta: {
      label: 'See How It Helps',
      href: '#industrial',
    },
    secondaryCta: {
      label: 'Website (lighter track)',
      href: '#small-business',
    },
    proofChips: [
      'Industrial & B2B operators',
      'Plain English, not tech talk',
      'You learn to change & deploy it',
      'Support available if you want it',
    ],
    dossier: {
      header: 'BEFORE → AFTER',
      vesselTag: 'PLANNED FROM THE START',
      vesselSpecs: 'Scope → buy → track → ship—mapped before the scramble',
      telemetry: [
        { label: 'Reacting to fires', value: 'Way down', highlight: false },
        { label: 'Who owns it?', value: 'You do', highlight: false },
        { label: 'Monthly agency fee', value: '$0', highlight: true },
      ],
    },
  },

  paths: {
    badge: 'Operations first. Website when you need it.',
    heading: 'Who this is really for',
    subhead:
      'Deeper custom systems make sense when the operation can support them—manufacturers, industrial suppliers, contractors, and other B2B teams. Local storefronts usually need a simpler website track, not a full operations build.',
    cards: [
      {
        id: 'industrial',
        trackLabel: 'Primary • Industrial & B2B ops',
        title: 'Running a busy industrial or B2B operation',
        subtitle:
          'Stop scrambling mid-job. Get projects planned from start to finish at the beginning—so quotes, buys, tickets, and status aren’t a daily surprise.',
        bullets: [
          'Plan the whole job up front—not after things break',
          'Unified basics: Purchase Order, Vendor & Client Data, Document Control, Project Tracking, Security Screen',
          'Write and send a missed critical PO from your phone—even late at night',
          'Trained to extend it yourself—support available if you want it',
        ],
        linkLabel: 'See example workflows',
        linkHref: '#industrial',
        featured: true,
      },
      {
        id: 'small-business',
        trackLabel: 'Secondary • Website & local search',
        title: 'Need a website that gets found',
        subtitle:
          'A lighter engagement: own your site and show up on Google, Apple & Bing—without buying a full operations system you don’t need yet.',
        bullets: [
          'Clean website design you own—not rent',
          'Help showing up on Google, Apple & Bing',
          'Training so you can make simple updates',
          'Optional email and Texas business setup',
        ],
        linkLabel: 'See website options',
        linkHref: '#small-business',
        featured: false,
      },
    ] as DemoPathCard[],
  },

  workflowSuite: {
    badge: 'Real problems. Endless applications.',
    title: 'A few examples—not the whole catalog.',
    subtitle:
      'The ops system (your ERP) covers the basics to get organized and unified. The interactive samples below are just a taste—the same idea stretches to whatever still lives in spreadsheets today.',
    consoleLabel: 'SAMPLE WORKFLOWS (ANONYMIZED)',
    erpBasics: {
      eyebrow: 'What’s in the basics',
      heading: 'One system. Plan once—run the job without the scramble.',
      blurb:
        'Purchase orders, vendors & customers, documents, projects, and who can see what—so the plan is set at the start and your team isn’t reacting all week. You own it; I train you to build on it.',
      items: [
        {
          title: 'Purchase Order Screen',
          body: 'Create and track POs without retyping the same order into three places.',
        },
        {
          title: 'Vendor and Client Data Screen',
          body: 'One place for supplier and customer records your team actually trusts.',
        },
        {
          title: 'Document Control',
          body: 'Keep job packets, drawings, and paperwork tied to the right work.',
        },
        {
          title: 'Project Tracking',
          body: 'Map the project from start to finish early—then see what’s due, moving, or at risk.',
        },
        {
          title: 'Security Screen',
          body: 'Control who can view or change what, so the system stays clean as you grow.',
        },
        {
          title: 'And Much More',
          body: 'Start with the basics, then add workflows as your operation needs them.',
        },
      ],
    },
    modules: [
      {
        id: 'estimating',
        index: '01',
        title: 'Clean Parts and BOM Order Lists',
        summary:
          'Customer ask in → clear list out. Less hunting through emails and sticky notes for what was promised.',
      },
      {
        id: 'erp',
        index: '02',
        title: 'One board for the whole job',
        summary:
          'Plan the path start to finish, then watch what’s due, moving, and shipping—in one place—instead of reacting across spreadsheets and texts.',
      },
      {
        id: 'procurement',
        index: '03',
        title: 'Write & send a missed PO',
        summary:
          'Forgot a critical purchase order on a hot job? Write it and send it from your phone—couch, truck, or bed—without driving back to the office.',
      },
    ] as WorkflowModule[],

    estimatingPreview: {
      headerTitle: 'Customer request → JOB-418',
      headerBadge: 'List Ready',
      sourceLabel: 'From: customer quote package',
      extractedLabel: 'Parts list',
      statusPill: 'Ready to plan',
      rows: [
        {
          item: 'Shell Plate',
          spec: 'Carbon plate',
          dimensions: '0.750" x 96" x 240"',
          qty: 'Qty: 2',
        },
        {
          item: 'Elliptical Heads',
          spec: 'Carbon plate',
          dimensions: '60" OD',
          qty: 'Qty: 2',
        },
        {
          item: 'Nozzles N1–N4',
          spec: 'Pipe + flanges',
          dimensions: '6" assemblies',
          qty: 'Qty: 4',
        },
        {
          item: 'Skirt Support',
          spec: 'Structural plate',
          dimensions: '0.500" rolled',
          qty: 'Qty: 1',
        },
      ] as BomRow[],
      weightLabel: 'Approx. weight:',
      weightValue: '11,420 lbs',
      actionDefault: 'Send list to planning',
      actionCompiling: 'Sending…',
      actionReady: 'Ready for tickets ✓',
    },

    procurementPreview: {
      headerTitle: 'Real night • Missed PO fixed',
      liveLabel: 'Late · From phone',
      events: [
        {
          time: '11:42',
          title: 'Oh no—no PO',
          detail: 'Hot job still missing a purchase order on a long-lead part.',
          icon: 'ingest',
        },
        {
          time: '11:43',
          title: 'Details locked',
          detail: 'Part, quantity, and need-by date confirmed on the phone.',
          icon: 'quote',
        },
        {
          time: '11:44',
          title: 'PO sent',
          detail: 'Order went out through the buying system the shop already uses.',
          pill: 'Sent ✓',
          icon: 'po',
        },
        {
          time: '11:45',
          title: 'Back to sleep',
          detail: 'Job shows the commit and ETA. No drive to the office.',
          pill: 'Done ✓',
          icon: 'erp',
        },
      ] as ProcurementEvent[],
      footerLabel: 'Office trip:',
      footerValue: 'Skipped',
    },

    erpPreview: {
      headerTitle: 'JOB-418 • Live project board',
      headerBadge: 'Owner view',
      boardNote: 'Sample only — fake skids, dates, and sizes. No client names or real dollars.',
      kpis: [
        {
          label: 'Skids moving',
          value: '6 of 12',
          progressPercent: 50,
          tone: 'gold',
        },
        {
          label: 'Hours used',
          value: '280 / 450',
          tone: 'cream',
        },
        {
          label: 'Schedule',
          value: 'On track',
          tone: 'ok',
        },
      ] as ErpKpi[],
      scheduleRows: [
        { skid: 'SK-03', priority: 'P-01', due: 'Mon 12/15', load: 'Legal', status: 'Shipped' },
        { skid: 'SK-04', priority: 'P-01', due: 'Mon 12/15', load: 'Legal', status: 'Shipped' },
        { skid: 'SK-07', priority: 'P-02', due: 'Wed 12/17', load: 'Legal', status: 'Loading' },
        { skid: 'SK-08', priority: 'P-02', due: 'Thu 12/18', load: 'Permit', status: 'In paint' },
        { skid: 'SK-11', priority: 'P-03', due: 'Mon 12/22', load: 'Legal', status: 'In work' },
        { skid: 'SK-12', priority: 'P-03', due: 'Tue 12/23', load: 'Legal', status: 'Queued' },
      ] as ScheduleRow[],
      ticketTitle: 'DELIVERY TICKET #DT-418-SK07',
      ticketBadge: 'Checked ✓',
      ticketMeta: 'Skid SK-07 · Order 2 of 10 · Legal load (bolted)',
      ticketRoute: 'Shop yard → Job site bay',
      ticketNote: 'Loose plates strapped with this skid.',
      ticketLines: [
        { mark: 'A12B2', qty: '1', description: 'Beam — W16X67 (~32\'-6")' },
        { mark: 'A12B3', qty: '1', description: 'Beam — W16X67 (~32\'-6 1/2")' },
        { mark: 'A11B1', qty: '2', description: 'Cross Beam — W10X33 (9\'-2")' },
        { mark: 'A18C1', qty: '1', description: 'Column — W8X31 (4\'-0")' },
        { mark: 'A25P1', qty: '1', description: 'Web splice plate — PL1/2" x 8" x 9"' },
        { mark: 'A30T1', qty: '2', description: 'Column top plate — PL1" x 12" x 1\'-6"' },
      ] as TicketLine[],
      ticketTotal: '8 pieces · 6 lines · ~4,850 lbs',
      actionDefault: 'Mark skid shipped',
      actionDispatching: 'Updating…',
      actionReady: 'Skid SK-07 shipped ✓',
    },

    // Kept for possible later use; not shown in the 3-tab owner console.
    docControlPreview: {
      headerTitle: 'Job packet',
      headerBadge: 'JOB-418',
      statusItems: [
        {
          label: 'Drawings',
          status: 'Current rev active',
          archivedNote: 'Old rev filed',
        },
        {
          label: 'Material certs',
          status: 'On file ✓',
          verified: true,
        },
        {
          label: 'Procedures',
          status: 'Linked ✓',
          verified: true,
        },
        {
          label: 'Inspection',
          status: 'Cleared ✓',
          verified: true,
        },
      ] as DocStatusItem[],
      flowTitle: 'Invoice check',
      flowNodes: [
        { title: 'PO', meta: '$14,820.00' },
        { title: 'Packing slip', meta: '#PS-9012' },
        { title: 'Invoice', meta: '#INV-4410' },
      ] as ThreeWayNode[],
      statusBadge: 'Numbers match',
      statusMeta: 'Ready for accounting',
    },
  },

  founder: {
    badge: 'Who you’re talking to',
    heading: 'I’ve lived industrial ops chaos. I help you replace reacting with a plan.',
    founderName: aboutContent.founderName,
    founderTitle: aboutContent.founderTitle,
    founderBio: aboutContent.founderBio,
    linkedinUrl: siteConfig.social.linkedin,
    ownershipEyebrow: 'Own it. Change it. Deploy it—without waiting on me.',
    ownershipHeadline:
      'I build the workflow or ops system in your accounts, then teach you how to make more changes and push them live yourself. You shouldn’t need to call me for every tweak. Support is there if you want it.',
    steps: [
      {
        num: '01',
        title: 'We start with your mess',
        body: 'Which tools you already pay for, what’s still manual, and where work gets stuck. No lecture. No stack of buzzwords.',
      },
      {
        num: '02',
        title: 'You own the system',
        body: 'Boards, tickets, buying, and follow-up live in your environment—not locked inside my company. It’s your ERP or workflow to keep and grow.',
      },
      {
        num: '03',
        title: 'I train you to build on it',
        body: 'Plain-English training so your team can edit, extend, and deploy updates without calling me every time. Prefer a hand later? Support is available—optional, not a hostage retainer.',
      },
    ],
  },

  smallBusiness: {
    badge: 'Lighter track • Website & local search',
    heading: 'Not every business needs a full operations system',
    subhead:
      'Local service and retail businesses often need a clean website they own and help getting found on Google, Apple & Bing—not a custom ops build. Deeper systems pay off for industrial and B2B teams with real volume.',
    cards: [
      {
        title: 'A website you own',
        body: 'Looks premium, loads fast, lives in your accounts. You’re trained to update and publish yourself—support is optional when you want it.',
      },
      {
        title: 'Show up on the Big 3',
        body: 'Help getting found where people look nearby—Google, Apple, and Bing—with your name and phone staying consistent.',
      },
      {
        title: 'Email & Texas basics',
        body: 'Optional @yourcompany.com email, payments when you need them, and LLC / EIN / bid registration if you’re launching.',
      },
    ],
  },

  scoping: {
    badge: 'Talk with Michael',
    heading: 'Tell me where it’s breaking down.',
    subhead:
      'Industrial or B2B team buried in tools and manual work? Start there. Website-only is fine too if that’s the real need. Lake Jackson, TX.',
    inquiryOptions: [
      'Industrial / B2B operations chaos',
      'Ops system / ERP basics (PO, vendors, projects…)',
      'Job boards, tickets & handoffs',
      'Missed POs & buying gaps',
      'Website we own (lighter track)',
      'Get found on Google, Apple & Bing',
      'Texas business setup',
      'Not sure—just want a conversation',
    ],
    submitLabel: 'Send message',
  },
} as const;
