/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Metrics Mesa: UX metrics, funnels & A/B tests */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ux-metrics",
    world: "w29",
    title: "Measuring Usability",
    demo: "uxmetrics",
    blurb: "Turn \"it feels better\" into numbers: task success, time and SUS.",
    body: [
      "Classic usability metrics: <b>task success rate</b> (did they finish?), <b>time on task</b>, <b>errors</b>, and a satisfaction score. The <b>System Usability Scale (SUS)</b> is a 10-question survey scored from 0 to 100; the average across many products is about <b>68</b>, so above 68 is better than average and above 80 is very good.",
      "For products, Google's <b>HEART</b> framework picks metrics in five areas: <b>Happiness</b>, <b>Engagement</b>, <b>Adoption</b>, <b>Retention</b> and <b>Task success</b>. For each, set a goal, a signal you can observe, and a metric. Measure before and after a redesign, so you can show the change worked.",
    ],
    keyPoints: [
      "Task success, time on task, errors, satisfaction.",
      "SUS: 0 to 100, average about 68.",
      "HEART: Happiness, Engagement, Adoption, Retention, Task success.",
    ],
    hint: "Answer the 10 SUS questions as if you were rating an app, and watch the score and grade.",
    quiz: [
      {
        question: "Your redesign scores 74 on SUS. What does that tell you?",
        options: ["It's above the average of about 68", "It's a failing grade", "74% of users liked it"],
        answer: 0,
        wrong: ["", "68 is average; 74 is above.", "SUS is a score, not a percentage of people."],
        why: "Compare it with your old design's score to show improvement.",
      },
      {
        question: "Which pair best shows a checkout redesign worked?",
        options: [
          "Number of colours before and after",
          "Task success rate and time to complete checkout, before and after",
          "How many designers worked on it",
        ],
        answer: 1,
        wrong: ["Not an outcome.", "", "Effort isn't outcome."],
        why: "Measure the behaviour the design was meant to improve.",
      },
      {
        question: "In HEART, what does Retention measure?",
        options: [
          "Whether people come back over time",
          "How long a page takes to load",
          "How many people sign up",
        ],
        answer: 0,
        wrong: ["", "That's performance.", "That's Adoption."],
        why: "Retention is about returning, for example the percentage still active after 7 days.",
      },
    ],
    mission: {
      title: "Baseline your app",
      steps: [
        "Run 3 people through one key task and record success and time",
        "Have each fill in the SUS survey and compute the score",
        "Write one HEART goal, signal and metric for your app",
      ],
    },
    links: [
      {
        label: "MeasuringU: Measuring usability with SUS",
        url: "https://measuringu.com/sus/",
      },
      {
        label: "Google Research: The HEART framework",
        url: "https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-funnels",
    world: "w29",
    title: "Funnels & Analytics",
    demo: "uxfunnel",
    blurb: "Find the step where people give up, then find out why.",
    body: [
      "A <b>funnel</b> follows people through the steps to a goal (visit → sign up → first note → come back the next day) and shows how many make it to each step. The step with the <b>biggest drop</b> is usually your best opportunity.",
      "Analytics tell you <b>where</b> and <b>how many</b>, not <b>why</b>. Pair them with qualitative research: watch session recordings or run a quick usability test on the weak step. Track events with clear names (<code>note_created</code>), respect privacy, and avoid vanity metrics like total page views.",
    ],
    keyPoints: [
      "A funnel shows how many people reach each step to a goal.",
      "Fix the biggest drop first.",
      "Analytics say where; research says why.",
    ],
    hint: "Adjust each step's conversion rate and see which drop costs the most people.",
    quiz: [
      {
        question: "1,000 people visit, 400 sign up, 380 add a first note, 90 come back the next day. Where should you look first?",
        options: ["Visit to sign-up", "First note to coming back the next day", "Sign-up to first note"],
        answer: 1,
        wrong: ["A big drop, but expected for visitors.", "", "95% make it here; that step works."],
        why: "Only about 24% of people with a first note come back. That's the weakest step.",
      },
      {
        question: "Analytics show 60% leave on the payment page. What next?",
        options: [
          "Redesign the whole app",
          "Watch recordings or test that page with users to learn why they leave",
          "Add more colours",
        ],
        answer: 1,
        wrong: ["Too broad.", "", "Guessing."],
        why: "Numbers point to the problem; research explains it.",
      },
      {
        question: "Which is a vanity metric?",
        options: [
          "Total page views",
          "Percentage of new users who complete a first review",
          "7-day retention",
        ],
        answer: 0,
        wrong: ["", "Tied to real value.", "Tied to real value."],
        why: "Page views grow even when the product isn't working.",
      },
    ],
    mission: {
      title: "Your first funnel",
      steps: [
        "Define the 4 or 5 steps to your app's main goal",
        "Add one analytics event per step, with clear names",
        "Find the biggest drop and write one hypothesis for why",
      ],
    },
    links: [
      {
        label: "NN/g: Analytics and user experience",
        url: "https://www.nngroup.com/articles/analytics-user-experience/",
      },
      {
        label: "Google Analytics: Funnel exploration",
        url: "https://support.google.com/analytics/answer/9327974",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-ab-testing",
    world: "w29",
    title: "A/B Testing",
    demo: "uxab",
    blurb: "Test two versions on real traffic, and know when a result is real.",
    body: [
      "An <b>A/B test</b> shows version A to half your users and version B to the other half, then compares a metric such as sign-up rate. Start with a <b>hypothesis</b> (\"A clearer headline will raise sign-ups by 10%\"), pick <b>one main metric</b>, and decide the <b>sample size</b> before you start.",
      "Small samples are noisy: B can win by luck. A result is called <b>statistically significant</b> when it's unlikely to be luck (often p &lt; 0.05). Don't stop the test the moment B looks ahead (\"peeking\"); run it to the planned size. Small apps rarely have enough traffic, so use usability tests instead.",
    ],
    keyPoints: [
      "Hypothesis, one main metric, sample size decided upfront.",
      "Small samples are noisy; significance checks for luck.",
      "Don't peek and stop early; small apps should test with users instead.",
    ],
    hint: "Set the traffic and the true difference, run the test several times, and see how often luck fools you.",
    quiz: [
      {
        question: "After one day with 80 visitors, version B has 6 sign-ups and A has 3. What should you do?",
        options: [
          "Ship B, it doubled sign-ups",
          "Keep running to the planned sample size, because this could easily be luck",
          "Stop testing; A/B tests don't work",
        ],
        answer: 1,
        wrong: ["3 extra sign-ups is well within luck.", "", "They work with enough data."],
        why: "Tiny numbers swing wildly.",
      },
      {
        question: "What is 'peeking'?",
        options: [
          "Checking results often and stopping as soon as one version looks ahead",
          "Looking at a competitor's site",
          "Testing on yourself",
        ],
        answer: 0,
        wrong: ["", "", ""],
        why: "Stopping at a lucky moment greatly raises false wins.",
      },
      {
        question: "Your app has 50 users a week. Should you A/B test the onboarding?",
        options: [
          "Yes, always",
          "No, there isn't enough traffic; run a usability test with 5 people instead",
          "Only on weekends",
        ],
        answer: 1,
        wrong: ["It would take months to get a reliable answer.", "", ""],
        why: "Qualitative testing finds problems with very few people.",
      },
    ],
    mission: {
      title: "Plan an A/B test",
      steps: [
        "Write a hypothesis for one change in your app",
        "Use a sample-size calculator to see how many users you'd need",
        "Decide: A/B test, or a usability test with 5 people?",
      ],
    },
    links: [
      {
        label: "Evan Miller: Sample size calculator",
        url: "https://www.evanmiller.org/ab-testing/sample-size.html",
      },
      {
        label: "Evan Miller: How not to run an A/B test",
        url: "https://www.evanmiller.org/how-not-to-run-an-ab-test.html",
      },
    ],
  },
];

export default stops;
