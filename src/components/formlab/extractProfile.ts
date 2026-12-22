// Small, deterministic profile extractor for the /form-lab "paste your CV"
// direction. It is intentionally local and dependency-free: the preview runs
// without a backend, and in production this step would call the real parser.
// Everything it returns lands in editable token fields, so imperfect guesses
// are visible and easy to fix.

export interface ExtractedProfile {
    skills: string[];
    education: string[];
    experience: string[];
}

// Longest/most specific terms first so "React Native" wins over "React" when
// only one slot is left, and "JavaScript" never gets tagged as "Java".
const SKILL_TERMS = [
    'React Native', 'Next.js', 'Node.js', 'Spring Boot', 'REST APIs', 'Machine Learning',
    'Project Management', 'Product Management', 'Quality Assurance', 'Risk Assessment',
    'Regulatory Compliance', 'CE Marking', 'Customer Support',
    'JavaScript', 'TypeScript', 'React', 'Vue', 'Angular', 'HTML', 'CSS', 'Sass', 'Tailwind',
    'Python', 'Django', 'Flask', 'Java', 'Kotlin', 'Swift', 'C++', 'C#', '.NET', 'Rust',
    'PHP', 'Laravel', 'Ruby', 'Rails',
    'PostgreSQL', 'MySQL', 'SQL', 'MongoDB', 'Redis', 'GraphQL',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Linux',
    'Jest', 'Cypress', 'Playwright', 'Testing',
    'Figma', 'UX Design', 'UI Design', 'Data Analysis', 'Data Science',
    'Excel', 'Agile', 'Scrum',
    'Marketing', 'SEO', 'Sales',
];

const STOP_SKILLS = /^(?:and|etc\.?|skills?|tools?|technologies|competenc(?:y|ies))$/i;

const EDU_RE = /\b(?:B\.?\s?Sc|M\.?\s?Sc|B\.?\s?A|M\.?\s?A|B\.?\s?Ed|M\.?\s?Ed|B\.?\s?Eng|M\.?\s?Eng|Bachelor(?:['’]s)?|Master(?:['’]s)?|PhD|Ph\.?\s?D\.?|MBA|Diplom|IHK|Certificate|Certified|Certification|Apprenticeship|Ausbildung|Studium|Degree)\b/i;

const TITLE_RE = /\b(?:(?:Senior|Junior|Lead|Staff|Principal|Head)\s+)?(?:(?:Frontend|Backend|Full[\s-]?Stack|Software|Web|Mobile|Data|DevOps|Cloud|QA|Product|Project|Marketing|Sales|UX|UI|Engineering|Design|Finance|Operations|Customer|Support)\s+)?(?:Developer|Engineer|Manager|Designer|Analyst|Consultant|Architect|Specialist|Administrator|Scientist|Trainee|Intern(?:ship)?|Working Student)\b/i;

const YEARS_RE = /\b\d{1,2}\+?\s*(?:years?|yrs?|jahre?n?)\b/i;

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const containsTerm = (text: string, term: string): boolean => {
    const pattern = new RegExp(`(^|[^A-Za-z0-9])${escapeRegex(term)}(?=$|[^A-Za-z0-9])`, 'i');
    return pattern.test(text);
};

const cleanSkill = (raw: string): string => {
    const value = raw
        .replace(/^[\s\-*•·–—]+/, '')
        .replace(/^\(?\d+[.)]\s*/, '')
        .replace(/[\s.;,:]+$/, '')
        .replace(/\s+/g, ' ')
        .trim();
    if (value.length < 2 || value.length > 40) return '';
    if (value.split(' ').length > 5) return '';
    if (STOP_SKILLS.test(value)) return '';
    return value;
};

const splitList = (raw: string): string[] => raw
    .split(/\s*(?:[,;•·|]|\band\b)\s*/i)
    .map(item => item.trim())
    .filter(Boolean);

const splitStrong = (raw: string): string[] => raw
    .split(/\s*[;|•·]\s*/)
    .map(item => item.trim())
    .filter(Boolean);

const segmentsOf = (lines: string[]): string[] => {
    const segments: string[] = [];
    for (const line of lines) {
        const stripped = line.replace(/^[\s\-*•·–—]+/, '').trim();
        if (!stripped) continue;
        for (const part of splitStrong(stripped)) {
            if (part) segments.push(part);
        }
    }
    return segments;
};

const capitalize = (value: string): string => value
    ? value.charAt(0).toUpperCase() + value.slice(1)
    : value;

const normalizeDegree = (value: string): string => value
    .replace(/^bsc\b/i, 'BSc')
    .replace(/^msc\b/i, 'MSc')
    .replace(/^phd\b/i, 'PhD')
    .replace(/^ba\b/i, 'BA')
    .replace(/^ma\b/i, 'MA')
    .replace(/^beng\b/i, 'BEng')
    .replace(/^meng\b/i, 'MEng');

const cleanEducation = (raw: string): string => raw
    .replace(/^[\s\-*•·–—]+/, '')
    .replace(/^(?:education|academic background|qualifications?|studium|ausbildung)\s*[:\-–]\s*/i, '')
    .replace(/^(?:(?:i\s+)?(?:have|hold|completed|finished|graduated with|studied)\s+(?:a\s+|an\s+|my\s+)?|graduated with\s+(?:a\s+|an\s+)?|completed\s+(?:a\s+|an\s+|my\s+)?|studied\s+)/i, '')
    .replace(/[\s.;,:]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();

// Cut an education phrase out of a longer sentence: "BSc in CS and worked
// as a developer" or "Ausbildung bei Siemens. Kenntnisse: ..." should yield
// the qualification, not the whole paragraph. Degree abbreviations like
// "B.Sc." or "M.Sc." are not sentence ends.
const trimEducationTail = (value: string): string => {
    let trimmed = value;
    const boundary = /\.\s+(?=[A-Z])/g;
    let match: RegExpExecArray | null;
    while ((match = boundary.exec(trimmed))) {
        const before = trimmed.slice(0, match.index);
        const lastWord = before.split(/\s+/).pop() ?? '';
        if (/^(?:[BM]|B\.?Sc|M\.?Sc|B\.?A|M\.?A|B\.?Eng|M\.?Eng|PhD|Ph\.?D)$/i.test(lastWord)) continue;
        trimmed = before;
        break;
    }
    return trimmed
        .replace(/\s+(?:and\s+)?(?:i\s+)?(?:worked|working|work|interned|did)\b.*$/i, '')
        .trim();
};

const cleanExperience = (raw: string): string => raw
    .replace(/^[\s\-*•·–—]+/, '')
    .replace(/^(?:work\s+experience|experience|employment(?:\s+history)?|career|berufserfahrung|praxis)\s*[:\-–]\s*/i, '')
    .replace(/^(?:i\s+)?(?:worked|working|work)\s+as\s+(?:a\s+|an\s+)?/i, '')
    .replace(/^(?:experience\s+as\s+(?:a\s+|an\s+)?)/i, '')
    .replace(/[\s.;,:]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();

const truncateAtWord = (value: string, maxLength: number): string => {
    if (value.length <= maxLength) return value;
    const cut = value.slice(0, maxLength - 1);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 16 ? cut.slice(0, lastSpace) : cut).trim() + '…';
};

export const extractProfile = (input: string): ExtractedProfile => {
    const text = input.replace(/\r/g, '').replace(/\u00a0/g, ' ');
    const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
    // Lines already parsed by an explicit "Skills: ..." / "Education: ..."
    // section are skipped by the generic pass so entries are not duplicated.
    const consumed = new Set<number>();

    // ── Skills: explicit section first, then known terms anywhere ──────────
    const skills: string[] = [];
    const pushSkill = (raw: string) => {
        if (skills.length >= 10) return;
        const cleaned = cleanSkill(raw);
        if (!cleaned) return;
        const canonical = SKILL_TERMS.find(term => term.toLowerCase() === cleaned.toLowerCase()) ?? cleaned;
        if (skills.some(skill => skill.toLowerCase() === canonical.toLowerCase())) return;
        skills.push(canonical);
    };

    const skillsInlineRe = /^(?:(?:key|core|technical)\s+)?(?:skills|technologies|tech\s+stack|tools|competencies|kenntnisse|fähigkeiten)\s*[:\-–]\s*(.+)$/i;
    const skillsHeadingRe = /^(?:(?:key|core|technical)\s+)?(?:skills|technologies|tech\s+stack|kenntnisse|fähigkeiten)\s*[:\-–]?$/i;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const inline = line.match(skillsInlineRe);
        if (inline) {
            splitList(inline[1]).forEach(pushSkill);
            consumed.add(i);
            continue;
        }
        if (skillsHeadingRe.test(line) && lines[i + 1] && !/^(?:experience|education|work|employment|ausbildung|studium)\b/i.test(lines[i + 1])) {
            splitList(lines[i + 1]).forEach(pushSkill);
            consumed.add(i);
            consumed.add(i + 1);
            i += 1;
        }
    }

    for (const term of SKILL_TERMS) {
        if (skills.length >= 10) break;
        if (skills.some(skill => skill.toLowerCase() === term.toLowerCase())) continue;
        if (containsTerm(text, term)) skills.push(term);
    }

    // ── Education ───────────────────────────────────────────────────────────
    const education: string[] = [];
    const pushEducation = (raw: string) => {
        if (education.length >= 3) return;
        const entry = truncateAtWord(capitalize(normalizeDegree(cleanEducation(raw))), 72);
        if (!entry || entry.length < 3) return;
        if (education.some(existing => existing.toLowerCase() === entry.toLowerCase())) return;
        education.push(entry);
    };

    const eduInlineRe = /^(?:education|academic background|qualifications?|studium|ausbildung)\s*[:\-–]\s*(.+)$/i;
    const eduHeadingRe = /^(?:education|academic background|qualifications?|studium|ausbildung)\s*:?$/i;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const inline = line.match(eduInlineRe);
        if (inline) {
            splitList(inline[1]).forEach(item => {
                if (item.length >= 3) pushEducation(item);
            });
            consumed.add(i);
            continue;
        }
        if (eduHeadingRe.test(line) && lines[i + 1]) {
            splitList(lines[i + 1]).forEach(item => {
                if (item.length >= 3) pushEducation(item);
            });
            consumed.add(i);
            consumed.add(i + 1);
            i += 1;
        }
    }

    for (const segment of segmentsOf(lines.filter((_, index) => !consumed.has(index)))) {
        const match = segment.match(EDU_RE);
        if (!match || match.index === undefined) continue;
        pushEducation(trimEducationTail(segment.slice(match.index)));
    }

    // ── Experience ──────────────────────────────────────────────────────────
    const experience: string[] = [];
    const pushExperience = (raw: string) => {
        if (experience.length >= 3) return;
        const entry = truncateAtWord(capitalize(cleanExperience(raw)), 72);
        if (!entry || entry.length < 3) return;
        if (education.some(existing => existing.toLowerCase() === entry.toLowerCase())) return;
        if (experience.some(existing => existing.toLowerCase() === entry.toLowerCase())) return;
        experience.push(entry);
    };

    const expInlineRe = /^(?:work\s+experience|experience|employment(?:\s+history)?|career|berufserfahrung|praxis)\s*[:\-–]\s*(.+)$/i;
    const expHeadingRe = /^(?:work\s+experience|experience|employment(?:\s+history)?|career|berufserfahrung|praxis)\s*:?$/i;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const inline = line.match(expInlineRe);
        if (inline) {
            splitStrong(inline[1]).forEach(pushExperience);
            consumed.add(i);
            continue;
        }
        if (expHeadingRe.test(line) && lines[i + 1] && !/^(?:skills|education|interests|languages)\b/i.test(lines[i + 1])) {
            splitStrong(lines[i + 1]).forEach(pushExperience);
            consumed.add(i);
            consumed.add(i + 1);
            i += 1;
        }
    }

    for (const segment of segmentsOf(lines.filter((_, index) => !consumed.has(index)))) {
        const candidates = [segment.match(TITLE_RE), segment.match(YEARS_RE)]
            .filter((match): match is RegExpMatchArray => match !== null && match.index !== undefined)
            .sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
        if (!candidates.length) continue;
        const start = candidates[0].index ?? 0;
        pushExperience(segment.slice(start));
    }

    return {skills, education, experience};
};
