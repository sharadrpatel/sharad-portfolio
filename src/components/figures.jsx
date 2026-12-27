// Figures for the case studies: photographs, microscopy, CAD, and plots of our
// own results. No illustrations.

export function Figure({ n, caption, children, wide, photo, plate }) {
  return (
    <figure className={`fig ${wide ? "fig--wide is-wide" : ""} ${photo ? "fig--photo" : ""} ${plate ? "fig--plate" : ""}`}>
      <div className="fig__plot">{children}</div>
      <figcaption className="fig__caption">
        {n && <span className="fig__num">Figure {n}. </span>}
        {caption}
      </figcaption>
    </figure>
  );
}

export const FIGURES = {
  "isr-sizing-map": {
    img: { src: "/images/isr-sizing-map.webp", width: 1107, height: 704 },
    alt: "Heatmap of extra neointimal area at 6 months against oversizing ratio from 1.0 to 1.9 and stent outward-force stiffness from 40 to 320 kPa. A white safe zone at the lower left has no stimulus. A solid curve marks where the stimulus starts at 120/80 mmHg and a dashed curve, further left, where it starts at 160/100. The Li control pigs sit near the solid curve and the oversized pigs well inside the blue region. A dotted line marks the 1.4 guideline.",
    caption:
      "Extra neointimal area at 6 months, relative to a well-sized stent, by oversizing and stent stiffness. The solid line marks the onset of extra growth at 120/80 mmHg and the dashed line the onset at 160/100. Model output for a healthy pig artery.",
  },
  "isr-blind-test": {
    img: { src: "/images/isr-blind-test.webp", width: 1165, height: 451 },
    alt: "Dot plot of area stenosis in oversized pig stents at 4 weeks. Measured: 64%, with a gray 95% confidence band from 53 to 76%. Final 1D model: 69%, with a wide Monte Carlo interval. Final 2D strut-level model: 87%. Milestone 2 model: 73%. Unchanged Escuer model: 40%.",
    caption:
      "Area stenosis at 4 weeks in pig stents oversized 1.63×. The gray band is the 95% confidence interval of the measured mean (n = 11). We didn't use the oversized group in calibration.",
  },
  "isr-neointima": {
    img: { src: "/images/isr-neointima.webp", width: 1086, height: 557 },
    alt: "Line plot of neointimal area over 365 days. The earlier model with a push that never fades rises to about 15 square millimeters. The final model, where the stent finishes opening, levels off near 10 by about 3 months. Normally sized stents level off near 6. Pig data at 4 weeks sit near the early part of each curve.",
    caption:
      "Neointimal area after implantation in pig-sized arteries. Growth levels off near 10 mm² once the stent has finished opening. The points are pig histology at 4 weeks, and the curves are our model.",
  },
  "isr-blood-pressure": {
    img: { src: "/images/isr-blood-pressure.webp", width: 949, height: 669 },
    alt: "Line plot of the chronic stimulus against oversizing ratio for three blood pressure settings. The stimulus stays at zero until an onset point, then rises. Onset is 1.34 for steady 100 mmHg, 1.30 for pulsatile 120/80, and 1.22 for 160/100.",
    caption:
      "The push signal against oversizing at three blood pressures. Higher pressure moves the onset from 1.30× to 1.22×. Model output.",
  },
  "scudem-team": {
    img: { src: "/images/scudem-team.jpg", width: 790, height: 310 },
    alt: "Three members of the University of Florida SCUDEM team in suits, standing in front of the UF College of Medicine.",
    caption:
      "The University of Florida team, from MathWorks' SCUDEM 2025 winners page.",
    photo: true,
  },
  "shot-dna-explorer": {
    img: { src: "/images/shot-dna-explorer.jpg", width: 1400, height: 1290 },
    alt: "The Shot DNA explorer showing Stephen Curry's 2025–26 season: a hexagon shot map of the half court and a table of his share of shots by zone compared with the league.",
    caption:
      "Stephen Curry's 2025–26 season in the explorer. It shows where he shot, how his makes compare with an average shooter's, and his share of shots by zone.",
  },
  "celllab-fluorescence": {
    img: { src: "/images/celllab-fluorescence.jpg", width: 1400, height: 710 },
    alt: "Six fluorescence microscope images of fibroblasts in a grid. Collagen replicate B shows dense, even cell coverage with very few red dead cells. The uncoated control's first well has only a few scattered cells.",
    caption:
      "Merged fluorescence images showing nuclei (DAPI), live cells (GFP), and dead cells (RFP). Replicate B is ours. Scale bars are 1000 µm.",
  },
  "celllab-wound-healing": {
    img: { src: "/images/celllab-wound-healing.jpg", width: 1400, height: 625 },
    alt: "Table of brightfield images of scratch wounds from Wednesday morning to Friday morning for Lab A, Lab B, and the control, with red lines marking the wound edges and closure rates of 0.49, 2.51, and 1.25 percent per hour.",
    caption:
      "Scratch assay over 48 hours, with wound edges in red. Lab B is our collagen-coated replicate, and Lab A is a parallel collagen replicate.",
  },
  "scudem-kl": {
    img: { src: "/images/scudem-kl-drift.webp", width: 1000, height: 749 },
    alt: "Line plot of KL divergence from the human data over 40 generations for one, three, and five models. One model levels off near 0.28, three near 0.17, and five near 0.15.",
    caption:
      "Drift from the human data (KL divergence) in our competition model, with 90% AI-generated data. Each added model also brought its own training data. The next figure holds the total fixed.",
  },
  "ouroboros-volume": {
    img: { src: "/images/ouroboros-volume.webp", width: 1600, height: 689 },
    alt: "Three plots. Left: drift rises and levels off over 60 generations at about 0.04, 0.09 and 0.19 for 80, 90 and 95 percent AI-generated data, matching dashed theory curves. Middle: the share of rare categories still produced falls to about 0.89, 0.78 and 0.63, and to about 0.12 with no human data. Right: drift against the number of models on log axes; it falls steadily when each model adds 4,000 samples, and stays flat near 0.09 when 12,000 samples are split among the models.",
    caption:
      "Results from the follow-up paper. Left: drift levels off at a height set by the AI-generated share α, with the formula as dashed lines. Middle: share of rare categories the models still produce. Right: drift against the number of models, with 4,000 samples per model (red) and 12,000 samples in total (blue).",
  },
  "ouroboros-estimator": {
    img: { src: "/images/ouroboros-estimator.webp", width: 1600, height: 745 },
    alt: "Two plots over 60 generations for five ways of fitting. Left, log scale: the tail's share relative to human data stays at 1 for the unbiased fit, rises to about 3 with smoothing and with the uniform blend from our original code, and falls to about 0.17 and 0.12 at temperatures 0.9 and 0.8. Right: the share of rare categories still produced stays at 1 for the uniform blend, about 0.78 unbiased, and about 0.45 and 0.36 at the two temperatures.",
    caption:
      "Effect of the fitting method at 90% AI-generated data, from the follow-up paper. Left: the tail's probability relative to human data. Right: share of rare categories still produced. The smoothing in our original code (pink) inflates the tail, and a lower sampling temperature removes it.",
  },
  "scudem-task-space": {
    img: { src: "/images/scudem-task-space.webp", width: 1400, height: 678 },
    alt: "Two plots of task probability. At generation 0 the distribution is a smooth bell curve centered at task 30. At generation 100 it has three sharp spikes at tasks 20, 35, and 41.",
    caption:
      "The task distribution at generation 0 and generation 100, with three models trained on tasks 20, 35, and 41. From the competition report.",
  },
  "mcm-sensitivity": {
    img: { src: "/images/mcm-sensitivity.webp", width: 1261, height: 1070 },
    alt: "Bar chart of linear and rank correlation between each of 22 model parameters and the final state of charge. The largest bars are negative for network and processor draw terms and positive for battery capacity; thermal parameters are near zero.",
    caption:
      "Linear and rank correlation of each parameter with the state of charge after 16 hours, from 10⁴ Monte Carlo samples. Negative values mean faster drain.",
  },
  "mcm-soc": {
    img: { src: "/images/mcm-soc.webp", width: 1261, height: 1360 },
    alt: "Line plot of battery percentage over 16 hours. It falls slowly for the first five hours, then in steep steps, reaching zero at about 11 hours.",
    caption:
      "Battery percentage over one simulated day of heavy use, reaching empty at about 11 hours. We mislabeled the y-axis in the original plot. The curve shows state of charge.",
  },
  "seatrout-forecast": {
    img: { src: "/images/seatrout-forecast.webp", width: 893, height: 490 },
    alt: "Line chart of Gulf seatrout biomass from 2000 to 2023, declining from about 74,000 to 52,000 model units, then four 10-year forecasts. Status quo and plus or minus 20% effort keep declining; only the F_MSY scenario rises toward the B_MSY line.",
    caption:
      "Historical biomass (2000–2023) and 10-year forecasts at constant fishing rates. Only fishing at F_MSY (0.12/yr) moves the stock back toward B_MSY, the dashed line.",
  },
  "seatrout-validation": {
    img: { src: "/images/seatrout-validation.webp", width: 889, height: 470 },
    alt: "Line chart comparing the assessment's spawning stock biomass, in metric tons, with the scaled model biomass from 2000 to 2023. Both trend down from about 5,000 tons with similar ups and downs.",
    caption:
      "Scaled model biomass and the assessment's spawning stock biomass, which we didn't use in fitting.",
  },
  "canopy-forest": {
    img: { src: "/images/canopy-forest.webp", width: 1100, height: 1095 },
    alt: "Map of an 800 by 800 meter simulated forest. Gray and orange dots mark trees, with orange ones ripe. Blue and red outlines show the two monkeys' core ranges, which overlap heavily around a central star. Thin blue and red lines trace each monkey's path for one day.",
    caption:
      "One simulated day in the dry season. Outlines are each monkey's 60% core range, thin lines are its path, orange dots are ripe trees, and the star is the shared sleeping site.",
  },
  "canopy-talking": {
    img: { src: "/images/canopy-talking.webp", width: 1400, height: 751 },
    alt: "Bar chart of pair intake compared with a silent pair. Talking adds 3.1% in the dry season and 3.6% in the wet; rich talk adds 3.2% and 4.4%; an oracle that knows every tree adds 39.6% and 21.2%.",
    caption:
      "Change in food intake relative to a silent pair in the same forest. The oracle knows every tree. Means over 20 simulated forests with 95% intervals.",
  },
  "canopy-spacing-noise": {
    img: { src: "/images/canopy-spacing-noise.webp", width: 1400, height: 907 },
    alt: "Heatmap of pair intake with preferred spacing on the x-axis from 0.25 to 2.5 hearing ranges and honest noise on the y-axis from 0 to 0.5. Color darkens from left to right but barely changes from bottom to top. A line marking the best spacing in each row stays at 2 to 2.5.",
    caption:
      "Food intake by preferred spacing and message noise. The line marks the best spacing at each noise level. Dry season, simulated.",
  },
  "canopy-meanfield": {
    img: { src: "/images/canopy-meanfield.webp", width: 1100, height: 954 },
    alt: "Scatter plot of the simulated feeding share against the three-ODE prediction for 320 runs with different detail and noise settings. The points fall tightly along the diagonal from 0.34 to 0.51.",
    caption:
      "Share of time spent feeding, as predicted by the three ODEs and as measured in 320 runs of the full simulation.",
  },
  "crutch-assembly": {
    img: { src: "/images/crutch-assembly.webp", width: 1200, height: 1424 },
    alt: "Two Onshape renders of the crutch side by side: on the left collapsed, with the leg tucked into the lower frame; on the right fully extended, with the gray leg reaching well below the frame. Both have a padded shoulder rest, a hand grip between two blue aluminum frame rails, and rows of pin holes.",
    caption:
      "The Onshape assembly, collapsed (left) and fully extended (right).",
  },
  "crutch-drawing": {
    img: { src: "/images/crutch-drawing.webp", width: 1600, height: 1234 },
    alt: "Multiview engineering drawing of the left upper frame with an overall height of 926.89 mm, 172.1 degree bends, a 19 mm tube diameter, and 10 mm pin holes toleranced at plus or minus 0.01 mm.",
    caption:
      "Multiview drawing of the left upper frame. Pin holes are held to ±0.01 mm.",
  },
  "biceps-prototype": {
    img: { src: "/images/biceps-prototype.webp", width: 1400, height: 1050 },
    photo: true,
    alt: "Prototyping parts laid out on a wooden table: three synthetic radius bones, a 1.8 mm drill bit with yellow end caps, a blue-handled knotless suture anchor inserter, a cortical button threaded with sutures, and a suture anchor with long suture tails.",
    caption:
      "Parts for the first bench builds: synthetic radii, a 1.8 mm drill bit, a suture anchor inserter, a cortical button with sutures, and a suture anchor.",
  },
  "vo2max-example": {
    img: { src: "/images/vo2max-example.webp", width: 1400, height: 700 },
    alt: "Line plot of oxygen uptake over a 17-minute treadmill test. The model sees only the first nine minutes or so, up to 80% of predicted maximum heart rate. Its fitted curve follows the later breaths it never saw, and it predicts a VO2max of 54.6 with a 90% interval that includes the measured 57.7.",
    caption:
      "One treadmill test, stopped at 80% of predicted maximum heart rate. The model sees only the shaded part.",
  },
  "movement-discrimination": {
    img: { src: "/images/movement-discrimination.webp", width: 1400, height: 534 },
    alt: "Dot plot of the C-index in the 2013–14 cohort with 95% intervals. Age and sex: 0.668. Age, sex, and wrist movement: 0.744. Age, sex, and 17 clinical factors: 0.754. Everything: 0.782.",
    caption:
      "How well each model ranked mortality risk in the 2013–14 cohort, with 95% intervals.",
  },
  "rare-beats": {
    img: { src: "/images/rare-beats.webp", width: 1400, height: 1342 },
    alt: "Grid of overlaid heartbeats for four conditions, with columns for real unseen patients, the diffusion model, and the GAN. The diffusion beats vary about as much as the real ones, and the GAN beats look more alike.",
    caption:
      "Real beats from unseen patients beside beats from the diffusion model and the GAN, for four conditions.",
  },
  "pass-value-example": {
    img: { src: "/images/pass-value-example.webp", width: 1388, height: 1503 },
    alt: "Diagram of half a soccer pitch at the moment of a pass by Nicolò Barella at Euro 2024. Lines run from the passer to eight teammates, each labeled with the chance the pass arrives and its value. The pass he played, into the penalty area, had a 49% chance of arriving and the highest value.",
    caption:
      "A pass by Nicolò Barella at Euro 2024, with the model's rating of each option. Data from StatsBomb.",
  },
  "paperedge-decay": {
    img: { src: "/images/paperedge-decay.webp", width: 1344, height: 614 },
    alt: "Line plot of return per bet after fees against seconds between the play and the bet. It falls from 13.2% with no delay to 5.2% after 10 seconds, 1.4% after 30, and 0.5% after 60, with a 95% range that includes zero from about 10 seconds on.",
    caption:
      "Return after fees by how long after the play the bet is placed. The shaded area is the 95% range.",
  },
  "air-time-error": {
    img: { src: "/images/air-time-error.webp", width: 1400, height: 700 },
    alt: "Line plot of the average distance between predicted and true player positions, by time since the throw. After one second the model misses by 0.5 yards, against 1.7 for sending the receiver to the ball and 1.8 for constant velocity. After two seconds it is 1.5 yards, against 4.4 and 4.8.",
    caption:
      "Average miss on the 2,050 test plays by time since the throw. Only 160 of them lasted longer than two seconds.",
  },
  "cfr-convergence": {
    img: { src: "/images/cfr-convergence.webp", width: 1200, height: 675 },
    alt: "Log-log plot of exploitability against tree nodes visited in Leduc poker for four algorithms. After about 7 million nodes, sampled CFR is near 0.04 chips per hand, vanilla CFR near 0.007, and CFR+ and DCFR below 0.0001, with DCFR lowest.",
    caption:
      "Exploitability in Leduc poker against work done, for four versions of the algorithm.",
  },
};

export function WorkFigure({ name, n, wide }) {
  const f = FIGURES[name];
  if (!f) return null;
  return (
    <Figure n={n} caption={f.caption} wide={wide} photo={f.photo} plate={!f.photo}>
      <FigureArt name={name} />
    </Figure>
  );
}

// The image alone, without the numbered caption (used in previews).
export function FigureArt({ name }) {
  const f = FIGURES[name];
  if (!f) return null;
  const { img } = f;
  return <img src={img.src} width={img.width} height={img.height} alt={f.alt} loading="lazy" decoding="async" />;
}
