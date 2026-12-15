"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface GrapheneFieldProps {
    className?: string;
    /** Element whose centre the one load-time ripple starts from (e.g. the book cover). */
    strikeFrom?: React.RefObject<HTMLElement | null>;
    /** Bond length in CSS pixels at desktop widths. */
    spacing?: number;
}

/* A sheet of graphene drawn in pencil: carbon atoms on a honeycomb lattice,
 * each bonded to three neighbours.
 *
 * The pointer presses into the sheet. Atoms are pushed aside, the bonds take
 * the load between them, and any bond under strain shifts from graphite to
 * beret maroon. Release and the sheet springs back. That is the book's whole
 * argument (strong because it bends, held together by its bonds) in a form a
 * visitor can touch.
 *
 * Physics: each atom is tied to its rest position by a weak spring and to its
 * neighbours by stiffer bond springs, integrated once per frame with damping.
 * Constants were tuned offline: holding the pointer still displaces atoms
 * ~11px with peak strain ~0.35, and the sheet settles within ~1.3s.
 *
 * Cost: the animation loop only runs while something is moving. At rest, or
 * off screen, nothing is scheduled. Reduced motion draws one still frame and
 * attaches no listeners.
 */
const K_ANCHOR = 0.014;
const K_BOND = 0.2;
const DAMP = 0.9;
const PUSH = 1.2;
const PUSH_RADIUS = 140;
const STRIKE = 3;
const STRIKE_RADIUS = 220;

/* Bond colour by strain. Index 0 is a bond at rest. */
const STRAIN_STEPS = [0.035, 0.07, 0.12, 0.19, 0.27];
const BOND_STYLES = [
    "rgba(29,31,34,0.2)",
    "rgba(70,30,38,0.30)",
    "rgba(110,28,42,0.45)",
    "rgba(130,28,45,0.62)",
    "rgba(140,29,47,0.78)",
    "rgba(140,29,47,0.92)",
];
const ATOM_STYLE = "rgba(29,31,34,0.34)";

export const GrapheneField = ({ className, strikeFrom, spacing = 22 }: GrapheneFieldProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let W = 0;
        let H = 0;
        let bond = spacing;
        let atomRadius = 1.6;
        let n = 0;
        let ox = new Float32Array(0), oy = new Float32Array(0);
        let px = new Float32Array(0), py = new Float32Array(0);
        let vx = new Float32Array(0), vy = new Float32Array(0);
        let fx = new Float32Array(0), fy = new Float32Array(0);
        let bonds = new Uint32Array(0);
        let strainBucket = new Uint8Array(0);

        let frame = 0;
        let visible = true;
        const pointer = { x: 0, y: 0, active: false };

        const build = () => {
            const rect = canvas.getBoundingClientRect();
            W = rect.width;
            H = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            bond = W < 640 ? spacing * 0.8 : spacing;
            atomRadius = W < 640 ? 1.3 : 1.6;

            // Honeycomb from a two-atom basis: A at i*a1 + j*a2, B one bond below A.
            const a1x = Math.sqrt(3) * bond;
            const a2x = a1x / 2;
            const a2y = 1.5 * bond;
            const index = new Map<string, number>();
            const xs: number[] = [];
            const ys: number[] = [];
            const add = (key: string, x: number, y: number) => {
                index.set(key, xs.length);
                xs.push(x);
                ys.push(y);
            };
            const jMax = Math.ceil(H / a2y) + 1;
            for (let j = -1; j <= jMax; j++) {
                const iMin = Math.floor((-2 * a1x - j * a2x) / a1x);
                const iMax = Math.ceil((W + 2 * a1x - j * a2x) / a1x);
                for (let i = iMin; i <= iMax; i++) {
                    const x = i * a1x + j * a2x;
                    const y = j * a2y;
                    add(`a${i},${j}`, x, y);
                    add(`b${i},${j}`, x, y + bond);
                }
            }
            // Each A atom bonds to the B below it and the two B atoms up-left and up-right.
            const pairs: number[] = [];
            for (const [key, a] of index) {
                if (key[0] !== "a") continue;
                const [i, j] = key.slice(1).split(",").map(Number);
                for (const neighbour of [`b${i},${j}`, `b${i},${j - 1}`, `b${i + 1},${j - 1}`]) {
                    const b = index.get(neighbour);
                    if (b !== undefined) pairs.push(a, b);
                }
            }

            n = xs.length;
            ox = Float32Array.from(xs);
            oy = Float32Array.from(ys);
            px = Float32Array.from(xs);
            py = Float32Array.from(ys);
            vx = new Float32Array(n);
            vy = new Float32Array(n);
            fx = new Float32Array(n);
            fy = new Float32Array(n);
            bonds = Uint32Array.from(pairs);
            strainBucket = new Uint8Array(pairs.length / 2);
        };

        /* One physics tick. Returns whether anything is still moving. */
        const step = () => {
            fx.fill(0);
            fy.fill(0);

            for (let e = 0, k = 0; e < bonds.length; e += 2, k++) {
                const a = bonds[e];
                const b = bonds[e + 1];
                const dx = px[b] - px[a];
                const dy = py[b] - py[a];
                const len = Math.hypot(dx, dy) || 1e-6;
                const stretch = len - bond;
                const strain = Math.abs(stretch) / bond;
                let bucket = 0;
                while (bucket < STRAIN_STEPS.length && strain > STRAIN_STEPS[bucket]) bucket++;
                strainBucket[k] = bucket;
                const f = (K_BOND * stretch) / len;
                fx[a] += f * dx;
                fy[a] += f * dy;
                fx[b] -= f * dx;
                fy[b] -= f * dy;
            }

            let moving = false;
            for (let i = 0; i < n; i++) {
                let ax = fx[i] - K_ANCHOR * (px[i] - ox[i]);
                let ay = fy[i] - K_ANCHOR * (py[i] - oy[i]);
                if (pointer.active) {
                    const dx = px[i] - pointer.x;
                    const dy = py[i] - pointer.y;
                    const d = Math.hypot(dx, dy);
                    if (d < PUSH_RADIUS && d > 0.001) {
                        const t = 1 - d / PUSH_RADIUS;
                        const f = PUSH * t * t;
                        ax += (f * dx) / d;
                        ay += (f * dy) / d;
                    }
                }
                vx[i] = (vx[i] + ax) * DAMP;
                vy[i] = (vy[i] + ay) * DAMP;
                px[i] += vx[i];
                py[i] += vy[i];
                if (!moving && (Math.abs(vx[i]) > 0.01 || Math.abs(vy[i]) > 0.01)) moving = true;
            }
            return moving;
        };

        const settle = () => {
            px.set(ox);
            py.set(oy);
            vx.fill(0);
            vy.fill(0);
            strainBucket.fill(0);
        };

        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            ctx.lineWidth = 1;
            for (let level = 0; level < BOND_STYLES.length; level++) {
                ctx.beginPath();
                let any = false;
                for (let e = 0, k = 0; e < bonds.length; e += 2, k++) {
                    if (strainBucket[k] !== level) continue;
                    const a = bonds[e];
                    const b = bonds[e + 1];
                    ctx.moveTo(px[a], py[a]);
                    ctx.lineTo(px[b], py[b]);
                    any = true;
                }
                if (any) {
                    ctx.strokeStyle = BOND_STYLES[level];
                    ctx.lineWidth = level === 0 ? 1 : 1.25;
                    ctx.stroke();
                }
            }
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
                ctx.moveTo(px[i] + atomRadius, py[i]);
                ctx.arc(px[i], py[i], atomRadius, 0, Math.PI * 2);
            }
            ctx.fillStyle = ATOM_STYLE;
            ctx.fill();
        };

        /* Runs only while atoms move. A pointer resting still lets the sheet
           reach equilibrium and the loop sleeps until the next pointer event. */
        const loop = () => {
            const moving = step();
            draw();
            if (moving && visible) {
                frame = requestAnimationFrame(loop);
            } else {
                frame = 0;
                if (!moving && !pointer.active) {
                    settle();
                    draw();
                }
            }
        };

        const wake = () => {
            if (!frame && visible && !reduceMotion) frame = requestAnimationFrame(loop);
        };

        build();
        draw();

        // ResizeObserver also fires once on observe; only rebuild on a real
        // size change, or the initial ripple would be thrown away.
        const onResize = () => {
            const rect = canvas.getBoundingClientRect();
            if (Math.abs(rect.width - W) < 1 && Math.abs(rect.height - H) < 1) return;
            build();
            draw();
        };

        if (reduceMotion) {
            const ro = new ResizeObserver(onResize);
            ro.observe(canvas);
            return () => ro.disconnect();
        }

        // The one load-time moment: a single ripple out from the strike element.
        const origin = strikeFrom?.current?.getBoundingClientRect();
        if (origin) {
            const field = canvas.getBoundingClientRect();
            const cx = origin.left + origin.width / 2 - field.left;
            const cy = origin.top + origin.height / 2 - field.top;
            for (let i = 0; i < n; i++) {
                const dx = px[i] - cx;
                const dy = py[i] - cy;
                const d = Math.hypot(dx, dy);
                if (d < STRIKE_RADIUS && d > 0.001) {
                    const t = 1 - d / STRIKE_RADIUS;
                    vx[i] += (STRIKE * t * t * dx) / d;
                    vy[i] += (STRIKE * t * t * dy) / d;
                }
            }
            wake();
        }

        // Listen on the window so content layered above the canvas doesn't
        // block the interaction.
        const onPointerMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
            pointer.x = x;
            pointer.y = y;
            const changed = inside !== pointer.active;
            pointer.active = inside;
            if (inside || changed) wake();
        };
        // Touch ends without a move outside the sheet, and a scroll gesture
        // cancels the pointer; both must release the sheet.
        const onPointerLeave = () => {
            if (!pointer.active) return;
            pointer.active = false;
            wake();
        };
        const onPointerEnd = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") onPointerLeave();
        };

        const ro = new ResizeObserver(onResize);
        ro.observe(canvas);

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) wake();
        });
        io.observe(canvas);

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerup", onPointerEnd, { passive: true });
        window.addEventListener("pointercancel", onPointerEnd, { passive: true });
        document.documentElement.addEventListener("pointerleave", onPointerLeave);
        window.addEventListener("blur", onPointerLeave);

        return () => {
            cancelAnimationFrame(frame);
            ro.disconnect();
            io.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerEnd);
            window.removeEventListener("pointercancel", onPointerEnd);
            document.documentElement.removeEventListener("pointerleave", onPointerLeave);
            window.removeEventListener("blur", onPointerLeave);
        };
    }, [spacing, strikeFrom]);

    return <canvas ref={canvasRef} aria-hidden="true" className={cn("pointer-events-none block h-full w-full", className)} />;
};
