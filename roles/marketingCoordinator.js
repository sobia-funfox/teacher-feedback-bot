// roles/marketingCoordinator.js

const OVERALL_RATING_OPTIONS = [
  '5 - Exceeds Expectations',
  '4 - Meets Expectations',
  '3 - Satisfactory',
  '2 - Needs Improvement',
  '1 - Unsatisfactory',
];

const ATTENDANCE_OPTIONS = [
  'Exceeds: 100% attendance with proactive advance leave notice',
  'Meets: 95%–100% attendance with timely leave communication',
  'Developing: 85%–94% attendance or occasional late leave notice',
  'Below: Below 85% attendance or frequent unannounced absences',
];

const PUNCTUALITY_OPTIONS = [
  'Exceeds: Always on time or early and ready for every shift/call',
  'Meets: Consistently punctual with rare minor delays (1–2)',
  'Developing: Occasionally late to shifts or meetings (3–4 times)',
  'Below: Frequently late to logins or meetings (5+ times)',
];

function createMilestoneQuestions(roleSpecificQuestions) {
  return [
    {
      id: 'q1_attendance',
      question:
        "1. How consistent is the employee's attendance during scheduled workdays, and do they communicate planned or unplanned leaves in advance?",
      options: ATTENDANCE_OPTIONS,
    },
    {
      id: 'q2_punctuality',
      question:
        '2. How punctual is the employee for daily shift logins, team check-ins, and scheduled marketing meetings?',
      options: PUNCTUALITY_OPTIONS,
    },
    ...roleSpecificQuestions,
  ];
}

const MILESTONE_FORMS = {
  '14-Day': {
    title: '14-Day Marketing Review',
    subtitle: 'Onboarding & Foundations',
    questions: createMilestoneQuestions([
      {
        id: 'q3_tools_software_setup',
        question:
          '3. Has the employee successfully set up and started using all required marketing tools, trackers, accounts, and software?',
        options: [
          'Exceeds: All tools set up and used proactively',
          'Meets: All tools set up and used independently',
          'Developing: Most tools set up, needs minor help',
          'Below: Struggles with setup or basic tool use',
        ],
      },
      {
        id: 'q4_marketing_goals_audience',
        question:
          "4. How well does the employee understand FunFox's marketing objectives, target audience, brand voice, and content direction?",
        options: [
          'Exceeds: Deep grasp of audience, voice, and goals',
          'Meets: Clearly understands audience, voice, and goals',
          'Developing: Basic grasp, needs alignment guidance',
          'Below: Limited understanding of brand or audience',
        ],
      },
      {
        id: 'q5_attention_detail_communication',
        question:
          '5. Does the employee communicate professionally and ensure written content and messages are clear and free from grammatical errors?',
        options: [
          'Exceeds: Crisp, polished, error-free communication',
          'Meets: Communicates clearly with strong detail',
          'Developing: Occasional grammar or clarity errors',
          'Below: Frequent errors needing heavy corrections',
        ],
      },
      {
        id: 'q6_initiative_idea_generation',
        question:
          '6. Does the employee demonstrate curiosity, initiative, and willingness to contribute ideas, ask questions, and explore creative approaches?',
        options: [
          'Exceeds: Highly proactive with fresh creative ideas',
          'Meets: Asks good questions and contributes ideas',
          'Developing: Participates when prompted, low initiative',
          'Below: Waits for instructions, little curiosity',
        ],
      },
      {
        id: 'q7_responsiveness_team_availability',
        question:
          '7. Does the employee remain reachable during work hours and respond promptly to Slack messages, feedback, and team requests?',
        options: [
          'Exceeds: Highly responsive with proactive status updates',
          'Meets: Consistently responsive and reliable during work hours',
          'Developing: Generally reachable, needs occasional follow-up nudges',
          'Below: Frequently unresponsive or slow to reply during shifts',
        ],
      },
    ]),
  },

  '30-Day': {
    title: '30-Day Marketing Review',
    subtitle: 'Execution & Quality of Work',
    questions: createMilestoneQuestions([
      {
        id: 'q3_design_quality_creativity',
        question:
          '3. How well does the employee create visually appealing, on-brand marketing designs that meet the brief with minimal revisions?',
        options: [
          'Exceeds: Standout on-brand designs, zero rework',
          'Meets: Polished, creative designs, minimal edits',
          'Developing: Acceptable, needs multiple revisions',
          'Below: Below standard, requires major redesign',
        ],
      },
      {
        id: 'q4_grammar_copywriting_detail',
        question:
          '4. How accurately does the employee prepare captions, marketing copy, emails, text overlays, and other written content?',
        options: [
          'Exceeds: Compelling, spotless copy ready to publish',
          'Meets: Clear, engaging, error-free copywriting',
          'Developing: Occasional spelling or wording edits',
          'Below: Frequent basic errors needing rewriting',
        ],
      },
      {
        id: 'q5_video_editing_execution',
        question:
          '5. How effectively does the employee edit reels and videos, including pacing, transitions, text placement, music, and storytelling?',
        options: [
          'Exceeds: High-retention, crisp, platform-native edits',
          'Meets: Engaging, polished edits aligned with brief',
          'Developing: Basic edits, needs pacing/flow revisions',
          'Below: Weak quality or flow, needs heavy rework',
        ],
      },
      {
        id: 'q6_accuracy_task_execution',
        question:
          '6. How accurately does the employee complete tasks like scheduling posts, preparing campaigns, setting links, and uploading content?',
        options: [
          'Exceeds: Flawless execution and double-checks links',
          'Meets: Completes tasks accurately and independently',
          'Developing: Occasional mistakes, fixes on feedback',
          'Below: Frequent errors, needs constant checking',
        ],
      },
      {
        id: 'q7_tracking_reporting_performance',
        question:
          '7. Does the employee regularly monitor, record, and communicate marketing metrics (reach, engagement, clicks, leads, sign-ups)?',
        options: [
          'Exceeds: Spotless trackers and insightful summaries',
          'Meets: Tracks metrics and shares regular updates',
          'Developing: Tracks some metrics, needs reminders',
          'Below: Rarely tracks metrics or leaves gaps',
        ],
      },
      {
        id: 'q8_deadlines_managing_priorities',
        question:
          '8. Does the employee manage their workload effectively and complete daily and weekly tasks within agreed timelines?',
        options: [
          'Exceeds: Ahead of deadlines with clear priority flags',
          'Meets: Completes tasks on time, flags shifts early',
          'Developing: Occasional delays or needs reminders',
          'Below: Frequently misses deadlines or delays',
        ],
      },
    ]),
  },

  '60-Day': {
    title: '60-Day Marketing Review',
    subtitle: 'Improvement, Initiative & Ownership',
    questions: createMilestoneQuestions([
      {
        id: 'q3_applying_feedback_revisions',
        question:
          '3. Does the employee effectively implement feedback on designs, copy, and edits while avoiding repeated mistakes?',
        options: [
          'Exceeds: Learns fast and elevates quality each round',
          'Meets: Applies feedback well, rarely repeats errors',
          'Developing: Improves, occasionally repeats errors',
          'Below: Repeats same mistakes across revisions',
        ],
      },
      {
        id: 'q4_creativity_idea_generation',
        question:
          '4. Does the employee proactively research trends, competitors, and audience interests to generate fresh, relevant marketing ideas?',
        options: [
          'Exceeds: Consistently brings trend-backed concepts',
          'Meets: Regularly suggests practical, relevant ideas',
          'Developing: Occasional ideas, mostly follows plans',
          'Below: Rarely researches trends or pitches ideas',
        ],
      },
      {
        id: 'q5_influencer_research_onboarding',
        question:
          '5. How effectively does the employee identify suitable influencers, initiate outreach, follow up, and coordinate onboarding?',
        options: [
          'Exceeds: Strong pipeline, smooth outreach/onboarding',
          'Meets: Proactive outreach, steady follow-ups',
          'Developing: Needs guidance on follow-ups/onboarding',
          'Below: Inconsistent outreach without reminders',
        ],
      },
      {
        id: 'q6_marketing_analytics_optimisation',
        question:
          '6. Does the employee monitor campaign performance, identify what is working or not, and suggest data-driven improvements?',
        options: [
          'Exceeds: Sharp insights and proactive optimizations',
          'Meets: Reviews metrics and recommends improvements',
          'Developing: Reviews data, needs help interpreting',
          'Below: Rarely monitors data or suggests fixes',
        ],
      },
      {
        id: 'q7_teamwork_cross_coordination',
        question:
          '7. How effectively does the employee coordinate with content creators, designers, educators, and operations to complete activities?',
        options: [
          'Exceeds: Seamless cross-team alignment and clarity',
          'Meets: Coordinates smoothly and owns shared tasks',
          'Developing: Cooperates when asked, needs reminders',
          'Below: Weak coordination causing team delays',
        ],
      },
      {
        id: 'q8_accountability_reliability',
        question:
          '8. Does the employee take responsibility for assigned work, follow through on commitments, and communicate progress or challenges early?',
        options: [
          'Exceeds: Full ownership, zero chasing needed',
          'Meets: Owns tasks and communicates proactively',
          'Developing: Mostly reliable, needs light follow-up',
          'Below: Needs frequent chasing, drops follow-ups',
        ],
      },
    ]),
  },

  '90-Day': {
    title: '90-Day Marketing Review',
    subtitle: 'Independence & Overall Role Readiness',
    questions: createMilestoneQuestions([
      {
        id: 'q3_independent_campaign_management',
        question:
          '3. Can the employee independently plan, execute, and report on marketing activities or campaigns from start to finish?',
        options: [
          'Exceeds: Runs full campaigns smoothly end-to-end',
          'Meets: Independently plans, executes, and reports',
          'Developing: Manages most tasks, needs some guidance',
          'Below: Needs step-by-step direction and oversight',
        ],
      },
      {
        id: 'q4_design_content_editing_quality',
        question:
          "4. Does the employee consistently produce high-quality designs, copywriting, and video edits aligned with FunFox's brand?",
        options: [
          'Exceeds: Consistently high-craft, on-brand output',
          'Meets: Polished, accurate work, minimal revisions',
          'Developing: Acceptable work, regular edits needed',
          'Below: Frequently below standard, heavy rework',
        ],
      },
      {
        id: 'q5_proactive_ideation_growth',
        question:
          '5. Does the employee proactively bring new ideas, research opportunities, and suggest strategies to grow awareness, leads, and enrolments?',
        options: [
          'Exceeds: Drives high-impact growth ideas proactively',
          'Meets: Consistently brings relevant growth ideas',
          'Developing: Occasional ideas, mostly executes tasks',
          'Below: Relies on instructions, rarely pitches',
        ],
      },
      {
        id: 'q6_influencer_marketing_initiative',
        question:
          '6. Can the employee independently manage influencer outreach, follow-ups, and onboarding while spotting other growth opportunities?',
        options: [
          'Exceeds: Owns influencer engine and new partnerships',
          'Meets: Independently manages influencer workflow',
          'Developing: Handles routine tasks, needs support',
          'Below: Needs constant direction for outreach',
        ],
      },
      {
        id: 'q7_performance_strategic_improvements',
        question:
          '7. Does the employee consistently monitor marketing metrics, evaluate campaign results, and implement data-informed improvements?',
        options: [
          'Exceeds: Turns data insights into measurable lifts',
          'Meets: Tracks KPIs and implements improvements',
          'Developing: Tracks data, needs help acting on it',
          'Below: Fails to track or use data consistently',
        ],
      },
      {
        id: 'q8_work_efficiency_prioritisation',
        question:
          '8. Does the employee manage workload efficiently and deliver high-quality work on time without unnecessary revisions or delays?',
        options: [
          'Exceeds: High output speed with zero quality drop',
          'Meets: Prioritizes well and delivers on time',
          'Developing: Acceptable, struggles with speed/load',
          'Below: Consistently slow or poorly prioritized',
        ],
      },
      {
        id: 'q9_overall_long_term_readiness',
        question:
          '9. Considering quality, creativity, initiative, communication, independence, and reliability, is the employee ready for a permanent role?',
        options: [
          'Exceeds: Strong permanent hire with high growth impact',
          'Meets: Fully ready for permanent role independently',
          'Developing: Needs more support before full readiness',
          'Below: Not meeting core Marketing Coordinator bar',
        ],
      },
    ]),
  },
};

function buildSelectOption(text, value = text) {
  return {
    text: {
      type: 'plain_text',
      text: text.slice(0, 75),
    },
    value: String(value).slice(0, 75),
  };
}

function buildFeedbackModal({ milestone, employeeName, employeeSlackId, rowNumber }) {
  const formConfig = MILESTONE_FORMS[milestone];
  if (!formConfig) {
    throw new Error(`Unsupported Marketing Coordinator milestone: ${milestone}`);
  }

  const blocks = [
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*Employee:* ${employeeName} (<@${employeeSlackId}>)\n*Role:* Marketing Coordinator\n*Milestone:* ${milestone} — ${formConfig.subtitle}`,
      },
    },
    { type: 'divider' },
  ];

  for (const q of formConfig.questions) {
    blocks.push({
      type: 'input',
      block_id: q.id,
      label: {
        type: 'plain_text',
        text: q.question.slice(0, 2000),
      },
      element: {
        type: 'static_select',
        action_id: 'answer',
        placeholder: {
          type: 'plain_text',
          text: 'Select an option',
        },
        options: q.options.map((opt) => buildSelectOption(opt)),
      },
    });
  }

  blocks.push(
    { type: 'divider' },
    {
      type: 'input',
      block_id: 'overall_performance_rating',
      label: {
        type: 'plain_text',
        text: 'Overall Performance Rating',
      },
      element: {
        type: 'static_select',
        action_id: 'answer',
        placeholder: {
          type: 'plain_text',
          text: 'Select overall performance rating',
        },
        options: OVERALL_RATING_OPTIONS.map((rating) => buildSelectOption(rating)),
      },
    },
    {
      type: 'input',
      block_id: 'additional_notes',
      optional: true,
      label: {
        type: 'plain_text',
        text: 'Additional Notes',
      },
      element: {
        type: 'plain_text_input',
        action_id: 'answer',
        multiline: true,
        placeholder: {
          type: 'plain_text',
          text: 'Add any additional notes (optional)...',
        },
      },
    }
  );

  return {
    type: 'modal',
    callback_id: 'marketing_coordinator_feedback_submit',
    private_metadata: JSON.stringify({
      role: 'Marketing Coordinator',
      sheetTab: 'MarketingCoordinator_Tracking',
      milestone,
      employeeName,
      employeeSlackId,
      rowNumber,
    }),
    title: {
      type: 'plain_text',
      text: formConfig.title.slice(0, 24),
    },
    submit: {
      type: 'plain_text',
      text: 'Submit',
    },
    close: {
      type: 'plain_text',
      text: 'Cancel',
    },
    blocks,
  };
}

function parseFeedbackSubmission(viewStateValues, milestone) {
  const formConfig = MILESTONE_FORMS[milestone];
  const answers = {};

  for (const q of formConfig.questions) {
    answers[q.id] = viewStateValues[q.id]?.answer?.selected_option?.value || '';
  }

  answers.overall_performance_rating =
    viewStateValues.overall_performance_rating?.answer?.selected_option?.value || '';
  answers.additional_notes = viewStateValues.additional_notes?.answer?.value?.trim() || '';

  return answers;
}

module.exports = {
  roleName: 'Marketing Coordinator',
  sheetTab: 'MarketingCoordinator_Tracking',
  milestones: Object.keys(MILESTONE_FORMS),
  overallRatingOptions: OVERALL_RATING_OPTIONS,
  attendanceOptions: ATTENDANCE_OPTIONS,
  punctualityOptions: PUNCTUALITY_OPTIONS,
  milestoneForms: MILESTONE_FORMS,
  buildFeedbackModal,
  parseFeedbackSubmission,
};