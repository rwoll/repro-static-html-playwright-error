import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';


export const generateMarkup = (jsx: ReactNode): string => renderToStaticMarkup(jsx); 