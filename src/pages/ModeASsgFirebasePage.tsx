import React from 'react';
import { AuthorityGuidePage } from './AuthorityGuidePage';
import { modeASsgFirebaseContent } from '../content/guides/modeASsgFirebase';

const PAGE_PATH = '/guides/mode-a-ssg-firebase-hosting';

export const ModeASsgFirebasePage: React.FC = () => (
  <AuthorityGuidePage path={PAGE_PATH} content={modeASsgFirebaseContent} />
);
