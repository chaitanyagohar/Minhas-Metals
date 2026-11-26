export interface GradeFamily {
  family: string;
  standard?: string;
  grades: string[];
  note?: string;
}

export interface ProcessChapter {
  id: string;
  step: string;
  title: string;
  body: string;
  media: string;
}

export const infrastructure = [
  { name: 'Induction melting', spec: '350 kW Electrotherm induction furnace with twin crucibles of 500 kg and 300 kg' },
  { name: 'Machine moulding', spec: 'Darpa 450-CD 920, moulding box 800 × 650 × 700 mm' },
  { name: 'Sand preparation', spec: 'Automatic sand plant with a 100-ton hopper' },
  { name: 'Hand moulding', spec: 'Single-piece castings up to 450 kg' },
  { name: 'Heat treatment', spec: 'In-house GCF heat treatment plant' },
  { name: 'Shot blasting', spec: 'Tumbler-type shot blasting' },
  { name: 'Machining', spec: 'Machine shop with CNC turning centre' },
  { name: 'Laser cutting', spec: '6 kW fibre laser cutting machine' },
];

export const ferrous: GradeFamily[] = [
  { family: 'Grey cast iron', standard: 'IS 210', grades: ['FG 150', 'FG 200', 'FG 260', 'FG 260 A', 'FG 300', 'FG 350'] },
  { family: 'SG iron (ductile)', standard: 'IS 1865', grades: ['SG 400/15', 'SG 400/18', 'SG 450/10', 'SG 500/7', 'SG 600/3'] },
  { family: 'Mild and alloy steel', grades: ['IS 1030', '20MnCr5', '25CrMo4', 'EN-8', 'EN-15'], note: 'And more grades to drawing' },
];

export const nonFerrous: GradeFamily[] = [
  { family: 'Aluminium alloys', grades: ['Al-Si', 'Al-Si-Mg', 'Al-Si-Cu'], note: 'Other grades poured to order against a drawing' },
  { family: 'Brass', grades: ['Grades to drawing'] },
];

export const tolerance = { standard: 'ISO 8062-3', range: 'CT11–CT13' };

export const qualityChecks = [
  {
    name: 'Spectro analysis',
    checks: 'Chemistry',
    detail: 'Every heat is analysed on the spectrometer before the ladle moves. If the chemistry is out, it is corrected in the furnace.',
  },
  {
    name: 'Microstructure review',
    checks: 'Grain integrity',
    detail: 'Samples are reviewed under the microscope to confirm grain integrity.',
  },
  {
    name: 'Brinell hardness',
    checks: 'Mechanical conformance',
    detail: 'Hardness is tested to confirm mechanical conformance before castings leave the floor.',
  },
];

export const processChapters: ProcessChapter[] = [
  { id: 'melt', step: 'Melt', title: 'Melted by induction', body: 'Our 350 kW Electrotherm induction furnace works with twin crucibles of 500 kg and 300 kg.', media: 'furnace charging and tapping, molten metal close-up' },
  { id: 'test', step: 'Test', title: 'Checked before the ladle moves', body: 'Every heat is analysed on the spectrometer. If the chemistry is out, it is corrected in the furnace, never after the pour.', media: 'spectrometer test and readout' },
  { id: 'mould', step: 'Mould', title: 'Moulded by machine or by hand', body: 'A Darpa 450-CD 920 machine moulding line with an 800 × 650 × 700 mm box handles repeat orders. The hand moulding floor takes single pieces up to 450 kg.', media: 'machine moulding line cycle' },
  { id: 'sand', step: 'Sand', title: 'Sand prepared automatically', body: 'An automatic sand plant with a 100-ton hopper feeds the line and gives steady output on repeat orders.', media: 'automatic sand plant' },
  { id: 'treat', step: 'Treat', title: 'Heat treated in-house', body: 'Our GCF heat treatment plant sits inside the same boundary wall, so the part never leaves our control.', media: 'heat treatment plant' },
  { id: 'blast', step: 'Blast', title: 'Shot-blasted and fettled', body: 'Castings leave the foundry shot-blasted in our tumbler and fettled.', media: 'tumbler shot blasting and fettling' },
  { id: 'machine', step: 'Machine', title: 'Machined where the drawing calls for it', body: 'Our machine shop and CNC turning centre finish castings when your drawing calls for machining.', media: 'CNC turning centre cutting a casting' },
  { id: 'cut', step: 'Cut', title: 'Cut and fabricated', body: 'A 6 kW fibre laser supports our fabrication work, with capacity of 30 tons a month.', media: '6 kW fibre laser cutting plate' },
];

export const rfqSteps = [
  { title: 'Your drawing', detail: 'PDF, DWG, DXF or STEP.' },
  { title: 'Material grade', detail: 'Grey iron, SG iron, steel, aluminium or brass.' },
  { title: 'Annual volume', detail: 'So we quote for your real quantities.' },
  { title: 'Target price', detail: 'So we quote against your budget.' },
];

export const rfqReturns = 'You receive a quotation with tooling cost and lead time shown separately.';
