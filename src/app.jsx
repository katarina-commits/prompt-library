import { useState } from "react";

const categories = [
  {
    id: "audit",
    label: "IT Audit & Work",
    emoji: "🏢",
    color: "#1a1a2e",
    accent: "#4f8ef7",
    prompts: [
      {
        title: "Draft Audit Finding",
        description: "Turn raw notes into a structured finding",
        prompt: `I need help drafting an audit finding. Here are my raw notes and test results:

[PASTE YOUR NOTES HERE]

Please structure this as a formal finding with:
- Condition (what we found)
- Criteria (what should exist)
- Cause (why it happened)
- Effect / Risk (business impact)
- Recommendation (what to fix)

Keep the tone professional and appropriate for an IT audit report.`,
      },
      {
        title: "Generate ITGC Test Program",
        description: "Build a test plan from a system/process description",
        prompt: `Please generate a draft ITGC audit test program for the following system/process in scope:

System/Process: [DESCRIBE HERE]
Environment: [e.g. cloud ERP, on-prem, SaaS]
Relevant frameworks: [SOX / COBIT / NIST / other]

Include:
- Control objectives
- Test steps for each control
- Suggested sample sizes
- Evidence to request
- Key risks being addressed`,
      },
      {
        title: "Draft Workpaper Narrative",
        description: "Turn evidence into a workpaper conclusion",
        prompt: `Please draft a workpaper narrative based on the following:

Control being tested: [DESCRIBE CONTROL]
Evidence collected: [DESCRIBE WHAT YOU OBTAINED]
Sample tested: [SIZE AND SELECTION METHOD]
Exceptions noted: [ANY ISSUES OR "NONE"]

Write a clear narrative explaining what was tested, how it was tested, what was observed, and the conclusion on control effectiveness.`,
      },
      {
        title: "Sharpen a Finding's Risk Impact",
        description: "Make risk language more compelling for management",
        prompt: `Please review and improve the following audit finding. The risk impact statement needs to be stronger and more compelling for a management/executive audience.

Current finding:
[PASTE FINDING HERE]

Please:
1. Strengthen the Effect/Risk section to clearly articulate business impact
2. Adjust language for an executive audience (less technical, more risk-focused)
3. Ensure the recommendation is actionable and specific
4. Keep the overall tone professional`,
      },
      {
        title: "Stakeholder Follow-Up Email",
        description: "Professional nudge for outstanding evidence",
        prompt: `Please draft a professional follow-up email to a stakeholder who has not provided requested audit evidence.

Context:
- Stakeholder role: [e.g. IT Manager, System Owner]
- Evidence requested: [DESCRIBE]
- Originally requested: [DATE]
- Deadline impact: [e.g. delays fieldwork completion]
- Tone needed: [professional and firm / polite nudge / escalation warning]

Keep it concise and action-oriented.`,
      },
      {
        title: "Audit Interview Questions",
        description: "Walkthrough questions for a specific role/control area",
        prompt: `Please generate a list of audit walkthrough interview questions for the following:

Interviewee role: [e.g. IT Change Manager, Access Administrator]
Audit area: [e.g. Change Management, User Access, Incident Response]
Framework focus: [SOX / ITGC / Operational]
System/environment: [DESCRIBE]

Include questions that:
- Understand the process end-to-end
- Identify control gaps or weaknesses
- Probe for exceptions or workarounds
- Assess documentation and evidence quality`,
      },
      {
        title: "Executive Audit Summary",
        description: "Convert technical findings into board-ready language",
        prompt: `Please convert the following technical audit findings into a concise executive summary suitable for senior management or an audit committee.

Findings to summarize:
[PASTE FINDINGS HERE]

Format as:
- 2-3 sentence overall assessment
- Key findings (no more than 5 bullet points, plain language)
- Overall risk rating
- Top priority recommendation

Avoid technical jargon. Focus on business risk and impact.`,
      },
    ],
  },
  {
    id: "weekly",
    label: "Planning & Productivity",
    emoji: "🗓️",
    color: "#0f2027",
    accent: "#00c9a7",
    prompts: [
      {
        title: "Weekly Planning",
        description: "Structure your week with priorities and focus",
        prompt: `Help me plan my week. Here's my context:

**Work priorities this week:** [LIST 2-3 GOALS]
**Personal priorities this week:** [e.g. workout 3x, call mom, grocery run]
**Fixed commitments:** [meetings, appointments, events]
**Energy/constraints:** [e.g. traveling Wed, early morning meetings Tue]
**Carried over from last week:** [anything unfinished]

Please help me:
1. Identify any conflicts or overload
2. Suggest a rough day-by-day focus plan
3. Flag anything I might be underestimating
4. Give me a "top 3" if I can only accomplish three things this week`,
      },
      {
        title: "Think Through a Big Decision",
        description: "Structure a complex personal or work decision",
        prompt: `I need help thinking through the following decision:

Decision: [DESCRIBE IT]
Context: [RELEVANT BACKGROUND]
Options I'm considering: [LIST THEM]
My constraints: [TIME / MONEY / RISK TOLERANCE / OTHER]
What matters most to me: [YOUR VALUES / PRIORITIES]

Please:
1. Identify any options I may not have considered
2. Build a pros/cons framework for each option
3. Flag any assumptions I might be making
4. Give me your honest assessment of the tradeoffs
5. Suggest the key question I should answer before deciding`,
      },
      {
        title: "Project Plan from Scratch",
        description: "Build a phased plan for any goal or project",
        prompt: `Please help me build a project plan for the following:

Project/Goal: [DESCRIBE]
Deadline or timeframe: [DATE OR DURATION]
Resources available: [TIME PER WEEK / BUDGET / TEAM]
Known constraints or risks: [LIST ANY]

Create a phased plan with:
- Key milestones
- Week-by-week tasks
- Dependencies to watch
- Definition of "done" for each phase`,
      },
    ],
  },
  {
    id: "home",
    label: "Home & Family",
    emoji: "🏠",
    color: "#1a0533",
    accent: "#c77dff",
    prompts: [
      {
        title: "Weekly Meal Plan",
        description: "Get a meal plan based on your preferences",
        prompt: `Please build a weekly meal plan for my household.

Number of people: [NUMBER + AGES IF RELEVANT]
Dietary preferences/restrictions: [e.g. no pork, low carb, nut allergy]
What's in my fridge/pantry: [LIST KEY ITEMS]
Time I have to cook on weekdays: [e.g. 30 min max]
Time on weekends: [e.g. happy to cook longer]
Budget per week: [APPROXIMATE]

Please provide:
- 7 dinners
- Lunch ideas (simple/repeatable is fine)
- A consolidated grocery shopping list
- 1-2 easy meal prep suggestions for Sunday`,
      },
      {
        title: "Research a Big Purchase",
        description: "Get a smart buyer's guide for any major item",
        prompt: `I'm researching a purchase and want help making a smart decision.

Item I'm buying: [DESCRIBE]
Budget: [RANGE]
Key priorities: [e.g. durability, value, ease of use, brand reliability]
Who it's for / how it'll be used: [CONTEXT]
Timeline to buy: [URGENT / FLEXIBLE]

Please give me:
1. The 3-5 most important things to look for
2. Common mistakes buyers make
3. Questions to ask before purchasing
4. Red flags to avoid
5. Your recommended approach given my priorities`,
      },
      {
        title: "Draft a Firm Email or Letter",
        description: "Dispute, complaint, or formal request",
        prompt: `Please draft a professional but firm email/letter for the following situation:

Situation: [DESCRIBE — e.g. billing dispute, HOA issue, insurance claim, contractor problem]
What I want as an outcome: [SPECIFIC REQUEST]
Key facts: [DATES, AMOUNTS, WHAT HAPPENED]
Tone needed: [Firm / Polite / Escalating / Final notice]

Keep it concise, factual, and action-oriented. Include a clear call to action and deadline if appropriate.`,
      },
    ],
  },
  {
    id: "health",
    label: "Health & Fitness",
    emoji: "💪",
    color: "#0a1f0a",
    accent: "#57cc04",
    prompts: [
      {
        title: "Build a Workout Program",
        description: "Get a structured program tailored to your goals",
        prompt: `Please build a workout program tailored to me.

Goal: [e.g. build strength, lose fat, improve cardio, general fitness]
Experience level: [beginner / intermediate / advanced]
Days per week available: [NUMBER]
Time per session: [MINUTES]
Equipment access: [e.g. full gym / home dumbbells / bodyweight only]
Any injuries or limitations: [LIST OR "NONE"]

Please provide:
- Weekly schedule overview
- Detailed workout for each day
- Sets, reps, and rest periods
- Progression guidance (how to advance over 4-8 weeks)
- Warm-up and cool-down recommendations`,
      },
      {
        title: "Explain Health Information",
        description: "Understand lab results, medical terms, or health articles",
        prompt: `Please help me understand the following health information in plain language.

[PASTE LAB RESULTS / MEDICAL NOTE / ARTICLE / DIAGNOSIS HERE]

Please explain:
1. What this means in simple terms
2. What's considered normal vs. concerning
3. Key questions I should ask my doctor
4. Any lifestyle factors typically associated with this

Note: I understand this is for educational purposes only and not a substitute for medical advice.`,
      },
    ],
  },
  {
    id: "learning",
    label: "Learning & Growth",
    emoji: "🧠",
    color: "#1a1200",
    accent: "#ffd60a",
    prompts: [
      {
        title: "Teach Me a Topic",
        description: "Learn anything from scratch with a structured lesson",
        prompt: `I want to learn about the following topic:

Topic: [WHAT YOU WANT TO LEARN]
My current knowledge level: [NONE / BEGINNER / SOME BACKGROUND]
Why I want to learn it: [CONTEXT / GOAL]
How deep I want to go: [OVERVIEW / SOLID UNDERSTANDING / EXPERT LEVEL]
Learning style preference: [e.g. examples first, theory first, analogies, step-by-step]

Please:
1. Give me a structured overview
2. Teach the core concepts with examples
3. Highlight common misconceptions
4. Suggest what to learn next
5. Recommend 2-3 resources to go deeper`,
      },
      {
        title: "Book Debrief",
        description: "Extract key insights from a book you've read",
        prompt: `I just finished reading the following book and want to debrief it:

Book: [TITLE + AUTHOR]
My main takeaway so far: [YOUR IMPRESSION]
What I found most interesting: [SPECIFIC SECTION OR IDEA]
How I want to apply it: [CONTEXT — work / personal / creative]

Please:
1. Summarize the book's core argument and key ideas
2. Identify the 3-5 most actionable insights
3. Challenge or critique the ideas where relevant
4. Connect it to other ideas or books I might enjoy
5. Ask me 2-3 reflection questions to deepen my thinking`,
      },
      {
        title: "Prep for a Difficult Conversation",
        description: "Think through a hard talk before you have it",
        prompt: `I need to prepare for a difficult conversation.

Who I'm talking to: [RELATIONSHIP — e.g. manager, colleague, family member]
What the conversation is about: [TOPIC]
What outcome I want: [YOUR GOAL]
What I'm worried might happen: [CONCERNS]
My communication style: [e.g. direct, conflict-averse, tend to over-explain]

Please help me:
1. Clarify what I actually want to say
2. Anticipate how the other person might respond
3. Prepare for the 2-3 hardest moments in the conversation
4. Suggest an opening line or framing
5. Identify what NOT to say`,
      },
    ],
  },
];

export default function PromptLibrary() {
  const [activeCategory, setActiveCategory] = useState("audit");
  const [copiedId, setCopiedId] = useState(null);
  const [expandedPrompt, setExpandedPrompt] = useState(null);

  const currentCategory = categories.find((c) => c.id === activeCategory);

  const copyPrompt = (prompt, id) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", minHeight: "100vh", background: "#0d0d0d", color: "#e8e8e0" }}>
      {/* Header */}
      <div style={{
        padding: "32px 24px 20px",
        borderBottom: "1px solid #222",
        background: "linear-gradient(180deg, #111 0%, #0d0d0d 100%)"
      }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#666", marginBottom: 8 }}>Personal</p>
          <h1 style={{ fontSize: 28, fontWeight: 400, margin: 0, color: "#f0f0e8", letterSpacing: "-0.02em" }}>
            Prompt Library
          </h1>
          <p style={{ fontSize: 14, color: "#666", marginTop: 6, fontFamily: "system-ui, sans-serif" }}>
            Your reusable Claude prompts — copy, paste, fill in the brackets.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ borderBottom: "1px solid #1e1e1e", background: "#0d0d0d", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", overflowX: "auto", gap: 0, padding: "0 24px" }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setExpandedPrompt(null); }}
              style={{
                background: "none",
                border: "none",
                padding: "14px 16px",
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "system-ui, sans-serif",
                whiteSpace: "nowrap",
                color: activeCategory === cat.id ? cat.accent : "#555",
                borderBottom: activeCategory === cat.id ? `2px solid ${cat.accent}` : "2px solid transparent",
                transition: "all 0.15s",
                fontWeight: activeCategory === cat.id ? 600 : 400,
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Cards */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "24px 24px 48px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {currentCategory.prompts.map((prompt, i) => {
            const id = `${activeCategory}-${i}`;
            const isExpanded = expandedPrompt === id;
            const isCopied = copiedId === id;

            return (
              <div
                key={id}
                style={{
                  background: "#111",
                  border: `1px solid ${isExpanded ? currentCategory.accent + "44" : "#1e1e1e"}`,
                  borderRadius: 8,
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}
              >
                {/* Card Header */}
                <div
                  onClick={() => setExpandedPrompt(isExpanded ? null : id)}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: "#e8e8e0", marginBottom: 3 }}>
                      {prompt.title}
                    </div>
                    <div style={{ fontSize: 12, color: "#555", fontFamily: "system-ui, sans-serif" }}>
                      {prompt.description}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 18,
                    color: "#333",
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                    flexShrink: 0,
                  }}>
                    ▾
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div style={{ padding: "0 20px 20px" }}>
                    <div style={{
                      background: "#0a0a0a",
                      border: "1px solid #1e1e1e",
                      borderRadius: 6,
                      padding: "16px",
                      fontFamily: "'Courier New', monospace",
                      fontSize: 12.5,
                      lineHeight: 1.7,
                      color: "#aaa",
                      whiteSpace: "pre-wrap",
                      marginBottom: 12,
                      maxHeight: 320,
                      overflowY: "auto",
                    }}>
                      {prompt.prompt}
                    </div>
                    <button
                      onClick={() => copyPrompt(prompt.prompt, id)}
                      style={{
                        background: isCopied ? currentCategory.accent + "22" : "transparent",
                        border: `1px solid ${isCopied ? currentCategory.accent : "#333"}`,
                        borderRadius: 6,
                        padding: "8px 16px",
                        fontSize: 12,
                        fontFamily: "system-ui, sans-serif",
                        color: isCopied ? currentCategory.accent : "#888",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {isCopied ? "✓ Copied!" : "Copy prompt"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer tip */}
        <div style={{
          marginTop: 32,
          padding: "16px 20px",
          background: "#0f0f0f",
          border: "1px solid #1a1a1a",
          borderRadius: 8,
          fontSize: 12,
          color: "#444",
          fontFamily: "system-ui, sans-serif",
          lineHeight: 1.6,
        }}>
          💡 <strong style={{ color: "#555" }}>Pro tip:</strong> Create a Claude Project for each category above. Paste your prompt there, fill in the brackets, and Claude will build context over time so you need to explain less.
        </div>
      </div>
    </div>
  );
}
