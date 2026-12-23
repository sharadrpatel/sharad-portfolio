// One loop for everything that follows the scroll (the nav, the hero's curve).
// Each frame runs every job's read before any job's write: reading a position
// after a style write makes the browser lay out the page again on the spot.
const jobs = new Set();
let frame = 0;
let listening = false;

function run() {
  frame = 0;
  const vh = window.innerHeight;
  for (const job of jobs) job.read?.(vh);
  for (const job of jobs) job.write?.();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(run);
}

// Join the loop: `read` (given the viewport height) may measure the page,
// `write` may change it. Both run on each frame the page scrolls or resizes,
// and once straight away. Returns a function that leaves the loop.
export function onScrollFrame(job) {
  jobs.add(job);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => jobs.delete(job);
}
