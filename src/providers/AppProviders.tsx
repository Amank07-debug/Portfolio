import { type ReactNode } from 'react';
import { ScrollProvider } from './ScrollProvider';

export const AppProviders = ({ children }: { children: ReactNode }) => <ScrollProvider>{children}</ScrollProvider>;
