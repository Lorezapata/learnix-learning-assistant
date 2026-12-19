# Learnix Learning Assistant

# LEARNIX — Ethical AI Autonomous Learning Platform

## PROJECT OVERVIEW

Build a modern, responsive web application called **LEARNIX**, an AI-powered autonomous learning platform.

**Tagline:** "Learn at your own pace. Think for yourself."

LEARNIX is an educational assistant designed to help people learn independently, explore different subjects, understand complex concepts, develop critical thinking, and verify information through reliable sources.

The platform must encourage users to understand and solve problems rather than simply depend on AI-generated answers.

Its central philosophy is:

**AI should support human learning, not replace human thinking.**

IMPORTANT: This is the first MVP version. Build a complete and functional frontend using simulated AI responses. Do not connect external AI models, APIs, databases, authentication systems, or backend services yet.

---

# 1. VISUAL IDENTITY AND DESIGN SYSTEM

Create a premium futuristic interface inspired by Cyberpunk and Glassmorphism.

The interface should feel like a sophisticated learning technology platform, not a gaming website.

### Color palette

- Primary background: #070B19
- Secondary background: #10172A
- Card surfaces: rgba(255,255,255,0.05)
- Neon cyan: #00D9FF
- Electric violet: #A855F7
- Neon pink: #F052A8
- Primary text: #F1F5F9
- Secondary text: #94A3B8
- Success: #36D399
- Warning: #FBBF24

### Design characteristics

- Dark interface by default.
- Glassmorphism cards with translucent backgrounds.
- Subtle backdrop blur.
- Thin neon borders.
- Cyan and violet gradient accents.
- Soft glowing shadows.
- Modern typography.
- Minimalist icons.
- Smooth transitions and subtle animations.
- Clear visual hierarchy.
- Excellent readability and accessibility.

Avoid excessive neon effects, unnecessary visual elements, and distracting animations.

The interface must be responsive on desktop, tablet, and mobile.

---

# 2. APPLICATION STRUCTURE

Build a dashboard with three main areas:

### A. Sidebar navigation

Include:

- LEARNIX logo and brand name.
- Button: "+ New conversation".
- Navigation item: "Learning Assistant".
- Section: "Conversation History".
- List of previous conversations.
- Navigation item: "Ethics & Privacy".
- Button: "Talk to a Coach".

The sidebar should have a translucent glass effect.

On mobile, transform the sidebar into a responsive navigation drawer.

### B. Main workspace

This is the central learning environment.

Include:
- Welcome message.
- AI assistant identity.
- Permanent AI disclosure notice.
- Suggested learning questions.
- Conversation interface.
- Message input field.

### C. Information panel

When appropriate, display a secondary panel containing:
- Sources and references.
- Learning suggestions.
- Explanation of the answer.
- Relevant limitations.

Do not overcrowd the main interface.

---

# 3. LEARNING ASSISTANT

Create a conversational AI interface focused on autonomous learning.

### Welcome screen

Display:

"Welcome to LEARNIX"

"Your learning journey starts here. Explore ideas, understand complex topics, and develop your knowledge at your own pace."

Show four interactive suggestion cards:

1. "Explain a complex concept in simple terms."
2. "Help me understand a programming topic."
3. "Teach me something new today."
4. "Help me analyze and verify information."

Selecting a card should automatically populate or submit the corresponding question.

### Message input

Create a message composer at the bottom of the conversation.

Requirements:
- Placeholder: "What would you like to learn today?"
- Send button with an icon.
- Enter sends the message.
- Shift + Enter creates a new line.
- Empty messages cannot be submitted.
- Input must be responsive.

### Simulated AI interaction

Since there is no real AI model connected yet, create predefined demonstration responses.

When a user submits a question:

1. Display the user's message.
2. Show a loading state with the text "LEARNIX is thinking..."
3. Display a simulated answer after a short delay.
4. Show the answer's sources.
5. Show a brief explanation of the answer.

Create several predefined response examples for educational topics such as HTML, CSS, JavaScript, critical thinking, and scientific concepts.

Do not pretend that a real AI model is connected.

Clearly identify simulated responses as demonstration content.

---

# 4. FOUR INTERACTION STATES

Implement and visually distinguish all four states.

### State 1: Empty

- Welcome screen.
- Learning suggestions.
- Clear input field.
- Brief explanation of LEARNIX.

### State 2: Loading

Display an animated indicator and:

"Analyzing your question..."

Use subtle animated dots.

### State 3: Answer with sources

Every simulated answer must include:

- "AI-generated response" label.
- Main explanation.
- Sources consulted.
- Clickable source links when available.
- "Why this answer?" section.
- Brief explanation of the reasoning criteria.
- Copy response button.

Never invent sources or citations.

If a source is unavailable, explicitly display:

"No verifiable sources available for this response."

### State 4: Error

Display:

"We couldn't generate a reliable response."

Provide:
- Try again.
- Rephrase your question.
- Talk to a Coach.

Do not display fabricated answers or references in an error state.

---

# 5. AUTONOMOUS LEARNING FEATURES

LEARNIX should encourage independent learning.

Include a small learning support area with:

### Learning suggestions

After each simulated response, display two or three relevant follow-up questions.

### Critical thinking

Include prompts such as:
- "Can you explain this concept in your own words?"
- "What evidence supports this explanation?"
- "What assumptions are being made?"
- "Would you like to explore another perspective?"

### Learning approach

Prefer explanations that:
- Break complex topics into smaller concepts

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/765294cb-0df3-4cd5-b846-88956dfd57ad).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
