// Projects without a page of their own. Each is a row in the Projects section
// that opens to its text, figure, and links. Which group a row sits in is set
// in src/sections/Projects.jsx.
//
// The first eight come from Sharad's GitHub projects write-up (Dec 2026), checked
// against each repository's README. Air Time's text and scores were updated on
// 27 Dec 2026 from its write-up, after the model was trained on real NFL plays.
// UFC Elo, Court Replay and F1 2026 come from the write-up of 1 Jan 2027.

export const PROJECTS = [
  {
    id: "early-vo2max",
    title: "Early VO2max, predicted from a partial treadmill test",
    context: "Independent project",
    period: "Dec 2026",
    text: "A VO2max test ends when the athlete can't run any further, which rules it out for many patients. I asked how much of the answer is already there if you stop early. Using 863 breath-by-breath tests from the University of Malaga, I modeled how oxygen uptake and heart rate lag behind the work being done, then used the fitted parameters to predict the final value. Stopping at 85% of predicted maximum heart rate gave a mean error of 3.21 mL/kg/min, against 4.48 for the recalibrated textbook method. Repeat tests also suggested that the lab's gas analyzer drifted between sessions, so part of what the model learns is that day's equipment. The data comes from one lab and mostly young men, and the model has not been tried on patients.",
    figure: "vo2max-example",
    repo: "https://github.com/sharadrpatel/early-vo2max",
  },
  {
    id: "movement-mortality",
    title: "Movement and mortality, from a week of wrist data",
    context: "Independent project",
    period: "Dec 2026",
    text: "The CDC's NHANES survey asked people to wear a wrist accelerometer for a week and later linked them to death records. I trained survival models on adults examined in 2011–12 and tested them on different people examined in 2013–14. With age and sex, movement ranked people about as well as 17 clinical factors did, and adding it to the clinical model raised the C-index from 0.754 to 0.782. The gain was about the same size after I removed people who were already ill or died early, though with fewer deaths its interval touched zero. The model was not equally well calibrated across ethnic groups, and none of this shows that moving more would make a given person live longer.",
    figure: "movement-discrimination",
    repo: "https://github.com/sharadrpatel/movement-mortality",
  },
  {
    id: "rare-beats",
    title: "Rare Beats, synthetic ECGs for rare heart conditions",
    context: "Independent project",
    period: "Dec 2026",
    text: "Some heart conditions are so rare that a hospital has only a few recordings to train a detector on. A popular idea is to have a generative model invent more patients. I built a diffusion model and a GAN that do this for 12-lead ECGs, then checked whether the invented patients helped find the disease in real ones. With 10 recordings, diffusion helped a little. With 30 or more, it made a detector trained from scratch worse. Pretraining the detector on ordinary ECGs beat both generators at 10 and 30 recordings and is much simpler. For four conditions that are rare in the data itself, no method was measurably better than doing nothing.",
    figure: "rare-beats",
    repo: "https://github.com/sharadrpatel/rare-beats",
  },
  {
    id: "pass-value-360",
    title: "Pass Value 360, what each passing option was worth",
    context: "Independent project",
    period: "Dec 2026",
    text: "Pass completion rewards the safe ball sideways. To judge a decision, you need to know what else was on. StatsBomb's 360 data records where every visible player stood at each pass, so I trained a small transformer to estimate how likely each option was to be chosen, how likely it was to arrive, and what it was worth in expected goals over the next 15 seconds. On two tournaments it had never seen, it found the chosen teammate 57.7% of the time from about seven options. Boosted trees with hand-made features came close, at 55.3%. One tournament is too short to rank players this way.",
    figure: "pass-value-example",
    credit: {
      text: "Data from StatsBomb",
      logo: { src: "/images/statsbomb-logo.webp", width: 720, height: 115, alt: "StatsBomb" },
    },
    repo: "https://github.com/sharadrpatel/pass-value-360",
  },
  {
    id: "paperedge",
    title: "Paperedge, NBA forecasts against a prediction market",
    context: "Independent project",
    period: "Dec 2026",
    text: "I wanted to know whether a machine learning model could beat a prediction market, so I built two for the NBA and tested them against Kalshi, with real past prices and no real money. The first forecasts each player's points, rebounds, assists, and threes. When it says 75%, it happens about 75% of the time, but Kalshi's price is still slightly better. The second follows games play by play and ties the live price. Buying at the exact moment of a play returned 13.2% after fees on paper. Thirty seconds later it was 1.4%, and nobody sees the play that early. Of the eleven rules I tested, none gives an edge I could prove and still use today.",
    figure: "paperedge-decay",
    repo: "https://github.com/sharadrpatel/paperedge",
    links: [{ label: "Read the write-up", href: "https://github.com/sharadrpatel/paperedge/blob/main/WRITEUP.md" }],
  },
  {
    id: "pocket-inference",
    title: "Pocket Inference, a language model engine in C++",
    context: "Independent project",
    period: "Dec 2026",
    text: "I wrote a language model engine in about 1,100 lines of C++ with no machine learning libraries, to see where the speed comes from. Each optimization can be switched off and measured. On a 2-core cloud machine, plain C++ generated 0.2 tokens per second. A key/value cache brought that to 5.6, vector instructions to 22.8, a second thread to 44.5, and 8-bit weights to 76.4, with almost no loss in quality. 4-bit weights reached 126 but were noticeably worse. Its output matches Hugging Face's closely. The model it runs has 135 million parameters, so it is fluent but often wrong.",
    repo: "https://github.com/sharadrpatel/pocket-inference",
  },
  {
    id: "cfr-poker",
    title: "A poker solver that learns by playing itself",
    context: "Independent project",
    period: "Dec 2026",
    text: "This C++ solver learns poker strategies by playing against itself and tracking how much it regrets each choice. I implemented four versions of the algorithm and compared them on Leduc, a small poker game used in research. After the same amount of work, the best one could be beaten for only 0.00004 chips per hand by a perfect opponent, against 0.0072 for the original algorithm. The results match the known values for both games it plays, and they are identical on any number of threads. It stores the whole game tree, so it can't scale to Texas Hold'em.",
    figure: "cfr-convergence",
    repo: "https://github.com/sharadrpatel/cfr-poker",
  },
  {
    id: "air-time",
    title: "Air Time, where NFL players run during a pass",
    context: "Independent project",
    period: "Dec 2026",
    text: "This project predicts where each player goes between the throw and the catch. The model starts from the assumption that everyone keeps moving at the same velocity and learns how to correct it. I trained it on 2023 season tracking data from the Big Data Bowl 2026. On 2,050 plays from 41 later games, its RMSE was 0.54 yards, against 1.60 for constant velocity and 1.53 for a baseline that sends the receiver to the ball. Like the competition, it's told where the ball will land and how long the pass is in the air. Long passes are the hard part: the error is 0.16 yards on passes up to one second and 0.93 on passes of two to three seconds. In the demo, you drag the ball or pick another receiver, and the model predicts how the receiver and nearest defenders react. The starting positions there are simulated, because NFL tracking data can't be shared.",
    figure: "air-time-error",
    credit: {
      text: "Data: NFL Big Data Bowl 2026 (National Football League and Kaggle), CC BY-NC 4.0. Not affiliated with the NFL.",
    },
    links: [
      { label: "Try the demo", href: "https://sharadrpatel.github.io/nfl-movement/" },
      { label: "View the code", href: "https://github.com/sharadrpatel/nfl-movement" },
    ],
  },
  {
    id: "ufc-elo",
    title: "UFC Elo, ratings that discount a lucky punch",
    context: "Independent project",
    period: "Jan 2027",
    text: "Kamaru Usman was winning his 2022 title fight until Leon Edwards knocked him out with a minute left. Ordinary Elo treats that like any other loss. I trained a model on judges' scorecards to estimate who was ahead when a fight ended, and made comeback wins move the ratings less. It gave Usman a 99% chance on the scorecards, so he loses 29 points instead of 74. On 2,079 later fights, the ratings picked 58.4% of winners, against 54.7% for plain Elo. Adding age, reach, and time off brought that to 62.9%, almost all of it from age. Sportsbooks still did better, 68.9% to 63.4% on the 1,847 fights with odds. The model knows who was behind, not whether the punch was lucky.",
    links: [
      { label: "Open the explorer", href: "https://sharadrpatel.github.io/ufc-elo/" },
      { label: "View the code", href: "https://github.com/sharadrpatel/ufc-elo" },
    ],
  },
  {
    id: "court-replay",
    title: "Court Replay, basketball video turned into a 2D play",
    context: "Independent project",
    period: "Jan 2027",
    text: "Court Replay takes a wide shot of a basketball possession, finds and follows the players, and redraws the play from above. For every frame it shows how much room each player has and what a shot from there would be worth. The shot model learned from 8,577 NBA shots with player tracking, and knowing the nearest defender made it clearly better on games it hadn't seen. It can also read jersey numbers to work out who took the shot. I tested the video side on two college possessions. In an average frame it had 8.9 of the 10 players on one and 7.4 on the busier one. I had no hand-labeled positions to check those against, so they show coverage, not accuracy. The demo plays a scripted possession, because the NBA's tracking data isn't mine to share.",
    links: [
      { label: "Try the demo", href: "https://sharadrpatel.github.io/court-replay/" },
      { label: "View the code", href: "https://github.com/sharadrpatel/court-replay" },
    ],
  },
  {
    id: "f1-2026",
    title: "F1 2026, a season you can ride along with",
    context: "Independent project",
    period: "Jan 2027",
    text: "This page covers every car in all 23 races of the 2026 Formula 1 season, and replays each race in 3D. You can sit in any driver's seat, or drive a lap yourself against a ghost set to the real fastest qualifying time. The results, grids, pit laps, and finishing gaps are real. There is no onboard telemetry in the data, so the speeds and racing lines are fitted to match them, and the circuits are drawn flat. The analysis section estimates title odds after each race and uses 1,683 comparisons between teammates to separate the driver from the car.",
    credit: {
      text: "Results from f1db (CC BY 4.0), circuit outlines from f1-circuits (MIT). Not affiliated with Formula 1.",
    },
    links: [
      { label: "Open the dashboard", href: "https://sharadrpatel.github.io/f1-2026/" },
      { label: "View the code", href: "https://github.com/sharadrpatel/f1-2026" },
    ],
  },
  {
    id: "neural-network",
    title: "Neural network from scratch",
    context: "Independent project",
    text: "I wrote a feedforward network in NumPy, without a deep learning library, and coded the forward propagation, backpropagation, and mini-batch gradient descent myself. I trained it on the MNIST handwritten digits and tracked loss and accuracy on the training and validation sets.",
  },
  {
    id: "review-bias",
    title: "Reviewer bias in club applications",
    context: "Data analysis",
    text: "I went through several years of applications to a student organization to see what predicted acceptance, and whether the order they were reviewed in changed the decision. I built scoring dashboards and recommended a blinded first round, balanced reviewer assignments, and calibration sessions for reviewers.",
  },
  {
    id: "connections",
    title: "Connections word game",
    context: "Web app",
    text: "My full-stack version of the NYT Connections puzzle, with animated tiles, guess tracking, and a global leaderboard that saves scores between sessions.",
    repo: "https://github.com/sharadrpatel/BKST_NYC",
  },
];
