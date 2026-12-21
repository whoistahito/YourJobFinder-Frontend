import React, {useLayoutEffect, useRef} from 'react';

// Full-bleed ASCII artwork layer for the hero. Three pre-composed canvases
// (desktop / tablet / mobile) rendered as monospace text with per-character
// color keys; JS sizes each canvas so it always COVERS the section (like
// object-fit: cover) and the section crops the overflow. Purely decorative:
// aria-hidden, no pointer events, not selectable.

export interface AsciiArt {
    name: string;
    cols: number;
    rows: number;
    lines: string[];
    keys: string[];
}

const KEY_SET = new Set(['w', 'b', 'd', 'n', 'i', 'k', 'g']);

// One canvas row: group consecutive same-color characters into a single span
// so a 200-col scene stays a couple thousand nodes, not tens of thousands.
// Runs made purely of full-block █ get a matching background color: some
// mono fonts (GNU FreeMono) inset the block glyph, which leaves hairline
// seams between cells; the background paints the full advance box instead.
const Row: React.FC<{ line: string; keys: string; eol: boolean }> = React.memo(({line, keys, eol}) => {
    const spans: React.ReactNode[] = [];
    let buf = '';
    let cur = ' ';
    let solid = true;
    const flush = () => {
        if (buf) {
            const cls = cur === ' ' ? undefined : `ah-${cur}` + (solid ? ` ah-x-${cur}` : '');
            spans.push(<span key={spans.length} className={cls}>{buf}</span>);
        }
    };
    for (let i = 0; i < line.length; i++) {
        const k = KEY_SET.has(keys[i]) ? keys[i] : ' ';
        if (k !== cur) {
            flush();
            cur = k;
            buf = '';
            solid = true;
        }
        if (line[i] !== '█') solid = false;
        buf += line[i];
    }
    flush();
    return <>{spans}{eol ? '\n' : null}</>;
});

const Canvas: React.FC<{ art: AsciiArt; cls: string }> = ({art, cls}) => (
    <pre className={cls} style={{fontSize: art.cols ? undefined : 0}}>
        {art.lines.map((line, i) => (
            <Row key={i} line={line} keys={art.keys[i] ?? ''} eol={i < art.lines.length - 1}/>
        ))}
    </pre>
);

export const AsciiHero: React.FC<{ desktop: AsciiArt; tablet: AsciiArt; mobile: AsciiArt }> = ({desktop, tablet, mobile}) => {
    const rootRef = useRef<HTMLDivElement>(null);

    // Cover-fit: measure the real mono advance with a probe (font metrics vary
    // across platforms), then size each canvas to max(width-fit, height-fit)
    // so the artwork always covers the section; overflow crops at the edges.
    useLayoutEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const pres: Array<[AsciiArt, HTMLPreElement | null]> = [
            [desktop, root.querySelector<HTMLPreElement>('.ah-pre-desktop')],
            [tablet, root.querySelector<HTMLPreElement>('.ah-pre-tablet')],
            [mobile, root.querySelector<HTMLPreElement>('.ah-pre-mobile')],
        ];
        const probe = root.querySelector<HTMLSpanElement>('.ah-probe');
        if (!probe) return;

        const fit = () => {
            const w = root.clientWidth;
            const h = root.clientHeight;
            if (!w || !h) return;
            probe.style.fontSize = '100px';
            const adv = probe.getBoundingClientRect().width / (10 * 100);
            if (!adv) return;
            for (const [art, pre] of pres) {
                if (!pre || !art.cols || !art.rows) continue;
                const fs = Math.max(w / (art.cols * adv), h / art.rows);
                pre.style.fontSize = `${Math.floor(fs * 100) / 100}px`;
            }
        };

        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(root);
        // Re-fit once the bundled mono font is actually loaded: the first fit
        // may have measured a fallback font's metrics.
        document.fonts?.load('400 100px "ASCII Hero Mono"').then(fit).catch(() => {});
        return () => ro.disconnect();
    }, [desktop, tablet, mobile]);

    return (
        <div ref={rootRef} className="ascii-hero" aria-hidden="true">
            <span className="ah-probe">0000000000</span>
            <Canvas art={desktop} cls="ah-pre-desktop"/>
            <Canvas art={tablet} cls="ah-pre-tablet"/>
            <Canvas art={mobile} cls="ah-pre-mobile"/>
        </div>
    );
};
