/** Plain (non-client) helpers shared by the «О банке» components: server components can import strings from here. */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Small uppercase table head label. */
export const TH = "text-xs font-medium uppercase leading-4 tracking-[0.02em] text-[#636678]";
