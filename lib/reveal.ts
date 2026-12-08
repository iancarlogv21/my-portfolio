// lib/reveal.ts
// One shared "reveal on scroll" for the whole portfolio: each block rises a little,
// fades in and comes into focus as it scrolls into view (once). Spread onto a motion element:
//   <motion.section {...reveal()} />   or   <motion.div {...reveal(0.1)} />
// Devices set to reduce motion skip it (see [data-reveal] in globals.css).

export const revealEase = [0.16, 1, 0.3, 1] as const;

export function reveal(delay = 0, y = 28) {
  return {
    "data-reveal": "",
    initial: { opacity: 0, y, filter: "blur(6px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    // Starts a touch before the block is fully on screen, so it's settled by the time you read it
    viewport: { once: true, amount: 0.15, margin: "0px 0px -8% 0px" },
    transition: { duration: 0.9, ease: revealEase, delay },
  } as const;
}
