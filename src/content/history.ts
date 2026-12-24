export interface Milestone {
  year: string;
  title: string;
  body: string;
  /** true = shown in grey, text still to be supplied */
  pending?: boolean;
}

// Company history on the About page.
// To add a milestone, copy a line and change the year, title and body. SHOW_HISTORY = false hides the section.
export const SHOW_HISTORY = true;

export const history: Milestone[] = [
  { year: '2011', title: 'Company founded', body: 'Beginning of the Minhas Metals business.' },
  { year: '2018', title: 'Incorporated as a private limited company', body: 'The business is incorporated as Minhas Metals Pvt. Ltd.' },
  { year: 'Today', title: 'An integrated foundry', body: 'Melting, moulding, testing and machining at a 30,000 sq ft works in Dera Bassi, Punjab, serving five industries.' },
];
