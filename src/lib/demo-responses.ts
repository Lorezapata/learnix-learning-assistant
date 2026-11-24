export type Source = { title: string; url?: string };
export type DemoAnswer = {
  topic: string;
  body: string[];
  sources: Source[];
  why: string;
  followUps: string[];
};

const ANSWERS: { keys: string[]; answer: DemoAnswer }[] = [
  {
    keys: ["html"],
    answer: {
      topic: "HTML",
      body: [
        "HTML (HyperText Markup Language) describes the structure of a web page. Think of it as the skeleton: it says what each piece of content is — a heading, a paragraph, a link, an image.",
        "Step 1 — Elements: content is wrapped in tags like <h1> or <p>. Step 2 — Nesting: elements sit inside each other, forming a tree. Step 3 — Semantics: choosing meaningful tags (<nav>, <article>) helps browsers, search engines and screen readers understand the page.",
        "Try it: write a page with one heading, one paragraph and one link, then open it in your browser.",
      ],
      sources: [
        { title: "MDN Web Docs — HTML basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics" },
        { title: "WHATWG — HTML Living Standard", url: "https://html.spec.whatwg.org/" },
      ],
      why: "The explanation starts from a single analogy, then breaks the topic into three small concepts, and ends with a hands-on exercise so you can verify it yourself. Sources are the official specification and a widely used reference.",
      followUps: ["What is the difference between semantic and non-semantic HTML?", "How do HTML and CSS work together?", "What makes a web page accessible?"],
    },
  },
  {
    keys: ["css", "style"],
    answer: {
      topic: "CSS",
      body: [
        "CSS (Cascading Style Sheets) controls how HTML looks: colors, spacing, fonts and layout.",
        "Step 1 — Selectors choose which elements to style. Step 2 — Properties and values describe the style (color: blue). Step 3 — The cascade decides which rule wins when several apply, based on specificity and order.",
        "Try it: give a paragraph a color, then add a second, more specific rule and observe which one wins.",
      ],
      sources: [
        { title: "MDN Web Docs — CSS first steps", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps" },
        { title: "W3C — CSS specifications", url: "https://www.w3.org/Style/CSS/" },
      ],
      why: "The cascade is the concept learners most often misunderstand, so the answer isolates it as its own step and invites an experiment instead of memorization.",
      followUps: ["What is CSS specificity?", "When should I use Flexbox vs. Grid?", "What is the box model?"],
    },
  },
  {
    keys: ["javascript", "js", "programming", "code"],
    answer: {
      topic: "JavaScript",
      body: [
        "JavaScript is the programming language of the web. Where HTML is structure and CSS is appearance, JavaScript is behavior — it reacts to what the user does.",
        "Step 1 — Variables store values. Step 2 — Functions group instructions you can reuse. Step 3 — Events (like a click) trigger functions, which can change the page.",
        "Try it: write a function that shows an alert when a button is clicked, then change it to update text on the page instead.",
      ],
      sources: [
        { title: "MDN Web Docs — JavaScript guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
        { title: "ECMA-262 — ECMAScript Language Specification", url: "https://tc39.es/ecma262/" },
      ],
      why: "Programming topics are easier when connected to something visible. The answer links each concept to a concrete effect on the page and suggests a small, testable exercise.",
      followUps: ["What is the difference between let, const and var?", "How does the browser run JavaScript?", "What is an event listener?"],
    },
  },
  {
    keys: ["critical", "verify", "analyze", "analyse", "information", "fake", "evidence"],
    answer: {
      topic: "Critical thinking",
      body: [
        "Verifying information means checking a claim before accepting it. A simple method is the SIFT approach.",
        "Stop — notice your first reaction. Investigate the source — who published it and why? Find better coverage — do other reliable sources say the same? Trace claims to the original — quotes and data should lead back to where they came from.",
        "Try it: take one headline you saw today and apply the four steps. Write down what you found.",
      ],
      sources: [
        { title: "Mike Caulfield — SIFT (The Four Moves)", url: "https://hapgood.us/2019/06/19/sift-the-four-moves/" },
        { title: "Stanford History Education Group — Civic Online Reasoning", url: "https://cor.inquirygroup.org/" },
      ],
      why: "Instead of telling you what is true, the answer gives you a repeatable method so you can judge information independently.",
      followUps: ["How can I tell if a website is reliable?", "What is confirmation bias?", "How do I read a scientific study critically?"],
    },
  },
  {
    keys: ["science", "scientific", "photosynthesis", "physics", "biology", "new today", "teach"],
    answer: {
      topic: "Photosynthesis",
      body: [
        "Here is something new: photosynthesis is how plants turn light into food.",
        "Step 1 — Leaves absorb sunlight using chlorophyll. Step 2 — That energy splits water and combines its hydrogen with carbon dioxide from the air. Step 3 — The result is glucose (energy for the plant) and oxygen, which is released.",
        "Simple summary: light + water + carbon dioxide → sugar + oxygen.",
      ],
      sources: [
        { title: "Khan Academy — Photosynthesis", url: "https://www.khanacademy.org/science/biology/photosynthesis-in-plants" },
        { title: "Encyclopaedia Britannica — Photosynthesis", url: "https://www.britannica.com/science/photosynthesis" },
      ],
      why: "A scientific process is easier to remember as a sequence of cause and effect, followed by a one-line summary you can check against the sources.",
      followUps: ["Why are most plants green?", "What happens to photosynthesis at night?", "How does photosynthesis affect the climate?"],
    },
  },
  {
    keys: ["concept", "simple", "complex", "explain"],
    answer: {
      topic: "Learning complex concepts",
      body: [
        "A good way to understand any complex concept is the Feynman technique.",
        "Step 1 — Pick the concept and write its name. Step 2 — Explain it as if to a 12-year-old, in plain words. Step 3 — Find the gaps where you got stuck and return to the material. Step 4 — Simplify and use an analogy.",
        "Tell me which concept you'd like to explore and we can walk through these steps together.",
      ],
      sources: [
        { title: "Farnam Street — The Feynman Technique", url: "https://fs.blog/feynman-technique/" },
      ],
      why: "Rather than explaining one concept for you, the answer gives a method you can reuse for any topic — supporting your thinking instead of replacing it.",
      followUps: ["Can you explain inflation in simple terms?", "Can you explain how the internet works?", "Why are analogies useful for learning?"],
    },
  },
];

const FALLBACK: DemoAnswer = {
  topic: "General",
  body: [
    "This demonstration version only includes prepared answers about HTML, CSS, JavaScript, critical thinking and science.",
    "A good starting point for any new topic: write down what you already know, list three questions you have, and look for one introductory source from a recognized institution.",
  ],
  sources: [],
  why: "No prepared demonstration content matched your question, so the answer offers a general learning strategy instead of inventing facts or citations.",
  followUps: ["Help me understand a programming topic.", "Help me analyze and verify information.", "Teach me something new today."],
};

export const ERROR_TRIGGER = /simulate error|\berror\b/i;

export function findDemoAnswer(question: string): DemoAnswer {
  const q = question.toLowerCase();
  for (const { keys, answer } of ANSWERS) {
    if (keys.some((k) => new RegExp(`\\b${k}`).test(q))) return answer;
  }
  return FALLBACK;
}

export const SUGGESTIONS = [
  "Explain a complex concept in simple terms.",
  "Help me understand a programming topic.",
  "Teach me something new today.",
  "Help me analyze and verify information.",
];

export const CRITICAL_PROMPTS = [
  "Can you explain this concept in your own words?",
  "What evidence supports this explanation?",
  "What assumptions are being made?",
  "Would you like to explore another perspective?",
];
