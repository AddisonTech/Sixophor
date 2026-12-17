import type { Plan } from "./plans";

export type Entry = {
  section: "services" | "labs" | "guides";
  slug: string;
  title: string;
  description: string;
  lead: string;
  sections: [string, string][];
  action: [string, string];
  related: string[];
  plan: Plan;
  area?: string;
};

export const entries: Entry[] = [
  {
    section: "services",
    slug: "greenville-sc-web-design",
    title: "Small business web design in Greenville, SC",
    description:
      "Plan a Greenville business website with clear pricing, mobile menus, booking or pickup. Try a working demo and see what a site starting at $600 includes.",
    lead: "A diner walking down Main Street wants to see tonight’s menu. A shopper driving in from Greer wants to know if you’ll hold an item for pickup. Both should get an answer on the first screen.",
    sections: [
      [
        "Start with the question you answer most often",
        "Bring the last five questions people asked by phone or on Instagram. For a restaurant, those might be about brunch hours, dietary options and reservations. We use the answers to decide what belongs above the fold and what can wait until the next page.",
      ],
      [
        "Try the customer’s side",
        "Open Brightwater Bistro on your phone and try to reserve Sunday brunch. Then try a Monday. The demo shows the closed day before you can book. For a live site we agree on who owns the calendar, how closures get entered and what happens when the last table fills.",
      ],
      [
        "What to budget",
        "A simple site starts at $600. Restaurant builds typically run $600–$2,000 and small shop sites $600–$2,500. An existing booking link is a smaller job than syncing live availability. Bring your menu or catalog and the name of your current system for a tighter estimate.",
      ],
      [
        "Keeping it current",
        "Before launch, the person who runs the counter should be able to make a routine change. We can walk through changing holiday hours, updating a price and checking what a customer sees on a phone. You keep the site and accounts.",
      ],
    ],
    action: ["Try the restaurant demo", "/demos/bistro"],
    related: ["/restaurants", "/shops", "/guides/website-cost"],
    plan: "site",
    area: "Greenville, South Carolina",
  },
  {
    section: "services",
    slug: "anderson-sc-web-design",
    title: "Web design for contractors in Anderson, SC",
    description:
      "See how an Anderson contractor website can qualify service requests, show completed work and collect details for a quote. Try a sample roofing estimator.",
    lead: "If a homeowner asks for a roof estimate while you’re on a job, the website can collect the details you’ll need for the callback.",
    sections: [
      [
        "Make your service area clear",
        "Which jobs do you take in Anderson, Pendleton or around Lake Hartwell? A crew may travel much farther for a full roof than for a small repair. Spell that out next to the relevant service so homeowners can decide whether to call.",
      ],
      [
        "Build the first call into the form",
        "Start with the job type, ZIP code, timing and a callback number. If a photo helps your estimator, we can add a place for it. Decide where the request goes and who covers it when the usual contact is in the field.",
      ],
      [
        "Show the work behind the price",
        "Try the Ironwood demo. Drag the slider across the roof, choose a deck and change the area. A range helps someone plan, while a written quote can still depend on material, access and a site visit. The example rates are fictional.",
      ],
      [
        "Scope and handoff",
        "Basic sites start at $600. A lead-focused contractor build typically runs $1,200–$4,000. A gallery using photos you already own costs less to implement than a calculator with separate rules for each crew. We test a sample request together before handoff.",
      ],
    ],
    action: ["Try the project estimator", "/demos/contractor#projects"],
    related: [
      "/contractors",
      "/guides/website-cost",
      "/services/workflow-automation",
    ],
    plan: "contractor",
    area: "Anderson, South Carolina",
  },
  {
    section: "services",
    slug: "custom-software",
    title: "Custom software development in South Carolina",
    description:
      "Sixophor builds internal tools, customer portals and reporting software for South Carolina businesses. Explore a sample workflow and plan a first release.",
    lead: "Your estimating sheet works. The trouble starts when the office copies a row to the schedule, a crew changes the scope and the invoice still uses the original number.",
    sections: [
      [
        "Find the handoff that breaks",
        "Walk us through one completed job with names and sensitive details removed. We’ll identify where data changes hands, who can change a price and which system should have the final say. Sometimes a small integration is enough.",
      ],
      [
        "Decide what the first version must do",
        "For a quoting tool, that might mean one job record, a revision history and a clear approval step. A useful acceptance test is to change a quantity after approval and confirm that the older price cannot reach the invoice unnoticed.",
      ],
      [
        "Test exceptions early",
        "We try a duplicate entry, a missing job number and two people editing the same record. The goal is a clear next step for the person at the desk, including a way to recover work when another system is down.",
      ],
      [
        "What you take away",
        "We agree on a fixed scope after reviewing the workflow and integrations. At handoff you receive the code, account access, operating notes and a walkthrough. Ongoing maintenance is optional.",
      ],
    ],
    action: ["Explore a sample project portal", "/portal"],
    related: [
      "/services/workflow-automation",
      "/labs/chalk",
      "/services/custom-dashboards",
    ],
    plan: "software",
    area: "South Carolina",
  },
  {
    section: "services",
    slug: "workflow-automation",
    title: "Business process automation for small teams",
    description:
      "Reduce manual reporting, spreadsheet cleanup and duplicate entry. Estimate the value of time saved with a free workflow automation calculator.",
    lead: "If someone spends Friday merging exports and chasing missing numbers, start with one Friday’s report. That gives you a baseline you can measure.",
    sections: [
      [
        "Keep the decisions visible",
        "A reporting tool can import a file, standardize dates and match rows by job number. A duplicate or an unfamiliar code should land in a review list with the original row attached. Your team decides what to do with it.",
      ],
      [
        "Prove the result before switching over",
        "Run one reporting period both ways. Compare row counts, totals and exceptions with the existing process. Trace every difference back to the original export. Keep the old process available until the owner of the report accepts the comparison.",
      ],
      [
        "Include the cost of review",
        "If the task takes eight hours and the new process needs four hours of review, value the four hours you recover. Then account for maintenance, licenses and the initial build. The calculator lets you change each assumption before you ask for a quote.",
      ],
    ],
    action: ["Calculate automation payback", "/plan?design=automation"],
    related: [
      "/guides/automation-roi",
      "/services/ai-integration",
      "/labs/smith-agentic",
    ],
    plan: "automation",
  },
  {
    section: "services",
    slug: "custom-dashboards",
    title: "Custom dashboards for operations teams",
    description:
      "Turn spreadsheets, database records and equipment readings into dashboards with trends, alerts and a clear indication of when data last updated.",
    lead: "The first question for a dashboard is who will act on it. A shift lead checking for exceptions and an owner reviewing a month of output need different views of the same data.",
    sections: [
      [
        "Name the decision behind each number",
        "Take jobs waiting for approval. Does a returned estimate count? Does the clock pause over the weekend? Write that down before choosing a chart. We compare the result with a few jobs your team already knows.",
      ],
      [
        "Make missing data obvious",
        "A machine reporting zero and a machine that stopped reporting can look identical on a chart. A timestamp, data quality flag and gap in the trend help the person reading it tell the difference.",
      ],
      [
        "Try a working example",
        "In the Power Dashboard sample, switch from Feed A to Feed B at 14:00. The demand alert changes even though the hour stays fixed. Move the time slider to see whether the excursion was isolated. All readings are simulated.",
      ],
      [
        "Bring one representative export",
        "A sanitized file with column names, units and timestamps is enough to start a discussion. We can scope a first screen and quote the live integration separately once the data source is understood.",
      ],
    ],
    action: ["Try the power dashboard", "/#labs"],
    related: [
      "/labs/power-dashboard",
      "/services/industrial-software",
      "/services/custom-software",
    ],
    plan: "dashboard",
  },
  {
    section: "services",
    slug: "ai-integration",
    title: "AI integration for small businesses",
    description:
      "Explore document search, draft generation and review tools for your team. Learn how Sixophor tests answers and handles uncertain or missing information.",
    lead: "Start with a task someone already checks. An estimator looking up a warranty clause can verify a highlighted paragraph much faster than they can verify a confident answer with no source.",
    sections: [
      [
        "Use a small set of approved documents",
        "Pick a current policy, an older revision and a few questions that come up every week. Agree on who may read each document. For a search tool, the answer should include a link to the permitted source and identify the revision.",
      ],
      [
        "Test what happens when the answer is missing",
        "Ask one question the documents cannot answer and another where two versions disagree. A useful tool can flag uncertainty and pass the question to a person. A price, approval or customer message stays under your control.",
      ],
      [
        "Measure the review burden",
        "Track how long staff spend checking each draft, how often they correct it and which errors matter most. If a field can be validated with a straightforward rule, use that rule. Keep the model for the parts that need language or interpretation.",
      ],
    ],
    action: ["Explore an agent workflow", "/labs/smith-agentic"],
    related: [
      "/labs/resume-coach",
      "/services/workflow-automation",
      "/labs/hyperbolic",
    ],
    plan: "ai",
  },
  {
    section: "services",
    slug: "industrial-software",
    title: "Industrial monitoring and reporting software",
    description:
      "Read-only reporting tools for plants and facilities, from equipment histories to shift reports. See simulated electrical monitoring and data center controls projects.",
    lead: "At shift change, the incoming operator wants to know what happened, what recovered and what still needs attention. A list of every alarm in the last twelve hours makes that surprisingly hard.",
    sections: [
      [
        "Work from an approved data source",
        "A first pass can use a sanitized historian export or sample point list. Identify the equipment, engineering units, time zone, expected update interval and quality flags. Keep facility credentials and confidential drawings out of the initial inquiry.",
      ],
      [
        "Put events in order",
        "Consider a utility interruption followed by a generator start. The event list should preserve the order of the source timestamps and distinguish an acknowledged alarm from a condition that returned to normal. The Power Dashboard simulation makes that distinction easy to explore.",
      ],
      [
        "Define the boundary",
        "The work described here is read-only monitoring and reporting. Existing controls and interlocks remain with the facility. A simulated fault can demonstrate a display or test an idea without connecting the demo to a live plant.",
      ],
      [
        "Plan an acceptance check",
        "Choose a known event and compare the report against the source history. Check missing intervals, duplicate rows and stale readings. A reviewer should be able to trace a summary back to the individual records.",
      ],
    ],
    action: [
      "Explore the electrical monitoring project",
      "/labs/power-dashboard",
    ],
    related: [
      "/labs/hyperbolic",
      "/services/custom-dashboards",
      "/services/custom-software",
    ],
    plan: "dashboard",
  },

  {
    section: "labs",
    slug: "power-dashboard",
    title: "Power Dashboard · Electrical monitoring in a simulated data center",
    description:
      "Follow an outage from utility loss through generator transfer. See how a one-line diagram, alarm history and trends tell different parts of the same story.",
    lead: "When a utility feed drops, a dozen alarms can arrive before an operator finishes reading the first one. I built Power Dashboard to put those events back into context.",
    sections: [
      [
        "Follow the power path",
        "The one-line diagram connects the utility and generator to the transfer switch, switchboard, UPS systems and downstream distribution. That geometry matters. Two readings moving together make more sense when you can see which equipment they share.",
      ],
      [
        "Try a utility interruption",
        "Open the simulation and watch the UPS systems carry the load while the generator starts. Look at the supply frequency when the load transfers, then check the event journal. The diagram answers what is supplying the load now. The journal answers how it got there.",
      ],
      [
        "Separate the alarm from its acknowledgment",
        "Acknowledging an alarm records that someone saw it. The underlying condition can still be active. The dashboard tracks return to normal separately, which makes it possible to review unresolved conditions at handoff.",
      ],
      [
        "What this demonstrates",
        "The project combines Modbus collection, a live diagram and historical trends. All facility data in the demo is simulated. The first visit can take about a minute while the demo server starts.",
      ],
    ],
    action: [
      "Open the outage simulation",
      "https://power-dashboard-vd3w.onrender.com/",
    ],
    related: [
      "/services/custom-dashboards",
      "/labs/hyperbolic",
      "/services/industrial-software",
    ],
    plan: "dashboard",
  },
  {
    section: "labs",
    slug: "hyperbolic",
    title: "Hyperbolic · Testing a data center cooling controller",
    description:
      "A month-long simulation compared an AI supervisor with a fixed cooling setpoint. See which used less energy and kept rack inlets within the thermal target.",
    lead: "Would a controller with weather forecasts and a view of the cooling plant outperform a fixed supply temperature? In this experiment, the simpler controller won.",
    sections: [
      [
        "Hold the faults constant",
        "For the July data hall experiment in Hyperbolic 0.18.0, I ran the same simulated New York facility through two chiller trips, a hot spell and a load spike. The fixed controller requested 18°C supply air. The other controller chose a setpoint every hour without seeing the future fault schedule.",
      ],
      [
        "Compare energy and temperature together",
        "The fixed baseline used about 1,090 MWh over the month. The AI supervisor used about 1,206 MWh, an increase of 10.64%. A rack inlet exceeded 27°C for 3.5 hours under the baseline and 8 hours under the supervisor. The energy and temperature results pointed in the same direction.",
      ],
      [
        "Why a warmer setpoint can cost more",
        "In this model, server power responds strongly to inlet temperature. A change that appears to save cooling energy can raise the electrical load inside the hall. That additional heat then has to leave through the cooling system.",
      ],
      [
        "What the result can support",
        "This is one simulated month with scripted faults and a particular model of server behavior. It shows why a controller comparison needs a baseline and a facility-wide energy measurement. It cannot establish a setpoint for a real facility.",
      ],
    ],
    action: [
      "Replay Data Hall Live",
      "https://addisontech.github.io/Hyperbolic/hall/",
    ],
    related: [
      "/labs/power-dashboard",
      "/services/industrial-software",
      "/services/ai-integration",
    ],
    plan: "dashboard",
  },
  {
    section: "labs",
    slug: "chalk",
    title: "Chalk · Football scouting and game planning software",
    description:
      "Explore a football coaching platform that connects opponent tendencies, recruiting evaluations and weekly game plans in one interface.",
    lead: "A coach preparing for Friday may start with a simple question. What does this opponent do on third and short, and how often have we actually seen it?",
    sections: [
      [
        "Start in the film room",
        "Chalk organizes opponent tendencies by down, formation, personnel and situation. A staff can move from an overall run-pass split to the specific situation it expects to face. A small sample is a reason to go back to the film.",
      ],
      [
        "Keep scouting and planning distinct",
        "The recruiting board organizes prospects by position, tier and scheme fit. The playbook is for weekly offensive and defensive concepts. Each view has its own job, while the staff can move between them without switching products.",
      ],
      [
        "A design lesson for other teams",
        "A single search box would ask a coach to describe the whole task every time. Dedicated views let the user start with familiar decisions. The same pattern works for an estimator comparing bids and a field lead planning tomorrow’s work.",
      ],
      [
        "Project scope",
        "Chalk is a portfolio build using Next.js, TypeScript and Supabase. The site demonstrates the product design. Access to team workspaces may require sign-in.",
      ],
    ],
    action: ["Visit Chalk", "https://chalk-sable.vercel.app/"],
    related: [
      "/services/custom-software",
      "/labs/smith-agentic",
      "/labs/resume-coach",
    ],
    plan: "software",
  },
  {
    section: "labs",
    slug: "smith-agentic",
    title: "Smith Agentic · A dashboard for multi-agent workflows",
    description:
      "Explore a working interface for assigning tasks to software agents, following progress and reviewing outputs before using them in engineering work.",
    lead: "A finished report tells you little about which step introduced an error. I wanted to see the assignment, the intermediate work and the final file in the same run.",
    sections: [
      [
        "Give each step a job",
        "Consider a document review. One step can collect relevant passages, another can draft findings and a third can check whether the references support each finding. A person still decides which findings to accept.",
      ],
      [
        "Make the run inspectable",
        "The React dashboard connects to a FastAPI service. It uses REST for requests and a WebSocket for updates while tasks run. The run detail view exposes the sequence of steps, and the file view gives the reviewer a place to find the output.",
      ],
      [
        "Try the public interface",
        "Open the demo workspace, pick a crew and inspect the run details. Look for the point where a reviewer could catch a bad assumption before it reaches the next task. Demo records illustrate the interface. They do not represent customer data.",
      ],
      [
        "Where it fits",
        "The extra review steps are useful when the work involves judgment. A simple spreadsheet total is faster to check with a formula. The design decision is which parts of a workflow deserve a model and which need a predictable rule.",
      ],
    ],
    action: [
      "Explore the demo workspace",
      "https://addisontech.github.io/Smith_Agentic_UI/",
    ],
    related: [
      "/services/ai-integration",
      "/services/workflow-automation",
      "/guides/automation-roi",
    ],
    plan: "ai",
  },
  {
    section: "labs",
    slug: "resume-coach",
    title: "Resume Coach · Live feedback for résumé writing",
    description:
      "Compare two versions of a résumé bullet, explore job description matching and preview a document in this browser-based writing tool.",
    lead: "A score is useful only if the writer knows what to change next. Resume Coach puts the feedback next to the sentence while the writer is still editing.",
    sections: [
      [
        "Try one edit at a time",
        "Start with “Responsible for weekly reports.” Change it to “Prepared weekly reports for three production teams.” The second version names the work and its scope. Use a number only when you can support it.",
      ],
      [
        "Show the reasoning behind the score",
        "The bullet analyzer checks for an action verb, a quantified detail and length. The comparison view lets a writer see which dimension changed. The job description matcher separately highlights terms shared with a posting and terms that are missing.",
      ],
      [
        "Keep the draft close to the writer",
        "The builder runs in the browser and saves form data in local storage. That makes it easy to return to a draft on the same device. On a shared computer, use sample text and clear the saved data when finished.",
      ],
      [
        "Know the limit",
        "The checks can catch vague phrasing and overlooked terminology. They cannot determine whether a claim is true or predict an interview. The writer owns that judgment.",
      ],
    ],
    action: [
      "Try the résumé builder",
      "https://addisontech.github.io/resume-portfolio-builder/",
    ],
    related: [
      "/services/custom-software",
      "/labs/chalk",
      "/services/ai-integration",
    ],
    plan: "ui",
  },
  {
    section: "guides",
    slug: "website-cost",
    title: "What does a small business website cost in Upstate SC?",
    description:
      "Compare Sixophor’s website price ranges for restaurants, contractors and shops. Learn which features change the quote and what to ask before paying a deposit.",
    lead: "A restaurant can put a reservation button on its homepage in two very different ways. One sends diners to an existing booking service. The other manages availability, party sizes and cancellations. To a visitor the button looks the same.",
    sections: [
      [
        "Use a range that matches the job",
        "At Sixophor, a basic website starts at $600. Typical scopes are $600–$2,000 for restaurants, $600–$2,500 for retail shops and $1,200–$4,000 for contractors with lead-generation features. These are our planning ranges, not a survey of regional prices.",
      ],
      [
        "Price the work behind the button",
        "For a contractor, a quote form can send a request to an inbox. A more involved version checks the service area, applies minimum charges and creates a job in scheduling software. Ask who maintains the pricing rules and what happens if the scheduling system is unavailable.",
      ],
      [
        "Separate launch costs from ongoing bills",
        "Before comparing quotes, list who pays for the domain, hosting, email, booking system and any payment processing. A one-time build price can look attractive until you add a year of required subscriptions. Ask which accounts will be in your name.",
      ],
      [
        "Bring a short brief",
        "Write down the one action customers should take, the pages you actually need and the software you already pay for. Add a link to a site you like and identify who will update the content. That is usually enough to start a useful scope discussion.",
      ],
      [
        "Compare the handoff",
        "Ask for a walkthrough of one routine update on a phone, a test of the main form and a list of accounts you will own. Sixophor splits payment between deposit and handoff. Confirm the included revisions and any optional maintenance in the written scope.",
      ],
    ],
    action: ["Create a free project brief", "/plan"],
    related: [
      "/services/greenville-sc-web-design",
      "/services/anderson-sc-web-design",
      "/grader",
    ],
    plan: "site",
  },
  {
    section: "guides",
    slug: "automation-roi",
    title: "How to calculate the return on workflow automation",
    description:
      "Work through a reporting example with labor time, review costs, maintenance and break-even math. Test your own numbers with a free calculator.",
    lead: "An eight-hour report rarely turns into eight hours of savings. Someone still has to check the exceptions. A useful estimate starts with the time you expect to get back.",
    sections: [
      [
        "Measure a real week",
        "Time the work from the first export through final approval. Separate copying, checking, correcting and waiting. Count active staff time separately from the hours a file sits in an inbox.",
      ],
      [
        "Subtract the work that remains",
        "Suppose the report takes eight hours per week. Importing and matching rows automatically cuts that to four, including review. At $35 per hour over 52 weeks, the recovered time is worth 4 × $35 × 52, or $7,280 per year.",
      ],
      [
        "Include upkeep and the initial build",
        "An illustrative $50 per month in upkeep reduces annual value to $6,680. With a $4,000 build, the first year leaves $2,680 in net value. Divide that by the initial $4,000 for a 67% first-year return. At a steady rate the build pays back in about 7.2 months.",
      ],
      [
        "Try a less optimistic case",
        "If the team saves only two hours a week, the same math gives $3,040 a year after upkeep. Payback moves to about 15.8 months. That difference can justify testing a single report before funding a bigger project.",
      ],
      [
        "Check whether the time turns into cash",
        "Recovered time can increase capacity without changing payroll. Decide whether you expect fewer overtime hours, faster invoices or more jobs completed. Pick one of those measures and check it after the first month.",
      ],
    ],
    action: ["Change the assumptions", "/plan?design=automation"],
    related: [
      "/services/workflow-automation",
      "/services/custom-dashboards",
      "/services/custom-software",
    ],
    plan: "automation",
  },
];
export const categories = {
  services: "Services",
  labs: "Sixophor Labs",
  guides: "Practical guides",
};
export const pathFor = (entry: Entry) => "/" + entry.section + "/" + entry.slug;
export const labels: Record<string, string> = {
  ...Object.fromEntries(entries.map((e) => [pathFor(e), e.title])),
  "/restaurants": "Restaurant websites",
  "/contractors": "Contractor websites",
  "/shops": "Retail websites",
  "/grader": "Free website grader",
};
