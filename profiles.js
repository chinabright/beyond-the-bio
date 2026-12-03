const profileFields = {
  bio: "Bio and experience",
  interests: "Research interests",
  work: "Current work",
  resources: "Resources and sharing conditions",
  needs: "Collaboration needs",
};

const demoProfiles = [
  {
    id: "P017", name: "Alex Lin",
    fields: {
      bio: "Doctoral researcher in HCI, with training in public health.",
      interests: "Digital health, older adults, and everyday routines.",
      work: "Designing a diary study on how older adults manage health at home.",
      resources: "An editable diary template, available for discussion with collaborators.",
      needs: "Help adapting study activities for older adults with limited time or energy.",
    },
    restricted: ["work", "resources"],
  },
  {
    id: "P024", name: "Sam Reyes",
    fields: {
      bio: "Community health designer with experience facilitating participatory workshops.",
      interests: "Digital health and participatory design in community settings.",
      work: "Planning a co-design pilot with a community group serving older adults.",
      resources: "Large-print activity cards are available for a planning call. Recruitment requires separate approval.",
      needs: "A partner who can help translate workshop insights into a longitudinal study.",
    },
    restricted: ["work", "resources", "needs"],
  },
  {
    id: "P031", name: "Mina Okafor",
    fields: {
      bio: "Accessibility engineer and former campus assistive-technology coordinator.",
      interests: "Screen readers, accessible visualizations, and audio interfaces.",
      work: "Exploring audio annotations for wayfinding.",
      resources: "An accessibility review checklist; no participant records are shared.",
      needs: "Feedback from researchers who design maps or conference-navigation tools.",
    },
    restricted: ["resources", "needs"],
  },
  {
    id: "P046", name: "Noor Bell",
    fields: {
      bio: "Interaction designer with experience in public-space service design.",
      interests: "Wayfinding, accessible visualizations, and conference experiences.",
      work: "Prototyping maps for first-time conference attendees.",
      resources: "A synthetic floor plan and a small rendering budget, subject to agreement.",
      needs: "A collaborator to review an audio-first route preview.",
    },
    restricted: ["work", "resources"],
  },
  {
    id: "P052", name: "Jules Park",
    fields: {
      bio: "Research engineer with a background in qualitative methods.",
      interests: "Reproducible fieldwork, diaries, and collaborative analysis.",
      work: "Testing annotation workflows for research teams.",
      resources: "Limited compute for an approved pilot; only synthetic records can be used.",
      needs: "A collaborator to help define an evaluation protocol.",
    },
    restricted: ["resources", "needs"],
  },
];

// Authored with an LLM for the guided, unchanged Alex → Sam example.
const guidedInsights = [
  ["Shared interest", "You both study how digital health fits into everyday life.", ["own:interests", "other:interests"]],
  ["Possible complement", "Alex’s diary-study design and Sam’s facilitation experience suggest complementary ways to learn about daily routines.", ["own:work", "other:bio"]],
  ["Opening question", "Could a short co-design activity help shape the diary prompts?", ["own:work", "other:bio"]],
];

const sharedInsights = {
  work: ["After sharing: compare pilot plans", "Could Sam’s planned co-design pilot help Alex test a few diary prompts with older adults?", ["own:work", "other:work"]],
  resources: ["After sharing: review materials", "Would Sam be open to a planning call to review the diary template alongside the large-print activity cards? Any recruitment would need separate approval.", ["own:resources", "other:resources"]],
  needs: ["After sharing: plan a follow-up", "How might a diary study follow up on themes Sam hopes to explore in workshops?", ["own:work", "other:needs"]],
};
