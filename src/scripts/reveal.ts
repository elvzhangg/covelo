import { animate, inView } from "motion";

// Fades [data-reveal] elements up as they scroll into view. Anything already on
// screen at load is left alone, so first paint is unchanged, and nothing runs
// when the visitor prefers reduced motion or JavaScript is off.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduced) {
	for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
		if (el.getBoundingClientRect().top < window.innerHeight) continue;
		el.style.opacity = "0";
		el.style.transform = "translateY(12px)";
		inView(
			el,
			() => {
				animate(
					el,
					{ opacity: 1, transform: "translateY(0px)" },
					{ duration: 0.5, ease: "easeOut" },
				);
			},
			{ amount: 0.15 },
		);
	}
}
