export interface GradeFamily {
  family: string;
  standard?: string;
  grades: string[];
  note?: string;
}

// The one place machine specs live (Capabilities page).
export const infrastructure = [
  { name: 'Induction melting', spec: '350 kW Electrotherm furnace, twin crucibles of 500 kg and 300 kg' },
  { name: 'Machine moulding', spec: 'Darpa 450-CD 920, moulding box 800 × 650 × 700 mm' },
  { name: 'Sand preparation', spec: 'Automatic sand plant with a 100-ton hopper' },
  { name: 'Hand moulding', spec: 'Single-piece castings up to 450 kg' },
  { name: 'Shot blasting', spec: 'Tumbler-type shot blasting and fettling' },
  { name: 'Machining', spec: 'Machine shop with CNC turning centre' },
  { name: 'Laser and plasma cutting', spec: '6 kW fibre laser and plasma cutting' },
  { name: 'Heat treatment', spec: 'Heat treatment plant', upcoming: true },
];

// Short versions for the home page (no machine specs, no repeated numbers).
export const services = [
  { title: 'Sand casting', body: 'Machine moulding for repeat parts and a hand moulding floor for heavy single pieces.' },
  { title: 'Induction melting', body: 'Iron, steel, aluminium and brass melted by induction, with the chemistry checked before pouring.' },
  { title: 'Fettling and shot blasting', body: 'Risers, fins and sand are removed, and every casting is shot-blasted before it moves on.' },
  { title: 'Machining', body: 'Our CNC machine shop turns and drills castings to the tolerances on your drawing.' },
  { title: 'Laser and plasma cutting', body: 'Fibre laser and plasma cutting for support plates, brackets and fabrication work.' },
  { title: 'Metallurgical testing', body: 'Spectro, microstructure, Brinell hardness and a sand lab, all on site.' },
];

export const ferrous: GradeFamily[] = [
  { family: 'Grey iron', standard: 'IS 210', grades: ['FG 150', 'FG 200', 'FG 260', 'FG 260 A', 'FG 300', 'FG 350'] },
  { family: 'SG iron', standard: 'IS 1865', grades: ['SG 400/15', 'SG 400/18', 'SG 450/10', 'SG 500/7', 'SG 600/3'] },
  { family: 'Steel', grades: ['IS 1030', '20MnCr5', '25CrMo4', 'EN-8', 'EN-15'], note: 'Other grades available to drawing' },
];

export const nonFerrous: GradeFamily[] = [
  { family: 'Aluminium', grades: ['Al-Si', 'Al-Si-Mg', 'Al-Si-Cu'], note: 'Other grades available to order' },
  { family: 'Brass', grades: ['Grades to drawing'] },
];

export const tolerance = { standard: 'ISO 8062-3', range: 'CT11–CT13' };

export const qualityChecks = [
  { name: 'Spectro analysis', checks: 'Chemistry', detail: 'Chemical composition of every heat is analysed before pouring and corrected in the furnace where required.' },
  { name: 'Microstructure review', checks: 'Grain structure', detail: 'Microscopic examination of samples to confirm the structure specified for the grade.' },
  { name: 'Brinell hardness', checks: 'Mechanical conformance', detail: 'Brinell hardness (BHN) testing before castings are released for dispatch.' },
  { name: 'Sand lab', checks: 'Moulding sand', detail: 'Testing of moulding sand properties for consistent mould quality and casting finish.' },
];

export const strengths = [
  { title: 'Experienced team', body: 'Engineers, technicians and operators with years on the foundry floor.' },
  { title: 'Built to your drawing', body: 'We cast and machine to the customer’s drawing and grade, one-off or repeat.' },
  { title: 'Checked in-house', body: 'Chemistry, structure and hardness are tested on site, batch after batch.' },
  { title: 'Planned delivery', body: 'Production is planned around your schedule, with lead times stated up front.' },
  { title: 'Quick support', body: 'Direct contact with the people who make your part, before and after delivery.' },
  { title: 'Long-term customers', body: 'Repeat business from contractors and OEMs across five industries.' },
];

export const rfqSteps = [
  { title: 'Drawing', detail: 'PDF, DWG, DXF or STEP format.' },
  { title: 'Material grade', detail: 'Grey iron, SG iron, steel, aluminium or brass.' },
  { title: 'Annual volume', detail: 'Number of pieces required per year.' },
  { title: 'Target price', detail: 'Per piece, in rupees or your currency.' },
];

export const rfqReturns = 'To receive a quotation, please share the following details with our team.';
