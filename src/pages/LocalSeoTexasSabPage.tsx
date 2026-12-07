import React from 'react';
import { AuthorityGuidePage } from './AuthorityGuidePage';
import { localSeoTexasSabContent } from '../content/guides/localSeoTexasSab';

const PAGE_PATH = '/guides/local-seo-texas-service-area';

export const LocalSeoTexasSabPage: React.FC = () => (
  <AuthorityGuidePage path={PAGE_PATH} content={localSeoTexasSabContent} />
);
