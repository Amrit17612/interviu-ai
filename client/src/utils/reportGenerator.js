import { MOCK_QUESTIONS } from '../constants/interviewQuestionsData';

// Simple deterministic hash function to generate consistent pseudo-random values from strings
const getSeedHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

const QUESTION_FEEDBACK_MAP = {
  // React
  'react-1': {
    transcript:
      'State represents local, mutable component data that triggers re-renders when modified using set state functions. Props are immutable parameters passed down from a parent component to configure its child rendering behaviors.',
    strengths: [
      'Differentiated mutable state from immutable props cleanly.',
      'Understands state updates trigger DOM refreshes.',
    ],
    improvements: [
      'Could mention Context API/Redux as alternatives to prop-drilling.',
    ],
    scoreOffset: 5,
  },
  'react-2': {
    transcript:
      'The virtual DOM is an in-memory representation of the real DOM. React uses a diffing algorithm to compare virtual nodes and updates only the changed elements in a process called batch reconciliation.',
    strengths: [
      'Clear explanation of the diffing algorithm.',
      'Correctly defined batch reconciliation optimization.',
    ],
    improvements: ['Mention key props optimization during lists mapping.'],
    scoreOffset: 8,
  },
  'react-3': {
    transcript:
      'Side effects are managed using the useEffect hook in functional components. We declare dependencies to decide when the effect triggers and return cleanups to prevent resource leaks.',
    strengths: [
      'Addressed dependency arrays correctly.',
      'Highlighted unmount cleanup routines.',
    ],
    improvements: [
      'Explain stale closure traps when omitting hook dependencies.',
    ],
    scoreOffset: 2,
  },
  'react-4': {
    transcript:
      'Server components execute exclusively on the server, minimizing client-side bundles. Client components are interactive nodes loaded and hydrated in the user browser.',
    strengths: [
      'Understands hydration cycles.',
      'Good contrast of bundle size optimizations.',
    ],
    improvements: ['Could explain SSR vs. RSC server execution details.'],
    scoreOffset: 6,
  },
  'react-5': {
    transcript:
      'React hooks must only be called at the top level and inside React functions. They cannot be conditional because React relies on call order to bind persistent state values.',
    strengths: [
      'Correctly identified call-order indexing.',
      'Clear explanation of conditional rendering limits.',
    ],
    improvements: [
      'Provide an example of refactoring conditional hooks into sub-components.',
    ],
    scoreOffset: 4,
  },
  // Node
  'node-1': {
    transcript:
      'The event loop allows Node.js to handle non-blocking input/output operations by offloading tasks to the system kernel. It processes callbacks in distinct phases: timers, poll, and check.',
    strengths: [
      'Excellent phase-by-phase event loop description.',
      'Demonstrates event-driven architecture knowledge.',
    ],
    improvements: ['Mention libuv thread pool tasks configurations.'],
    scoreOffset: 7,
  },
  'node-2': {
    transcript:
      'CORS is a security mechanism enforced by browsers. We configure preflight options and headers like Access-Control-Allow-Origin in Express to whitelist client origins.',
    strengths: [
      'Correct preflight pre-checking descriptions.',
      'Understands Access-Control header parameters.',
    ],
    improvements: [
      'Recommend CORS middleware packages for production environments.',
    ],
    scoreOffset: 1,
  },
  'node-3': {
    transcript:
      'Vertical scaling increases server resources like CPU and RAM. Horizontal scaling deploys extra machines behind a load balancer to distribute concurrent traffic.',
    strengths: [
      'Understands stateless microservice constraints.',
      'Clear horizontal scalability benefits.',
    ],
    improvements: [
      'Discuss session synchronization challenges during horizontal scale.',
    ],
    scoreOffset: 5,
  },
  'node-4': {
    transcript:
      'Database migrations are structured schema updates executed sequentially. We use tools like Knex or custom scripts to sync database state during deployment.',
    strengths: [
      'Addressed transaction rollback strategies.',
      'Highlighted seed schema consistency.',
    ],
    improvements: ['Mention zero-downtime migration protocols.'],
    scoreOffset: 3,
  },
  'node-5': {
    transcript:
      'JWT is a stateless bearer token signed by the server. It contains a header, payload, and signature, and client requests send it in the Authorization header.',
    strengths: [
      'Accurately broke down token segments.',
      'Understands stateless auth validation benefits.',
    ],
    improvements: [
      'Advise on short token lifetimes and refresh token storage security.',
    ],
    scoreOffset: 9,
  },
};

const DEFAULT_FEEDBACK = {
  transcript:
    'The response addressed the technical context correctly, using standard terms and demonstrating functional practice answers.',
  strengths: [
    'Clear voice projection and articulation.',
    'Covers basic technical requirements.',
  ],
  improvements: ['Could add specific code examples to support the statement.'],
  scoreOffset: 0,
};

export const generateDeterministicReport = (
  template,
  responses,
  reportId,
  createdAt
) => {
  // Sort responses keys to avoid any iteration order dependency
  const questionIds = Object.keys(responses).sort();

  // Calculate deterministic seed based on template.id, response types, and durations
  let seedInput = template.id;
  questionIds.forEach((qId) => {
    const res = responses[qId];
    if (res) {
      const duration = Math.round(res.duration || 0);
      seedInput += `|${qId}:${res.type}:${duration}`;
    } else {
      seedInput += `|${qId}:skipped`;
    }
  });

  const seed = getSeedHash(seedInput);

  // Calculate scores deterministically based on seed (range 70 to 95)
  const grammar = 75 + (seed % 21);
  const fillerWords = 1 + (seed % 6);
  const pace = 115 + (seed % 31); // Words per minute
  const confidence = 80 + (seed % 16);

  const templateQuestions = MOCK_QUESTIONS[template.id] || [];
  let totalScoreSum = 0;
  let questionsCountWithResponses = 0;
  let totalSecondsUsed = 0;

  const questionsList = templateQuestions.map((q) => {
    const response = responses[q.id] || null;
    const hasResponse = !!response;

    // Deterministic question seed based on question state and response duration
    const qSeed = getSeedHash(
      q.id +
        (hasResponse ? 'res' : 'skip') +
        (response ? Math.round(response.duration || 0) : '')
    );

    let questionScore = 0;
    let feedback = {
      score: 0,
      transcript: 'No response recorded.',
      strengths: [],
      improvements: ['Ensure to record a response for every question.'],
    };

    if (hasResponse) {
      questionsCountWithResponses++;
      totalSecondsUsed += response.duration || 0;

      const details = QUESTION_FEEDBACK_MAP[q.id] || DEFAULT_FEEDBACK;
      // Deterministic question score (72 to 96)
      questionScore = 72 + ((qSeed + (details.scoreOffset || 0)) % 23);
      totalScoreSum += questionScore;

      feedback = {
        score: questionScore,
        transcript: details.transcript,
        strengths: details.strengths,
        improvements: details.improvements,
      };
    }

    return {
      questionId: q.id,
      questionText: q.text,
      response: response
        ? {
            type: response.type,
            url: response.url,
            duration: response.duration,
          }
        : null,
      feedback,
    };
  });

  const overallScore =
    questionsCountWithResponses > 0
      ? Math.round(totalScoreSum / questionsCountWithResponses)
      : 0;

  // Format total responses duration into MM:SS format
  const minutes = Math.floor(totalSecondsUsed / 60);
  const seconds = Math.round(totalSecondsUsed % 60);
  const duration = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return {
    id: reportId,
    templateId: template.id,
    title: template.title,
    category: template.category,
    difficulty: template.difficulty,
    duration,
    questionCount: templateQuestions.length,
    createdAt: createdAt,
    overallScore,
    metrics: {
      grammar,
      fillerWords,
      pace,
      confidence,
    },
    questions: questionsList,
  };
};
