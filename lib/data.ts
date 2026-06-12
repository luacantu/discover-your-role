export const REF = 'https://talent.superteam.fun/join?scout=luacantu'
const JB = 'https://cliff-indigo-30c3.notion.site/Job-Board-1e14d743fe73802598caef51df694d09'

export interface Role {
  id: string
  title: string
  co: string
  loc: string
  mode: string
  tags: string[]
  type: string[]
  notion: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface ScanMatch {
  title: string
  company_type: string
  salary_range: string
  description: string
  skills_needed: string
}

export const ROLES: Role[] = [
  { id:'001', title:'Backend Engineer',           co:'Axiom',           loc:'Austin, TX',             mode:'On-Site',          tags:['Backend','Fullstack'],         type:['engineering'], notion:JB },
  { id:'002', title:'Founding Engineer',          co:'Axiom',           loc:'Austin, TX',             mode:'On-Site',          tags:['Backend','Fullstack'],         type:['engineering'], notion:JB },
  { id:'003', title:'Frontend Engineer',          co:'BAGS',            loc:'Global',                 mode:'Remote',           tags:['Frontend'],                    type:['engineering'], notion:JB },
  { id:'004', title:'Institutional Sales Mgr',    co:'Backpack',        loc:'United States',          mode:'Remote',           tags:['Sales','Mid · Senior'],        type:['business'],    notion:JB },
  { id:'005', title:'Business Development',       co:'Backpack',        loc:'United States',          mode:'Remote',           tags:['BD','Mid · Senior'],           type:['business'],    notion:JB },
  { id:'006', title:'Fiat/Payment Engineer',      co:'Backpack',        loc:'Global',                 mode:'Remote',           tags:['Backend','Senior'],            type:['engineering'], notion:JB },
  { id:'007', title:'Product Designer',           co:'Backpack',        loc:'Global',                 mode:'Remote',           tags:['Design','Mid · Senior'],       type:['design'],      notion:JB },
  { id:'008', title:'Senior DevOps Engineer',     co:'Janus',           loc:'Europe',                 mode:'Remote',           tags:['DevOps','Senior'],             type:['engineering'], notion:JB },
  { id:'009', title:'Working Student',            co:'Janus',           loc:'Europe',                 mode:'Remote',           tags:['AI Engineer','Junior'],        type:['engineering'], notion:JB },
  { id:'010', title:'Senior Backend Engineer',    co:'Logiscale',       loc:'New York',               mode:'On-Site',          tags:['Backend','Mid · Senior'],      type:['engineering'], notion:JB },
  { id:'011', title:'Crypto BD',                  co:'Meow',            loc:'North America · NYC',    mode:'Remote',           tags:['BD','Any Level'],              type:['business'],    notion:JB },
  { id:'012', title:'Social Media Manager',       co:'XI',              loc:'Europe · UK',            mode:'Hybrid',           tags:['Marketing','Any Level'],       type:['business'],    notion:JB },
  { id:'013', title:'Corporate Counsel',          co:'XI',              loc:'UK · Global',            mode:'Hybrid',           tags:['Legal','Senior'],              type:['operations'],  notion:JB },
  { id:'014', title:'Software Dev in Test',       co:'XI',              loc:'India · Mumbai',         mode:'Hybrid',           tags:['Backend','SDET'],              type:['engineering'], notion:JB },
  { id:'015', title:'Account Manager',            co:'Range',           loc:'Portugal · UK',          mode:'Remote',           tags:['Account Mgmt','Mid · Senior'], type:['business'],    notion:JB },
  { id:'016', title:'Senior Full-Stack Dev',      co:'Range',           loc:'Germany · US',           mode:'Remote',           tags:['Fullstack','Frontend'],        type:['engineering'], notion:JB },
  { id:'017', title:'Senior Backend Engineer',    co:'Range',           loc:'Germany · US',           mode:'Remote',           tags:['Backend','Senior'],            type:['engineering'], notion:JB },
  { id:'018', title:'Sr. Infra & Ops Eng',        co:'Range',           loc:'Munich',                 mode:'Hybrid · On-Site', tags:['DevOps','Senior'],             type:['engineering'], notion:JB },
  { id:'019', title:'Head of Inst. Sales',        co:'Range',           loc:'North America · EU',     mode:'Remote',           tags:['Sales','Mid · Senior'],        type:['business'],    notion:JB },
  { id:'020', title:'Account Executive',          co:'Squads',          loc:'NA · New York',          mode:'Remote',           tags:['BD','Mid'],                    type:['business'],    notion:JB },
  { id:'021', title:'MLRO',                       co:'Squads',          loc:'Europe · North America', mode:'Remote',           tags:['Legal','Mid · Senior'],        type:['operations'],  notion:JB },
  { id:'022', title:'Senior Frontend Eng',        co:'Squads',          loc:'Global',                 mode:'Remote',           tags:['Frontend','Senior'],           type:['engineering'], notion:JB },
  { id:'023', title:'BD Representative',          co:'Squads',          loc:'US · Canada',            mode:'Remote',           tags:['BD','Mid'],                    type:['business'],    notion:JB },
  { id:'024', title:'Events Marketing Mgr',       co:'Squads',          loc:'North America',          mode:'Remote',           tags:['Marketing','Mid · Senior'],    type:['business'],    notion:JB },
  { id:'025', title:'Product Engineer',           co:'Squads',          loc:'Global',                 mode:'Remote',           tags:['Fullstack','Mid · Senior'],    type:['engineering'], notion:JB },
  { id:'026', title:'Recruiter (Working Student)',co:'Superteam Talent',loc:'Global',                 mode:'Remote',           tags:['Operations','HR','Junior'],    type:['operations'],  notion:JB },
  { id:'027', title:'Solana Data Engineer',       co:'Temporal',        loc:'New York',               mode:'Remote · Hybrid',  tags:['Data Eng','Mid · Senior'],     type:['engineering'], notion:JB },
  { id:'028', title:'Staff Backend Engineer',     co:'Trojan',          loc:'Europe · North America', mode:'Remote',           tags:['Backend','CTO Track'],         type:['engineering'], notion:JB },
  { id:'029', title:'Principal Frontend Eng',     co:'Trojan',          loc:'Europe · North America', mode:'Remote',           tags:['Frontend','Senior'],           type:['engineering'], notion:JB },
  { id:'030', title:'Backend Engineer',           co:'Trojan',          loc:'Europe · North America', mode:'Remote',           tags:['Backend','Senior'],            type:['engineering'], notion:JB },
  { id:'031', title:'Senior Platform Eng',        co:'Trojan',          loc:'North America · EU',     mode:'Remote',           tags:['DevOps','Infrastructure'],     type:['engineering'], notion:JB },
  { id:'032', title:'Researcher',                 co:'Very AI',         loc:'SF · Miami · UAE',       mode:'Hybrid',           tags:['Research','Mid · Senior'],     type:['operations'],  notion:JB },
  { id:'033', title:'Fullstack Engineer',         co:'Very AI',         loc:'North America',          mode:'Remote',           tags:['Fullstack','Mid · Senior'],    type:['engineering'], notion:JB },
  { id:'034', title:'BD Manager',                 co:'Very AI',         loc:'SF · Miami · UAE',       mode:'On-Site · Remote', tags:['BD','Mid · Senior'],           type:['business'],    notion:JB },
  { id:'035', title:'Marketing Lead',             co:'Very AI',         loc:'SF · Miami · UAE',       mode:'Hybrid · Remote',  tags:['Marketing','Mid · Senior'],    type:['business'],    notion:JB },
  { id:'036', title:'Designer (Fullstack)',        co:'Very AI',         loc:'New York',               mode:'Hybrid · On-Site', tags:['Design','Mid · Senior'],       type:['design'],      notion:JB },
]

export const FAQS: FaqItem[] = [
  { q: 'What is Superteam Talent?', a: 'Superteam Talent is the leading platform connecting top talent with the Solana blockchain ecosystem. Scouts like Luana surface the best candidates for high-growth Web3 companies building the future of finance, identity, and infrastructure.' },
  { q: "How does the referral link work?", a: "When you sign up through Luana's referral link, your profile is tracked to her as your scout. This gives you a direct advocate invested in getting you hired — not just an algorithm." },
  { q: 'Who reviews my application?', a: "Luana reviews first, then forwards strong profiles directly to the hiring company's founding team. You skip the noise." },
  { q: 'How long does the process take?', a: 'Typically 1–3 weeks from application to first interview, depending on the company. Some fast-moving teams move in days.' },
  { q: 'Are roles remote or in-person?', a: 'Both. Current listings range from fully remote global roles to on-site positions in Austin TX, New York, and San Francisco. Check each listing for details.' },
  { q: 'What is the Solana ecosystem?', a: 'Solana is one of the fastest growing blockchain networks in the world. Its ecosystem includes DeFi, trading platforms, identity, payments, data infrastructure, and consumer apps — all actively hiring senior talent right now.' },
  { q: "Do I need crypto experience to apply?", a: "Not always. Many roles value strong fundamentals over Web3 experience. If you're a great engineer, designer, or operator — there's a role for you here." },
]

// Higgsfield-generated assets
export const ASSETS = {
  // hero-bg — Higgsfield Soul, job a433c57b — surrealist sci-fi megacity
  heroBg: 'https://d8j0ntlcm91z4.cloudfront.net/user_3DihGHsbcE82kC0GRcYkb6uVkwX/hf_20260612_013144_a433c57b-74de-4151-be50-705900391b06.png',
  // signal-scan-bg — Higgsfield Soul, job dcb7d41a
  scanBg: 'https://d8j0ntlcm91z4.cloudfront.net/user_3DihGHsbcE82kC0GRcYkb6uVkwX/hf_20260612_003356_dcb7d41a-186f-46e7-9330-65c9926f8b9c.png',
  // cards-bg — Higgsfield Soul, job e2ecb39c
  cardsBg: 'https://d8j0ntlcm91z4.cloudfront.net/user_3DihGHsbcE82kC0GRcYkb6uVkwX/hf_20260612_003357_e2ecb39c-3bed-470a-a75d-0fb2b3fd1932.png',
}
