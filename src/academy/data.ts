import type { Course } from './types';

export const aiPromptVaultCourse: Course = {
  "id": "ai-prompt-vault",
  "title": "AI Prompt Vault Academy",
  "subtitle": "Master AI. Create Better. Get Results.",
  "description": "A premium guided programme with detailed lessons, examples, case studies, practice labs, quizzes and reusable resources.",
  "instructor": "Digital Wealth Academy",
  "level": "Beginner",
  "totalDuration": "30+ Hours",
  "modules": [
    {
      "id": "module-1",
      "number": 1,
      "title": "Prompt Engineering Foundations",
      "description": "Build a strong foundation through detailed teaching, examples, case studies, practice and assessment.",
      "estimatedDuration": "4 Hours",
      "learningOutcomes": [
        "Explain why prompt quality changes AI output.",
        "Apply the Five-Element Prompt Framework.",
        "Build, evaluate and refine professional prompts.",
        "Use source grounding and human review."
      ],
      "lessons": [
        {
          "id": "m1-l1",
          "moduleId": "module-1",
          "number": 1,
          "title": "Why AI Gives Different Answers",
          "subtitle": "Understanding how instructions shape results",
          "duration": "55 Minutes",
          "difficulty": "Beginner",
          "xp": 120,
          "summary": "Learn why two people using the same AI tool can receive completely different answers.",
          "introduction": "Artificial intelligence responds to the full instruction it receives: the task, context, audience, examples, format and limits. It does not automatically know your situation. A weak prompt forces the system to guess, while a clear prompt gives it a better chance of producing a useful result.",
          "whyItMatters": "Understanding this relationship changes the way you use AI. Instead of blaming the tool for every weak answer, you learn to diagnose the brief, improve it and evaluate the result.",
          "objectives": [
            {
              "id": "m1l1-o1",
              "text": "Explain why identical AI tools can produce different results."
            },
            {
              "id": "m1l1-o2",
              "text": "Identify missing information in vague prompts."
            },
            {
              "id": "m1l1-o3",
              "text": "Describe how context reduces unnecessary guessing."
            },
            {
              "id": "m1l1-o4",
              "text": "Improve a weak prompt before submitting it."
            }
          ],
          "keyTakeaways": [
            "AI works from the information you provide.",
            "Vague prompts create more assumptions.",
            "Specific prompts improve relevance and usability.",
            "A polished answer still requires human review."
          ],
          "proTip": "Before sending a prompt, ask whether a capable new employee could complete the task using only the information you supplied.",
          "sections": [
            {
              "id": "m1l1-s1",
              "type": "text",
              "eyebrow": "OPENING STORY",
              "title": "Two People, One Tool, Two Results",
              "introduction": "Imagine two business owners opening the same AI tool.",
              "paragraphs": [
                {
                  "id": "m1l1-p1",
                  "text": "The first types: “Write a marketing post.” The AI does not know the business, audience, platform, offer, tone or desired length. It produces a broad, generic answer."
                },
                {
                  "id": "m1l1-p2",
                  "text": "The second writes: “Act as a social media strategist. Create a friendly Instagram caption for a Windhoek beauty salon promoting a weekend hair special to working women aged 25 to 45. Keep it under 120 words, include a clear booking call to action and add five relevant hashtags.”"
                },
                {
                  "id": "m1l1-p3",
                  "text": "The second result is usually stronger because the prompt supplies a role, business context, target audience, platform, offer, tone, length and action."
                },
                {
                  "id": "m1l1-p4",
                  "text": "The second user did not unlock a better AI. The second user gave a better brief."
                }
              ]
            },
            {
              "id": "m1l1-s2",
              "type": "comparison",
              "comparison": {
                "id": "m1l1-c1",
                "title": "Weak Prompt Versus Professional Prompt",
                "leftLabel": "Weak",
                "leftContent": "Write about productivity.",
                "rightLabel": "Professional",
                "rightContent": "Act as a workplace productivity coach. Write a LinkedIn post for busy team leaders explaining three practical ways to reduce meeting overload. Use a confident but helpful tone, keep it under 180 words and finish with a question that encourages comments.",
                "explanation": "The professional prompt defines the role, audience, topic, channel, tone, length and desired ending."
              }
            },
            {
              "id": "m1l1-s3",
              "type": "text",
              "eyebrow": "CORE TEACHING",
              "title": "What Happens When Information Is Missing?",
              "paragraphs": [
                {
                  "id": "m1l1-p5",
                  "text": "When a prompt is incomplete, AI often fills the gaps using patterns that appear probable. If you request an email without identifying the recipient, it must guess whether the message is for a customer, manager, supplier or friend."
                },
                {
                  "id": "m1l1-p6",
                  "text": "If you request a report without naming the audience, AI must guess whether the report should be technical, academic, executive or conversational."
                },
                {
                  "id": "m1l1-p7",
                  "text": "Every missing detail creates a decision that the AI must make for you. Some guesses may be harmless; others can make the result irrelevant or risky."
                },
                {
                  "id": "m1l1-p8",
                  "text": "Your goal is not to eliminate every possible assumption. Your goal is to provide the details that materially affect the answer."
                }
              ]
            },
            {
              "id": "m1l1-s4",
              "type": "diagram",
              "diagram": {
                "id": "m1l1-d1",
                "title": "From Prompt to Useful Output",
                "description": "A strong result usually comes from an instruction-and-refinement cycle.",
                "steps": [
                  {
                    "id": "a",
                    "title": "State the task",
                    "description": "Explain what should be done."
                  },
                  {
                    "id": "b",
                    "title": "Add context",
                    "description": "Provide relevant background."
                  },
                  {
                    "id": "c",
                    "title": "Define the audience",
                    "description": "Say who will use the result."
                  },
                  {
                    "id": "d",
                    "title": "Request a format",
                    "description": "Choose a useful structure."
                  },
                  {
                    "id": "e",
                    "title": "Review the answer",
                    "description": "Check accuracy and relevance."
                  },
                  {
                    "id": "f",
                    "title": "Refine",
                    "description": "Request targeted improvements."
                  }
                ]
              }
            },
            {
              "id": "m1l1-s5",
              "type": "case-study",
              "caseStudy": {
                "id": "m1l1-case1",
                "title": "Case Study: Weekend Salon Promotion",
                "scenario": "A salon owner wants to advertise a two-day special.",
                "challenge": "Her first prompt is only: “Advertise my salon.” The result does not mention the service, price, dates, location, audience or booking method.",
                "solution": "She rewrites the request with a role, campaign details, target audience, platform, tone and call to action.",
                "result": "The new output is specific enough to edit and publish.",
                "steps": [
                  {
                    "id": "1",
                    "title": "Original request",
                    "content": "Advertise my salon."
                  },
                  {
                    "id": "2",
                    "title": "Missing details",
                    "content": "Service, price, dates, location, customer profile, platform and booking instruction."
                  },
                  {
                    "id": "3",
                    "title": "Improved prompt",
                    "content": "Act as a social media copywriter. Create three Facebook captions for a Windhoek salon offering a weekend wig-installation special at N$450. Target women aged 20 to 45. Use an exciting but trustworthy tone, mention limited spaces and end with a WhatsApp booking call to action."
                  }
                ]
              }
            },
            {
              "id": "m1l1-s3b",
              "type": "text",
              "eyebrow": "DEEP DIVE",
              "title": "Why Context Is the Most Valuable Part of a Prompt",
              "introduction": "Context is the background information that explains the situation in which the task must be completed. Without context, AI has to guess. With useful context, it can produce an answer that is more relevant, specific and practical.",
              "paragraphs": [
                {
                  "id": "m1l1-p9",
                  "text": "Imagine receiving a phone call from someone who immediately says, “Help me.” Before you can respond properly, you would naturally need more information. You would want to know who the person is, what happened, what they have already tried and what kind of help they need. AI faces the same problem when it receives a vague prompt."
                },
                {
                  "id": "m1l1-p10",
                  "text": "Many beginners assume that an AI system already understands their business, project, audience or personal circumstances. In reality, the system mainly works from the information available in the current conversation. If the user does not mention the business, customer, goal, location or constraints, the AI cannot reliably use those details."
                },
                {
                  "id": "m1l1-p11",
                  "text": "Useful context answers the questions that would otherwise remain uncertain. It may explain who is asking, what has happened, what result is required, who will use the result, what resources are available and what limitations must be respected."
                },
                {
                  "id": "m1l1-p12",
                  "text": "Every missing detail creates a decision that the AI must make on the user’s behalf. The system may choose a tone, level of detail, structure or audience that does not match the real situation. The answer may still sound polished, but polished language is not the same as a suitable professional result."
                },
                {
                  "id": "m1l1-p13",
                  "text": "The purpose of context is not to make every prompt extremely long. The purpose is to include the information that meaningfully changes the answer. A simple request may need only one or two details, while a complex business, academic or technical task may need a fuller brief."
                },
                {
                  "id": "m1l1-p14",
                  "text": "Advanced AI users develop the habit of asking: what would a capable human assistant need to know before starting this task? The answer to that question usually reveals the most important context to include."
                }
              ]
            },
            {
              "id": "m1l1-s3c",
              "type": "text",
              "eyebrow": "CORE TEACHING",
              "title": "The Difference Between a Topic and a Task",
              "introduction": "One of the most common prompting mistakes is giving AI a topic without explaining what should be done with that topic.",
              "paragraphs": [
                {
                  "id": "m1l1-p15",
                  "text": "A topic is a subject such as productivity, customer service, sales, photosynthesis or digital marketing. A task is the specific action that must be completed, such as explain, compare, analyse, rewrite, recommend, summarise or create."
                },
                {
                  "id": "m1l1-p16",
                  "text": "For example, the prompt “customer service” contains a topic but no task. The AI does not know whether the user wants a definition, training guide, complaint response, policy, checklist, presentation or social media post."
                },
                {
                  "id": "m1l1-p17",
                  "text": "A clearer instruction would be: “Create a one-page customer-service checklist for new reception staff at a private clinic.” This prompt converts the topic into a specific task with an audience and format."
                },
                {
                  "id": "m1l1-p18",
                  "text": "Clear action verbs reduce uncertainty. Words such as analyse, compare, draft, simplify, evaluate, organise and recommend tell the AI what intellectual or practical operation it should perform."
                },
                {
                  "id": "m1l1-p19",
                  "text": "Before submitting a prompt, look for the main action. If you cannot identify what the AI is supposed to do, the instruction is probably still too broad."
                }
              ]
            },
            {
              "id": "m1l1-s3d",
              "type": "text",
              "eyebrow": "AUDIENCE AWARENESS",
              "title": "Why the Intended Audience Changes the Answer",
              "introduction": "The same information can be correct but unsuitable when it is presented to the wrong audience.",
              "paragraphs": [
                {
                  "id": "m1l1-p20",
                  "text": "An explanation written for a beginner should not assume specialist knowledge. An explanation written for an expert should not spend most of its time defining basic terms. The audience affects vocabulary, tone, examples, length and depth."
                },
                {
                  "id": "m1l1-p21",
                  "text": "Consider the request “Explain cash flow.” A school learner may need a simple definition and a household example. A small-business owner may need a practical explanation involving invoices, expenses and payment timing. A finance manager may expect ratios, forecasts and working-capital implications."
                },
                {
                  "id": "m1l1-p22",
                  "text": "Audience information can include age, professional role, level of knowledge, location, interests, concerns and the decision they need to make. Not every prompt needs all of these details, but the most relevant ones should be included."
                },
                {
                  "id": "m1l1-p23",
                  "text": "When the audience is not defined, AI tends to produce a general middle-level answer. That may be acceptable for brainstorming, but it is often too broad for teaching, persuasion, professional communication or decision support."
                }
              ]
            },
            {
              "id": "m1l1-s3e",
              "type": "text",
              "eyebrow": "OUTPUT CONTROL",
              "title": "Why Format and Constraints Improve Usability",
              "introduction": "A useful answer is not only about what the AI says. It is also about how the answer is organised and whether it fits the real-world limits of the task.",
              "paragraphs": [
                {
                  "id": "m1l1-p24",
                  "text": "Format tells the AI how the final result should be presented. Common formats include an email, table, checklist, report, lesson plan, script, proposal, timeline, comparison chart or step-by-step guide."
                },
                {
                  "id": "m1l1-p25",
                  "text": "Without a requested format, the AI may produce several long paragraphs when the user actually needs a table or a short message. The information may be correct but still difficult to use."
                },
                {
                  "id": "m1l1-p26",
                  "text": "Constraints define the boundaries of the task. They may include a word limit, budget, deadline, tone, reading level, geographic location, approved sources, legal restrictions or information that must not be included."
                },
                {
                  "id": "m1l1-p27",
                  "text": "Good constraints do not weaken creativity. They focus it. A copywriter can create a stronger advertisement when the platform, audience, offer, tone and word limit are clear."
                },
                {
                  "id": "m1l1-p28",
                  "text": "Poor constraints are either missing or unnecessarily rigid. The goal is to control the parts that matter while leaving enough room for the AI to contribute useful ideas."
                }
              ]
            },
            {
              "id": "m1l1-s3f",
              "type": "bullets",
              "eyebrow": "DIAGNOSIS",
              "title": "Seven Reasons AI Answers Feel Generic",
              "introduction": "When an answer feels weak, one or more of these information gaps is often responsible.",
              "list": {
                "items": [
                  "The prompt names a topic but does not state a clear task.",
                  "The user does not explain the purpose of the work.",
                  "The intended audience is missing or too broadly defined.",
                  "The AI is not given enough background about the situation.",
                  "No output format, length or structure is requested.",
                  "Important limitations, facts or source requirements are omitted.",
                  "The user accepts the first response without reviewing and refining it."
                ]
              }
            },
            {
              "id": "m1l1-s3g",
              "type": "callout",
              "callout": {
                "id": "m1l1-warning-1",
                "tone": "warning",
                "title": "Common Mistake: Repeating the Same Vague Prompt",
                "text": "Many new users submit the same unclear request several times and hope that the AI will eventually produce a better answer. A stronger approach is to diagnose what is missing, add the relevant context, define the audience and format, and explain what must improve."
              }
            },
            {
              "id": "m1l1-s3h",
              "type": "example",
              "eyebrow": "WORKED EXAMPLE",
              "title": "How Context Changes a Business Answer",
              "introduction": "The following example shows how a broad request becomes a usable business instruction.",
              "examples": [
                {
                  "id": "m1l1-example-1",
                  "label": "Vague prompt",
                  "prompt": "Write an advertisement for my business.",
                  "explanation": "This request does not identify the business, product, customer, platform, offer, tone, location or desired action. The AI has to guess almost everything."
                },
                {
                  "id": "m1l1-example-2",
                  "label": "Improved prompt",
                  "prompt": "Act as a social media copywriter. Write a Facebook advertisement for a Windhoek vehicle-import business promoting three 2014 Mazda Demios arriving next month. Target working adults looking for affordable and fuel-efficient vehicles. Use a trustworthy and energetic tone, mention that reservation spaces are limited, keep the advertisement under 150 words and end with a direct WhatsApp call to action.",
                  "explanation": "The improved prompt supplies a role, business type, product, location, audience, selling points, tone, length and call to action."
                }
              ]
            },
            {
              "id": "m1l1-s3i",
              "type": "example",
              "eyebrow": "WORKED EXAMPLE",
              "title": "How Audience Changes an Educational Answer",
              "introduction": "The same topic requires a different explanation for different learners.",
              "examples": [
                {
                  "id": "m1l1-example-3",
                  "label": "Broad educational prompt",
                  "prompt": "Explain photosynthesis.",
                  "explanation": "The AI does not know the learner’s age, level, required depth or preferred teaching style."
                },
                {
                  "id": "m1l1-example-4",
                  "label": "Audience-specific prompt",
                  "prompt": "Act as a patient science teacher. Explain photosynthesis to a Grade 7 learner using simple English, one everyday analogy and a five-step process. Define chlorophyll, carbon dioxide and glucose. End with three short revision questions.",
                  "explanation": "The revised prompt controls the level, language, teaching method, required concepts and assessment."
                }
              ]
            },
            {
              "id": "m1l1-s3j",
              "type": "case-study",
              "caseStudy": {
                "id": "m1l1-case2",
                "title": "Case Study: A Manager Needs a Staff Email",
                "scenario": "A manager needs to inform employees that a compulsory training session has been moved to a new date.",
                "challenge": "The first prompt says only: “Write an email about training.” The draft does not identify the employees, old date, new date, reason for the change, location or required action.",
                "solution": "The manager provides the missing facts and asks for a clear, professional email with a subject line, short explanation, new schedule and confirmation deadline.",
                "result": "The final email is concise, complete and ready for the manager to verify and send.",
                "steps": [
                  {
                    "id": "m1l1-case2-step1",
                    "title": "Clarify the purpose",
                    "content": "The email must notify employees of a schedule change and obtain confirmation."
                  },
                  {
                    "id": "m1l1-case2-step2",
                    "title": "Supply the facts",
                    "content": "Include the original date, new date, time, venue, reason for the change and response deadline."
                  },
                  {
                    "id": "m1l1-case2-step3",
                    "title": "Control the tone",
                    "content": "Request a respectful, direct and professional message without unnecessary detail."
                  },
                  {
                    "id": "m1l1-case2-step4",
                    "title": "Review before sending",
                    "content": "Verify names, dates, venue and organisational policy before distributing the email."
                  }
                ]
              }
            },
            {
              "id": "m1l1-s3k",
              "type": "text",
              "eyebrow": "ADVANCED STRATEGY",
              "title": "Treat the First Answer as a Draft",
              "introduction": "Strong AI use is usually a process of instruction, evaluation and refinement rather than a single command.",
              "paragraphs": [
                {
                  "id": "m1l1-p29",
                  "text": "The first response is valuable because it reveals how the AI interpreted the prompt. Instead of viewing an imperfect answer as failure, use it as evidence. Look at what the system understood correctly, what it misunderstood and what information was still missing."
                },
                {
                  "id": "m1l1-p30",
                  "text": "A weak follow-up says, “Make it better.” A stronger follow-up identifies the problem: “Reduce the introduction to two sentences, add two Namibia-specific examples, replace technical language with plain English and place the recommendations in a three-column table.”"
                },
                {
                  "id": "m1l1-p31",
                  "text": "Targeted refinement is more efficient because it tells the AI exactly what must change while preserving useful parts of the existing response."
                },
                {
                  "id": "m1l1-p32",
                  "text": "For important work, refinement may involve several rounds: improving structure, checking facts, adjusting tone, removing repetition and confirming that the final result meets the original purpose."
                },
                {
                  "id": "m1l1-p33",
                  "text": "Professionals remain responsible for the final product. AI can assist with drafting and revision, but the user must decide whether the result is accurate, ethical, appropriate and ready to use."
                }
              ]
            },
            {
              "id": "m1l1-s3l",
              "type": "callout",
              "callout": {
                "id": "m1l1-success-1",
                "tone": "success",
                "title": "Expert Insight",
                "text": "Experienced AI users do not judge success by whether the first answer is perfect. They judge success by whether they can guide the system toward a reliable, useful and audience-appropriate final result."
              }
            },
            {
              "id": "m1l1-s3m",
              "type": "bullets",
              "eyebrow": "QUALITY CONTROL",
              "title": "The Five-Question Review Before You Submit a Prompt",
              "introduction": "Use this checklist before asking AI to complete an important task.",
              "list": {
                "items": [
                  "What exact result do I need the AI to produce?",
                  "What background information materially changes the answer?",
                  "Who is the intended audience and what do they already know?",
                  "What format, tone, length or boundaries must the answer follow?",
                  "How will I check whether the final response is accurate and useful?"
                ]
              }
            },
            {
              "id": "m1l1-s6",
              "type": "practice",
              "eyebrow": "PRACTICE LAB",
              "title": "Turn a Vague Request Into a Useful Brief",
              "exercises": [
                {
                  "id": "m1l1-e1",
                  "title": "Find the missing information",
                  "instructions": "List at least five questions that must be answered before improving this prompt.",
                  "startingPrompt": "Write a report about sales.",
                  "hint": "Think about period, business, audience, purpose, data and format.",
                  "modelAnswer": "Which sales period? Which business or product? Who will read the report? What data should be used? What decision should the report support? Should it include a table, chart or recommendations?",
                  "placeholder": "Write the missing questions here..."
                },
                {
                  "id": "m1l1-e2",
                  "title": "Rewrite the prompt",
                  "instructions": "Create a clear professional instruction.",
                  "startingPrompt": "Write a report about sales.",
                  "modelAnswer": "Act as a business analyst. Prepare a one-page sales performance report for the owner of a small clothing store. Compare January to March revenue, identify the strongest and weakest product categories, explain two likely reasons for the pattern and provide three practical recommendations. Use clear headings and a concise table.",
                  "placeholder": "Write your improved prompt..."
                }
              ]
            },
            {
              "id": "m1l1-s7",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l1-q1",
                  "question": "Why can two users receive different results from the same AI?",
                  "options": [
                    {
                      "id": "a",
                      "text": "The AI prefers one user."
                    },
                    {
                      "id": "b",
                      "text": "Their prompts provide different context and instructions."
                    },
                    {
                      "id": "c",
                      "text": "AI is completely random."
                    },
                    {
                      "id": "d",
                      "text": "One user types faster."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Different prompts guide the system toward different assumptions, priorities and formats."
                },
                {
                  "id": "m1l1-q2",
                  "question": "What usually happens when a prompt is vague?",
                  "options": [
                    {
                      "id": "a",
                      "text": "The AI automatically knows the business."
                    },
                    {
                      "id": "b",
                      "text": "The AI makes more assumptions."
                    },
                    {
                      "id": "c",
                      "text": "The answer is always correct."
                    },
                    {
                      "id": "d",
                      "text": "The AI refuses every time."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Missing details create gaps that the system may fill using general patterns."
                },
                {
                  "id": "m1l1-q3",
                  "question": "What should happen before publishing important AI output?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Nothing."
                    },
                    {
                      "id": "b",
                      "text": "Review and verify it."
                    },
                    {
                      "id": "c",
                      "text": "Remove all context."
                    },
                    {
                      "id": "d",
                      "text": "Assume confidence means accuracy."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Human review is essential."
                }
              ]
            },
            {
              "id": "m1l1-s8",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Prompt quality strongly influences output quality.",
                "Missing details create additional assumptions.",
                "Useful prompts clarify the task, context, audience, format and constraints.",
                "The first answer should be reviewed and refined.",
                "AI output is not automatically accurate because it sounds professional."
              ]
            }
          ]
        },
        {
          "id": "m1-l2",
          "moduleId": "module-1",
          "number": 2,
          "title": "What Is Prompt Engineering?",
          "subtitle": "Prompting as a practical communication discipline",
          "duration": "55 Minutes",
          "difficulty": "Beginner",
          "xp": 140,
          "summary": "Understand prompt engineering as planning, instruction, evaluation and refinement.",
          "introduction": "Prompt engineering is the deliberate practice of designing and improving instructions for AI. A prompt may contain a question, a brief, examples, source material, rules, a requested structure and evaluation criteria.",
          "whyItMatters": "A deliberate process reduces repeated weak attempts and produces more consistent work.",
          "objectives": [
            { "id": "m1l2-o1", "text": "Define prompt engineering in practical terms." },
            { "id": "m1l2-o2", "text": "Distinguish prompt engineering from casual asking." },
            { "id": "m1l2-o3", "text": "Explain why iteration is normal." },
            { "id": "m1l2-o4", "text": "Recognise when a task should be divided into stages." }
          ],
          "keyTakeaways": [
            "Prompt engineering is structured communication.",
            "A prompt can contain instructions, data, examples and constraints.",
            "Complex work benefits from staged prompts.",
            "Evaluation is part of the process."
          ],
          "proTip": "Do not begin with ‘What should I type?’ Begin with ‘What result am I trying to create?’",
          "sections": [
            {
              "id": "m1l2-s1",
              "type": "text",
              "title": "What Prompt Engineering Really Means",
              "paragraphs": [
                { "id": "m1l2-p1-1", "text": "Prompt engineering is not a collection of secret phrases. It is the process of clarifying the outcome, gathering relevant information, writing a useful instruction and reviewing the result." },
                { "id": "m1l2-p1-2", "text": "A strong prompt may still require follow-up. Professionals often treat the first output as raw material, not a finished product." },
                { "id": "m1l2-p1-3", "text": "The purpose is not to make prompts unnecessarily long. It is to remove uncertainty that affects the result." }
              ]
            },
            {
              "id": "m1l2-s2",
              "type": "text",
              "title": "The Iteration Loop",
              "paragraphs": [
                { "id": "m1l2-p2-1", "text": "After receiving a response, inspect its accuracy, depth, tone, structure and relevance." },
                { "id": "m1l2-p2-2", "text": "Instead of saying ‘make it better,’ explain the exact weakness: reduce repetition, add local examples, simplify the language or reorganise the recommendations." },
                { "id": "m1l2-p2-3", "text": "Successful prompts can be saved as templates and adapted for future tasks." }
              ]
            },
            {
              "id": "m1l2-s3",
              "type": "text",
              "eyebrow": "DEEP DIVE",
              "title": "Why Prompt Engineering Is Becoming One of the Most Valuable Digital Skills",
              "introduction": "Prompt engineering is no longer a niche skill used only by AI researchers. It has become a practical workplace skill that affects productivity, communication, creativity and decision-making across many industries.",
              "paragraphs": [
                { "id": "m1l2-p3-1", "text": "When spreadsheets first appeared, people who understood formulas became more productive than those who performed every calculation manually. A similar transformation is happening with artificial intelligence. Professionals who communicate clearly with AI can often complete work faster while maintaining or improving quality." },
                { "id": "m1l2-p3-2", "text": "Prompt engineering is not about discovering secret commands. It is the ability to explain work clearly enough that an AI system can assist effectively. The skill combines communication, critical thinking, planning and evaluation." },
                { "id": "m1l2-p3-3", "text": "Almost every profession can benefit from better prompting. Teachers prepare lesson plans, entrepreneurs develop marketing campaigns, analysts organise information, and customer-service teams draft responses." },
                { "id": "m1l2-p3-4", "text": "The professionals who benefit most are not necessarily those who ask the shortest questions. They are the people who know how to describe objectives, provide useful context and review answers critically." },
                { "id": "m1l2-p3-5", "text": "Prompt engineering should therefore be viewed as a professional communication skill rather than simply a technical AI skill." }
              ]
            },
            {
              "id": "m1l2-s4",
              "type": "text",
              "eyebrow": "FOUNDATION",
              "title": "Prompt Engineering Is a Conversation, Not a Command",
              "paragraphs": [
                { "id": "m1l2-p4-1", "text": "Many beginners expect AI to produce a perfect answer from a single instruction. Professional users understand that AI works best through an iterative conversation." },
                { "id": "m1l2-p4-2", "text": "Instead of accepting the first answer, professionals clarify objectives, remove ambiguity, request examples, reorganise information and verify important claims." },
                { "id": "m1l2-p4-3", "text": "Each follow-up prompt provides additional guidance. Rather than starting from the beginning, the AI can build upon the previous conversation." },
                { "id": "m1l2-p4-4", "text": "This mirrors normal professional work. Reports, proposals and presentations usually improve through feedback and revision." }
              ]
            },
            {
              "id": "m1l2-s5",
              "type": "comparison",
              "comparison": {
                "id": "m1l2-c2",
                "title": "Asking Versus Prompt Engineering",
                "leftLabel": "Simple Question",
                "leftContent": "Write an email.",
                "rightLabel": "Prompt Engineering",
                "rightContent": "Act as a customer-service manager. Draft a professional email responding to a delayed-shipment complaint. Apologise sincerely, explain the cause briefly, provide a revised delivery estimate, maintain a reassuring tone and finish with an invitation to contact support.",
                "explanation": "The engineered prompt defines the role, context, audience, objective, tone and expected outcome."
              }
            },
            {
              "id": "m1l2-s6",
              "type": "text",
              "eyebrow": "PROFESSIONAL THINKING",
              "title": "The Four Stages of Professional Prompt Engineering",
              "paragraphs": [
                { "id": "m1l2-p6-1", "text": "Professional prompt engineering can be understood as four connected stages: planning, prompting, evaluating and refining." },
                { "id": "m1l2-p6-2", "text": "Planning identifies the objective, audience and information required before writing anything." },
                { "id": "m1l2-p6-3", "text": "Prompting communicates those requirements clearly to the AI using structured instructions." },
                { "id": "m1l2-p6-4", "text": "Evaluation determines whether the generated response is accurate, complete and suitable for the intended audience." },
                { "id": "m1l2-p6-5", "text": "Refinement improves only the areas that need work. This cycle produces stronger results than repeatedly starting from scratch." }
              ]
            },
            {
              "id": "m1l2-s7",
              "type": "callout",
              "callout": {
                "id": "m1l2-callout1",
                "tone": "success",
                "title": "Professional Mindset",
                "text": "The goal of prompt engineering is not to make AI think. The goal is to communicate your thinking clearly enough that AI can assist you effectively."
              }
            },
            {
              "id": "m1l2-s8",
              "type": "bullets",
              "eyebrow": "KEY PRINCIPLES",
              "title": "Characteristics of Strong Prompt Engineers",
              "introduction": "Professionals who consistently produce high-quality AI outputs usually demonstrate the following habits:",
              "list": {
                "items": [
                  "They define clear objectives before prompting.",
                  "They provide useful context rather than expecting AI to guess.",
                  "They identify the intended audience.",
                  "They specify the preferred output format.",
                  "They verify important information before using it.",
                  "They improve prompts through multiple revisions.",
                  "They save successful prompts for future reuse."
                ]
              }
            },
            {
              "id": "m1l2-s9",
              "type": "case-study",
              "caseStudy": {
                "id": "m1l2-case2",
                "title": "Case Study: A Small-Business Owner",
                "scenario": "A business owner wants AI to create marketing material for a new product launch.",
                "challenge": "The first prompt simply says: ‘Advertise my product.’ The response is generic and could describe almost any business.",
                "solution": "The owner rewrites the instruction by providing the business type, customer profile, pricing, product benefits, platform and desired tone.",
                "result": "The revised prompt produces marketing content that requires only minor editing before publication.",
                "steps": [
                  { "id": "m1l2-case2-step1", "title": "Identify missing information", "content": "Business, product, audience, platform and objective." },
                  { "id": "m1l2-case2-step2", "title": "Rewrite the prompt", "content": "Provide context, tone, format and call to action." },
                  { "id": "m1l2-case2-step3", "title": "Evaluate", "content": "Check whether the response actually supports the marketing objective." }
                ]
              }
            },
            {
              "id": "m1l2-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l2-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l2-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l2-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    { "id": "a", "text": "Give a vague request and accept the first answer." },
                    { "id": "b", "text": "Plan the outcome, provide relevant direction and review the result." },
                    { "id": "c", "text": "Make every prompt as long as possible." },
                    { "id": "d", "text": "Allow AI to invent missing facts." }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l2-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    { "id": "a", "text": "Hide the gap." },
                    { "id": "b", "text": "Invent the answer." },
                    { "id": "c", "text": "Ask for clarification or label the assumption." },
                    { "id": "d", "text": "Publish immediately." }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l2-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    { "id": "a", "text": "Evaluate and refine it." },
                    { "id": "b", "text": "Trust it automatically." },
                    { "id": "c", "text": "Delete the source." },
                    { "id": "d", "text": "Avoid checking it." }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l2-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Prompt engineering is structured communication.",
                "A prompt can contain instructions, data, examples and constraints.",
                "Complex work benefits from staged prompts.",
                "Evaluation is part of the process."
              ]
            }
          ]
        },
        {
          "id": "m1-l3",
          "moduleId": "module-1",
          "number": 3,
          "title": "How AI Processes Your Instructions",
          "subtitle": "A practical mental model for generative AI",
          "duration": "27 Minutes",
          "difficulty": "Beginner",
          "xp": 160,
          "summary": "Learn how generative AI uses patterns and context, and why fluent answers still require verification.",
          "introduction": "You do not need to become a machine-learning engineer to use AI well. You do need a realistic mental model of what the system is doing and what it is not doing.",
          "whyItMatters": "A realistic model reduces overtrust and improves factual prompting.",
          "objectives": [
            {
              "id": "m1l3-o1",
              "text": "Describe AI output as generated language."
            },
            {
              "id": "m1l3-o2",
              "text": "Explain why wording and context influence responses."
            },
            {
              "id": "m1l3-o3",
              "text": "Recognise hallucination and unsupported claims."
            },
            {
              "id": "m1l3-o4",
              "text": "Use source grounding for factual work."
            }
          ],
          "keyTakeaways": [
            "Generative AI predicts useful language from patterns.",
            "It does not automatically know your private context.",
            "Plausible language is not verified truth.",
            "Important claims require reliable evidence."
          ],
          "proTip": "For factual work, ask the AI to separate facts, assumptions and recommendations.",
          "sections": [
            {
              "id": "m1l3-s1",
              "type": "text",
              "title": "AI Generates a Likely Continuation",
              "paragraphs": [
                {
                  "id": "m1l3-p1-1",
                  "text": "The system analyses your prompt and generates a response based on learned language patterns and the current conversation."
                },
                {
                  "id": "m1l3-p1-2",
                  "text": "It does not experience the world or automatically understand your organisation."
                },
                {
                  "id": "m1l3-p1-3",
                  "text": "Because it is designed to produce coherent text, an incorrect answer can still sound confident."
                }
              ]
            },
            {
              "id": "m1l3-s2",
              "type": "text",
              "title": "Grounding and Verification",
              "paragraphs": [
                {
                  "id": "m1l3-p2-1",
                  "text": "When a task depends on a policy, contract, dataset or report, provide the source material."
                },
                {
                  "id": "m1l3-p2-2",
                  "text": "Tell the AI whether it may use outside knowledge or must use only the supplied material."
                },
                {
                  "id": "m1l3-p2-3",
                  "text": "Ask it to flag unclear sections and verify important conclusions against the original source."
                }
              ]
            },
            {
              "id": "m1l3-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l3-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l3-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l3-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l3-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l3-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l3-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Generative AI predicts useful language from patterns.",
                "It does not automatically know your private context.",
                "Plausible language is not verified truth.",
                "Important claims require reliable evidence."
              ]
            }
          ]
        },
        {
          "id": "m1-l4",
          "moduleId": "module-1",
          "number": 4,
          "title": "The Five-Element Prompt Framework",
          "subtitle": "Role, context, task, format and constraints",
          "duration": "34 Minutes",
          "difficulty": "Beginner",
          "xp": 180,
          "summary": "Master a reusable framework for creating clear professional prompts.",
          "introduction": "The Five-Element Framework gives you a dependable structure for business, writing, marketing, analysis, education and many other tasks.",
          "whyItMatters": "A repeatable framework reduces blank-page anxiety and missing instructions.",
          "objectives": [
            {
              "id": "m1l4-o1",
              "text": "Define all five elements."
            },
            {
              "id": "m1l4-o2",
              "text": "Explain the purpose of each element."
            },
            {
              "id": "m1l4-o3",
              "text": "Combine the elements into a complete prompt."
            },
            {
              "id": "m1l4-o4",
              "text": "Adapt the framework to different tasks."
            }
          ],
          "keyTakeaways": [
            "Role selects a useful perspective.",
            "Context explains the situation.",
            "Task states the required action.",
            "Format controls presentation.",
            "Constraints define boundaries."
          ],
          "proTip": "The framework is a checklist, not a rigid sentence formula.",
          "sections": [
            {
              "id": "m1l4-s1",
              "type": "text",
              "title": "Role and Context",
              "paragraphs": [
                {
                  "id": "m1l4-p1-1",
                  "text": "The role tells the AI which professional perspective should guide the response, such as editor, analyst, tutor or strategist."
                },
                {
                  "id": "m1l4-p1-2",
                  "text": "Context gives the background a capable person would need: business type, customer, problem, location, resources and desired outcome."
                },
                {
                  "id": "m1l4-p1-3",
                  "text": "Use relevant context. Unrelated details can distract from the task."
                }
              ]
            },
            {
              "id": "m1l4-s2",
              "type": "text",
              "title": "Task, Format and Constraints",
              "paragraphs": [
                {
                  "id": "m1l4-p2-1",
                  "text": "The task should use a clear action verb such as analyse, compare, draft, summarise or recommend."
                },
                {
                  "id": "m1l4-p2-2",
                  "text": "The format defines whether the result should be a table, email, report, checklist, script or plan."
                },
                {
                  "id": "m1l4-p2-3",
                  "text": "Constraints include word count, tone, budget, deadline, source rules and prohibited claims."
                }
              ]
            },
            {
              "id": "m1l4-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l4-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l4-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l4-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l4-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l4-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l4-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Role selects a useful perspective.",
                "Context explains the situation.",
                "Task states the required action.",
                "Format controls presentation.",
                "Constraints define boundaries."
              ]
            }
          ]
        },
        {
          "id": "m1-l5",
          "moduleId": "module-1",
          "number": 5,
          "title": "Building a Strong Prompt Step by Step",
          "subtitle": "From rough idea to professional instruction",
          "duration": "32 Minutes",
          "difficulty": "Beginner",
          "xp": 200,
          "summary": "Use a practical workflow to plan, write, test and refine a prompt.",
          "introduction": "Strong prompts are usually built rather than guessed. The process begins with a clear outcome and ends with review and refinement.",
          "whyItMatters": "A repeatable process prevents overloaded prompts and unclear deliverables.",
          "objectives": [
            {
              "id": "m1l5-o1",
              "text": "Convert a broad goal into a specific outcome."
            },
            {
              "id": "m1l5-o2",
              "text": "Gather essential context and source material."
            },
            {
              "id": "m1l5-o3",
              "text": "Organise longer prompts clearly."
            },
            {
              "id": "m1l5-o4",
              "text": "Write targeted refinement prompts."
            }
          ],
          "keyTakeaways": [
            "Start with the outcome.",
            "Gather facts before drafting.",
            "Use labelled sections for complex prompts.",
            "Refine specific weaknesses."
          ],
          "proTip": "For important work, ask the AI to restate its understanding before it starts.",
          "sections": [
            {
              "id": "m1l5-s1",
              "type": "text",
              "title": "Define Success Before Writing",
              "paragraphs": [
                {
                  "id": "m1l5-p1-1",
                  "text": "A broad request such as “help with my website” is not yet a prompt-ready outcome."
                },
                {
                  "id": "m1l5-p1-2",
                  "text": "A clearer outcome is: “Create a landing-page outline that explains my service, builds trust and encourages quotation requests.”"
                },
                {
                  "id": "m1l5-p1-3",
                  "text": "Your success definition becomes the standard used to evaluate the answer."
                }
              ]
            },
            {
              "id": "m1l5-s2",
              "type": "text",
              "title": "Review and Refine",
              "paragraphs": [
                {
                  "id": "m1l5-p2-1",
                  "text": "Check whether the first draft is accurate, complete, audience-appropriate and practical."
                },
                {
                  "id": "m1l5-p2-2",
                  "text": "Mark the exact areas that need work."
                },
                {
                  "id": "m1l5-p2-3",
                  "text": "Use follow-ups such as: add two Namibia-specific examples, remove repetition or turn the recommendations into a 30-day plan."
                }
              ]
            },
            {
              "id": "m1l5-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l5-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l5-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l5-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l5-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l5-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l5-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Start with the outcome.",
                "Gather facts before drafting.",
                "Use labelled sections for complex prompts.",
                "Refine specific weaknesses."
              ]
            }
          ]
        },
        {
          "id": "m1-l6",
          "moduleId": "module-1",
          "number": 6,
          "title": "Case Study: Consultants",
          "subtitle": "From generic advice to a client-ready strategy",
          "duration": "30 Minutes",
          "difficulty": "Beginner",
          "xp": 220,
          "summary": "Follow a consulting project from a vague request to a structured professional deliverable.",
          "introduction": "A consultant must create a workplace wellness proposal for a company reporting stress, absenteeism and low participation in previous wellness activities.",
          "whyItMatters": "Professional work must be grounded, structured and suitable for the client.",
          "objectives": [
            {
              "id": "m1l6-o1",
              "text": "Analyse why a generic consulting prompt fails."
            },
            {
              "id": "m1l6-o2",
              "text": "Break a client project into stages."
            },
            {
              "id": "m1l6-o3",
              "text": "Distinguish confirmed facts from assumptions."
            },
            {
              "id": "m1l6-o4",
              "text": "Apply a quality-review checklist."
            }
          ],
          "keyTakeaways": [
            "Client work should use confirmed information.",
            "Complex deliverables are safer in stages.",
            "Assumptions must be visible.",
            "The professional remains accountable."
          ],
          "proTip": "Ask the AI to identify missing client information before drafting the proposal.",
          "sections": [
            {
              "id": "m1l6-s1",
              "type": "text",
              "title": "The First Prompt Fails",
              "paragraphs": [
                {
                  "id": "m1l6-p1-1",
                  "text": "The prompt “Write a wellness programme for a company” produces a generic list of activities."
                },
                {
                  "id": "m1l6-p1-2",
                  "text": "The answer lacks workforce details, budget, implementation phases, responsibilities, indicators and privacy considerations."
                },
                {
                  "id": "m1l6-p1-3",
                  "text": "The problem is not only the writing. The brief is incomplete."
                }
              ]
            },
            {
              "id": "m1l6-s2",
              "type": "text",
              "title": "A Staged Consulting Workflow",
              "paragraphs": [
                {
                  "id": "m1l6-p2-1",
                  "text": "First identify information gaps. Then organise confirmed facts and assumptions."
                },
                {
                  "id": "m1l6-p2-2",
                  "text": "Request an outline before the full proposal."
                },
                {
                  "id": "m1l6-p2-3",
                  "text": "Draft each major section separately and complete a final feasibility, ethics and accuracy review."
                }
              ]
            },
            {
              "id": "m1l6-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l6-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l6-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l6-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l6-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l6-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l6-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Client work should use confirmed information.",
                "Complex deliverables are safer in stages.",
                "Assumptions must be visible.",
                "The professional remains accountable."
              ]
            }
          ]
        },
        {
          "id": "m1-l7",
          "moduleId": "module-1",
          "number": 7,
          "title": "Practice Lab",
          "subtitle": "Rewrite, test and improve",
          "duration": "42 Minutes",
          "difficulty": "Beginner",
          "xp": 240,
          "summary": "Apply the foundation module through progressively harder prompt exercises.",
          "introduction": "Knowledge becomes useful through application. This lab moves from diagnosing weak prompts to building and refining complete instructions.",
          "whyItMatters": "Repeated practice develops judgement and confidence.",
          "objectives": [
            {
              "id": "m1l7-o1",
              "text": "Diagnose weaknesses in vague prompts."
            },
            {
              "id": "m1l7-o2",
              "text": "Apply the Five-Element Framework."
            },
            {
              "id": "m1l7-o3",
              "text": "Write useful refinement prompts."
            },
            {
              "id": "m1l7-o4",
              "text": "Evaluate prompts with a checklist."
            }
          ],
          "keyTakeaways": [
            "Diagnosis comes before rewriting.",
            "Different tasks need different amounts of context.",
            "Strong prompts are specific without becoming cluttered.",
            "Testing and revision improve quality."
          ],
          "proTip": "Keep a prompt journal with the original prompt, problems, revision and lesson learned.",
          "sections": [
            {
              "id": "m1l7-s1",
              "type": "text",
              "title": "Diagnose Before You Rewrite",
              "paragraphs": [
                {
                  "id": "m1l7-p1-1",
                  "text": "For each weak prompt, identify the missing role, context, audience, task, format and constraints."
                },
                {
                  "id": "m1l7-p1-2",
                  "text": "Do not improve wording before understanding the real information gap."
                },
                {
                  "id": "m1l7-p1-3",
                  "text": "A short prompt can be strong when the task is simple; a complex task usually needs more structure."
                }
              ]
            },
            {
              "id": "m1l7-s2",
              "type": "text",
              "title": "Evaluate the Result",
              "paragraphs": [
                {
                  "id": "m1l7-p2-1",
                  "text": "Check whether the result meets the intended purpose."
                },
                {
                  "id": "m1l7-p2-2",
                  "text": "Look for unsupported facts, generic advice, missing steps, inappropriate tone and unusable formatting."
                },
                {
                  "id": "m1l7-p2-3",
                  "text": "Write follow-up prompts that address one or more specific weaknesses."
                }
              ]
            },
            {
              "id": "m1l7-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l7-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l7-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l7-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l7-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l7-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l7-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Diagnosis comes before rewriting.",
                "Different tasks need different amounts of context.",
                "Strong prompts are specific without becoming cluttered.",
                "Testing and revision improve quality."
              ]
            }
          ]
        },
        {
          "id": "m1-l8",
          "moduleId": "module-1",
          "number": 8,
          "title": "Knowledge Check and Action Plan",
          "subtitle": "Confirm your foundation and prepare for practical use",
          "duration": "28 Minutes",
          "difficulty": "Beginner",
          "xp": 260,
          "summary": "Complete the final assessment and create a personal prompt-improvement plan.",
          "introduction": "This assessment checks whether you can apply the module rather than simply remember definitions.",
          "whyItMatters": "A strong foundation makes every specialist module easier.",
          "objectives": [
            {
              "id": "m1l8-o1",
              "text": "Demonstrate understanding of the module."
            },
            {
              "id": "m1l8-o2",
              "text": "Select safer prompting strategies."
            },
            {
              "id": "m1l8-o3",
              "text": "Evaluate a professional prompt."
            },
            {
              "id": "m1l8-o4",
              "text": "Create a personal implementation plan."
            }
          ],
          "keyTakeaways": [
            "Clear prompts begin with clear outcomes.",
            "Context and constraints reduce uncertainty.",
            "AI output must be evaluated.",
            "Important factual work must be grounded and verified."
          ],
          "proTip": "Choose one repeated task and improve it through three prompt versions this week.",
          "sections": [
            {
              "id": "m1l8-s1",
              "type": "text",
              "title": "Module Review",
              "paragraphs": [
                {
                  "id": "m1l8-p1-1",
                  "text": "You have learned why AI responses differ, what prompt engineering means and how AI uses context."
                },
                {
                  "id": "m1l8-p1-2",
                  "text": "You can now apply role, context, task, format and constraints."
                },
                {
                  "id": "m1l8-p1-3",
                  "text": "You can build a prompt, review the output and request targeted improvements."
                }
              ]
            },
            {
              "id": "m1l8-s2",
              "type": "text",
              "title": "Your Implementation Plan",
              "paragraphs": [
                {
                  "id": "m1l8-p2-1",
                  "text": "Choose a repeated task from work, study or business."
                },
                {
                  "id": "m1l8-p2-2",
                  "text": "Define what success looks like, build a reusable prompt and test it three times."
                },
                {
                  "id": "m1l8-p2-3",
                  "text": "Record the changes that improved the result and save the final prompt as a template."
                }
              ]
            },
            {
              "id": "m1l8-practice",
              "type": "practice",
              "title": "Guided Practice",
              "exercises": [
                {
                  "id": "m1l8-e1",
                  "title": "Apply the lesson",
                  "instructions": "Choose a real task and apply the principles from this lesson. Explain what you changed and why.",
                  "hint": "Use a task from your work, studies or business.",
                  "placeholder": "Write your answer here..."
                }
              ]
            },
            {
              "id": "m1l8-quiz",
              "type": "quiz",
              "title": "Knowledge Check",
              "questions": [
                {
                  "id": "m1l8-q1",
                  "question": "Which approach best reflects this lesson?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Give a vague request and accept the first answer."
                    },
                    {
                      "id": "b",
                      "text": "Plan the outcome, provide relevant direction and review the result."
                    },
                    {
                      "id": "c",
                      "text": "Make every prompt as long as possible."
                    },
                    {
                      "id": "d",
                      "text": "Allow AI to invent missing facts."
                    }
                  ],
                  "correctOptionId": "b",
                  "explanation": "Professional prompting combines planning, relevant instruction and review."
                },
                {
                  "id": "m1l8-q2",
                  "question": "What should happen when important information is missing?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Hide the gap."
                    },
                    {
                      "id": "b",
                      "text": "Invent the answer."
                    },
                    {
                      "id": "c",
                      "text": "Ask for clarification or label the assumption."
                    },
                    {
                      "id": "d",
                      "text": "Publish immediately."
                    }
                  ],
                  "correctOptionId": "c",
                  "explanation": "Missing information should be clarified or made visible."
                },
                {
                  "id": "m1l8-q3",
                  "question": "What is the user's role after receiving a response?",
                  "options": [
                    {
                      "id": "a",
                      "text": "Evaluate and refine it."
                    },
                    {
                      "id": "b",
                      "text": "Trust it automatically."
                    },
                    {
                      "id": "c",
                      "text": "Delete the source."
                    },
                    {
                      "id": "d",
                      "text": "Avoid checking it."
                    }
                  ],
                  "correctOptionId": "a",
                  "explanation": "Human evaluation remains essential."
                }
              ]
            },
            {
              "id": "m1l8-summary",
              "type": "summary",
              "title": "Lesson Summary",
              "points": [
                "Clear prompts begin with clear outcomes.",
                "Context and constraints reduce uncertainty.",
                "AI output must be evaluated.",
                "Important factual work must be grounded and verified."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "module-2",
      "number": 2,
      "title": "Business & Entrepreneurship Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-3",
      "number": 3,
      "title": "Content Creation Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-4",
      "number": 4,
      "title": "Marketing Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-5",
      "number": 5,
      "title": "Social Media Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-6",
      "number": 6,
      "title": "Copywriting Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-7",
      "number": 7,
      "title": "Email Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-8",
      "number": 8,
      "title": "Sales Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-9",
      "number": 9,
      "title": "Customer Service Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-10",
      "number": 10,
      "title": "Blogging Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-11",
      "number": 11,
      "title": "SEO Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-12",
      "number": 12,
      "title": "YouTube Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-13",
      "number": 13,
      "title": "TikTok Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-14",
      "number": 14,
      "title": "Graphic Design Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-15",
      "number": 15,
      "title": "Website Creation Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-16",
      "number": 16,
      "title": "Coding Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-17",
      "number": 17,
      "title": "Data Analysis Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-18",
      "number": 18,
      "title": "Excel Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-19",
      "number": 19,
      "title": "Resume & Career Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-20",
      "number": 20,
      "title": "Education Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-21",
      "number": 21,
      "title": "Productivity Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-22",
      "number": 22,
      "title": "Personal Finance Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-23",
      "number": 23,
      "title": "Health & Wellness Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-24",
      "number": 24,
      "title": "Travel Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-25",
      "number": 25,
      "title": "Creative Writing Prompts",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-26",
      "number": 26,
      "title": "Bonus Prompt Collection",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-27",
      "number": 27,
      "title": "Frequently Asked Questions",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-28",
      "number": 28,
      "title": "Tools & Resources",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-29",
      "number": 29,
      "title": "Implementation Plan",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    },
    {
      "id": "module-30",
      "number": 30,
      "title": "Final Assessment & Certificate",
      "description": "This premium module will be developed from the original AI Prompt Vault content.",
      "estimatedDuration": "Coming soon",
      "learningOutcomes": [],
      "lessons": [],
      "locked": true
    }
  ]
};