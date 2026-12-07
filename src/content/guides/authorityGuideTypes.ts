export interface AuthorityGuideFaq {
  question: string;
  answer: string;
}

export interface AuthorityGuideSection {
  heading: string;
  body: string;
  bullets?: string[];
  steps?: string[];
}

export interface AuthorityGuideRelated {
  label: string;
  href: string;
}

export interface AuthorityGuideContent {
  badge: string;
  heading: string;
  subhead: string;
  answerHeading: string;
  answerBody: string;
  sections: AuthorityGuideSection[];
  methodologyHeading: string;
  methodologyBody: string;
  faqs: AuthorityGuideFaq[];
  related: AuthorityGuideRelated[];
  primaryCta: string;
  primaryHref: string;
  breadcrumbName: string;
}
