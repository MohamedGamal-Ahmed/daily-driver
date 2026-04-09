// i18n-ready: When adding Arabic in a future phase, replace this file's exports
// with a function that returns the right object based on user locale,
// or migrate to next-intl. All user-facing text MUST come from this file.

export const COMMON_STRINGS = {
  actions: {
    create: "Create",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    archive: "Archive",
    confirm: "Confirm",
    close: "Close",
    back: "Back",
    submit: "Submit",
  },
  states: {
    loading: "LOADING...",
    creating: "CREATING...",
    saving: "SAVING...",
    deleting: "DELETING...",
  },
  signOut: "SIGN OUT",
  error: {
    unauthorized: "Unauthorized",
    failedToDelete: "Failed to delete project.",
    failedToDeleteTask: "Failed to delete task.",
  }
} as const;

export const NAV_STRINGS = {
  today: "TODAY",
  projects: "PROJECTS",
  stats: "STATS",
  statsComingSoon: "COMING SOON",
  tasks: "TASKS",
  feed: "FEED",
  review: "REVIEW",
  journal: "JOURNAL",
} as const;

export const PROJECTS_STRINGS = {
  singular: "Project",
  plural: "Projects",
  title: "Projects",
  subtitle: "ACTIVE WORKSPACES",
  newButton: "+ NEW PROJECT",
  taskCount: (count: number) => `${count} TASKS`,
  empty: {
    title: "No projects yet.",
    subtitle: "Create your first one to get started.",
    cta: "+ NEW PROJECT",
  },
  card: {
    menuLabel: "Project options",
  },
  form: {
    createTitle: "Create Project",
    editTitle: "Edit Project",
    createDescription: "Initialize a new container for your tasks.",
    editDescription: "Update your workspace details.",
    nameLabel: "Name",
    namePlaceholder: "e.g. Daily Driver Redesign",
    colorLabel: "Color Accent",
    iconLabel: "Icon",
    descriptionLabel: "Description (Optional)",
    descriptionPlaceholder: "A brief summary of this project's goal...",
  },
  confirmDelete: {
    title: "Delete this project?",
    message: "This cannot be undone. The project must have no tasks.",
  },
  errors: {
    hasTasksCannotDelete: "Cannot delete a project that has tasks. Archive it instead.",
    notFound: "Project not found.",
    unauthorized: "You don't have permission to do this.",
  },
} as const;

export const TASKS_STRINGS = {
  singular: "Task",
  plural: "Tasks",
  newButton: "+ NEW TASK",
  groups: {
    TODO: "TO DO",
    IN_PROGRESS: "IN PROGRESS",
    DONE: "DONE",
  },
  status: {
    workingOnIt: "Working on it",
  },
  priority: {
    LOW: "LOW",
    MEDIUM: "MED",
    HIGH: "HIGH",
  },
  estimatedMinutes: (mins: number) => `${mins}m`,
  empty: {
    title: "No tasks yet.",
    subtitle: "Add your first task to this project.",
    cta: "+ NEW TASK",
  },
  form: {
    createTitle: "Create Task",
    editTitle: "Edit Task",
    createDescription: "Add a new actionable item to this project.",
    editDescription: "Update your task details.",
    titleLabel: "Title",
    titlePlaceholder: "What needs to be done?",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Optional details...",
    priorityLabel: "Priority",
    estimatedMinutesLabel: "Estimated minutes (optional)",
    estimatedMinutesPlaceholder: "e.g. 25",
  },
  confirmDelete: {
    title: "Delete this task?",
    message: "This cannot be undone.",
  },
  errors: {
    notFound: "Task not found.",
    unauthorized: "You don't have permission to do this.",
  },
  markAsDoneAria: "Mark task as done",
} as const;

export const DASHBOARD_STRINGS = {
  appName: "daily",
  appSuffix: "driver",
  greeting: {
    morning: "GOOD MORNING",
    afternoon: "GOOD AFTERNOON",
    evening: "GOOD EVENING",
  },
  subtitle: "Your personal command center — everything you need, one glance.",
  guest: "Developer",
  comingSoon: "DASHBOARD — COMING SOON",
  backToProjects: "← Back to Projects",
  notFound: {
    title: "404",
    subtitle: "Page not found",
    backLink: "← Back to Dashboard",
  },
  nav: {
    tasks: "TASKS",
    feed: "FEED",
    review: "REVIEW",
    journal: "JOURNAL",
    comingSoon: "COMING SOON",
  },
  widgets: {
    currentlyWorkingOn: "Currently Working On",
    todaysProgress: "Today's Progress",
    focusSession: "Focus Session",
    deepWorkScore: "Deep Work Score",
    dailyHabits: "Daily Habits",
    githubActivity: "GitHub Activity",
    techFeed: "Tech Feed",
  },
} as const;

export const VALIDATION_STRINGS = {
  required: "Required",
  minLength: (n: number) => `Must be at least ${n} characters`,
  maxLength: (n: number) => `Must be at most ${n} characters`,
  invalidColor: "Invalid color",
  invalidEmoji: "Invalid icon",
  invalidNumber: "Must be a positive number",
} as const;

export const TODAY_STRINGS = {
  headerFormat: "EEEE — MMMM d", // date-fns format string
  greeting: {
    morning: "Good morning,",
    afternoon: "Good afternoon,",
    evening: "Good evening,",
  },
  morningIntention: {
    label: "WHAT'S ON YOUR MIND?",
    placeholder: "Write your intention here...",
  },
  intentionHelper: "A note for today. Goal, mood, reminder — anything.",
  reflection: {
    inProgress: "IN PROGRESS",
    noInProgress: "No task in progress.",
    minutesToday: (mins: number) => `${mins} min focused today`,
    completedToday: "COMPLETED TODAY",
    nothingCompleted: "Nothing completed yet.",
    andMore: (n: number) => `and ${n} more`,
    thisWeek: "THIS WEEK",
    weekProgress: (done: number, total: number) => `${done} of ${total} picks completed`,
    weekEmpty: "No plans this week yet.",
    streak: "STREAK",
    days: "DAYS",
    streakNotice: (n: number) => `${n}-day streak`,
  },
  focus: {
    title: "TODAY'S FOCUS",
    emptySlot: "Pick a task",
    carriedFromYesterday: "carried from yesterday",
    createdToday: "added today",
    beginFocus: "BEGIN FOCUS →",
  },
  carryOverBanner: {
    prefix: "Yesterday:",
    keepText: "KEEP IT",
    dropText: "DROP IT",
    taskContextText: (count: number) => `⚠ ${count} task${count === 1 ? '' : 's'} carried over from yesterday`,
  },
  weeklyStats: (completed: number, total: number) => `This week: ${completed} of ${total} picks completed`,
  emptyState: {
    text: "Nothing to plan yet. Create your first task in a project.",
    linkText: "Go to Projects →",
  },
  pickerModal: {
    title: "PICK A TASK FOR TODAY",
    searchPlaceholder: "Search...",
    empty: "No tasks found.",
    closeAria: "Close task picker",
    groups: {
      HIGH: "HIGH PRIORITY",
      MEDIUM: "MEDIUM",
      LOW: "LOW",
    },
    noEstimate: "no estimate",
  },
  errors: {
    removeFirst: "Remove some tasks first to decrease the cap.",
    cannotReduce: "Cannot reduce slots below current tasks.",
    planNotFound: "Daily plan not found.",
  }
} as const;
