import { ChevronLeft, ChevronRight } from 'lucide-react'
import CodeBlock from './CodeBlock'
import ImageViewer from './ImageViewer'
import RightSidebar from './RightSidebar'
import HeaderAnchor from './HeaderAnchor'

const sections = ['overview', 'environment-setup', 'explore-agent-builder', 'planning', 'build-agent', 'test-iterate']

const sectionTitles = {
  'overview': 'Workshop Overview',
  'environment-setup': 'Environment Setup',
  'explore-agent-builder': 'Agent Builder UI',
  'planning': 'Planning & Context',
  'build-agent': 'Build with Claude Code',
  'test-iterate': 'Test & Iterate'
}

function MainContent({ activeSection, setActiveSection }) {
  const currentIndex = sections.indexOf(activeSection)
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex < sections.length - 1

  const goToPrevious = () => {
    if (hasPrevious) setActiveSection(sections[currentIndex - 1])
  }

  const goToNext = () => {
    if (hasNext) setActiveSection(sections[currentIndex + 1])
  }

  let steps = []
  if (activeSection === 'environment-setup') {
    steps = [
      { id: 'step1-labs', label: 'Step 1: Agentforce Labs' },
      { id: 'step2-org', label: 'Step 2: Find Your Org' },
      { id: 'step3-auth', label: 'Step 3: CLI Authentication' },
      { id: 'step4-project', label: 'Step 4: Create DX Project' },
      { id: 'step5-authenticate', label: 'Step 5: Authenticate Org' },
      { id: 'step6-claude', label: 'Step 6: Install Claude Code' }
    ]
  } else if (activeSection === 'explore-agent-builder') {
    steps = [
      { id: 'step7-open-org', label: 'Step 7: Open the Org' },
      { id: 'step8-studio', label: 'Step 8: Agentforce Studio' },
      { id: 'step9-create', label: 'Step 9: Create Agent' },
      { id: 'step10-name', label: 'Step 10: Name Your Agent' },
      { id: 'step11-explore', label: 'Step 11: Explore Builder' }
    ]
  } else if (activeSection === 'planning') {
    steps = [
      { id: 'step12-context', label: 'Step 12: Add Context Files' },
      { id: 'architecture', label: 'Architecture Overview' },
      { id: 'tone-of-voice', label: 'Tone of Voice' }
    ]
  } else if (activeSection === 'build-agent') {
    steps = [
      { id: 'step13-prompt', label: 'Step 13: The Prompt' },
      { id: 'what-happens', label: 'What Claude Code Does' },
      { id: 'alternative-approaches', label: 'Alternative Approaches' }
    ]
  } else if (activeSection === 'test-iterate') {
    steps = [
      { id: 'step14-test', label: 'Step 14: Test in Builder' },
      { id: 'step15-enable', label: 'Step 15: Enable on Record' },
      { id: 'step16-iterate', label: 'Step 16: Iterate' }
    ]
  }

  return (
    <>
      <main className="main-content">
        {activeSection === 'overview' && <Overview />}
        {activeSection === 'environment-setup' && <EnvironmentSetup />}
        {activeSection === 'explore-agent-builder' && <ExploreAgentBuilder />}
        {activeSection === 'planning' && <Planning />}
        {activeSection === 'build-agent' && <BuildAgent />}
        {activeSection === 'test-iterate' && <TestIterate />}

        <div className="nav-arrows">
          {hasPrevious && (
            <button className="nav-button prev" onClick={goToPrevious}>
              <span className="nav-button-label">
                <ChevronLeft size={14} />
                Previous page
              </span>
              <span className="nav-button-title">{sectionTitles[sections[currentIndex - 1]]}</span>
            </button>
          )}
          {hasNext && (
            <button className="nav-button next" onClick={goToNext}>
              <span className="nav-button-label">
                Next page
                <ChevronRight size={14} />
              </span>
              <span className="nav-button-title">{sectionTitles[sections[currentIndex + 1]]}</span>
            </button>
          )}
        </div>
      </main>
      <RightSidebar steps={steps} />
    </>
  )
}

function Overview() {
  return (
    <div className="content-section">
      <h1>Pronto x Agentforce Workshop</h1>

      <div className="scenario-box">
        <p><strong>Goal:</strong> Build an AI-powered customer service agent that automatically handles Pronto's product complaints and payment issues using Agentforce and Claude Code.</p>
      </div>

      <h2>What We're Building</h2>
      <p>By the end of this workshop, you'll have a working Agentforce employee agent that:</p>
      <ul>
        <li>Reads incoming customer service Cases</li>
        <li>Determines the case reason (product issue vs. payment issue)</li>
        <li>Routes to the correct specialist subagent using declarative logic (no LLM overhead for routing)</li>
        <li>Takes actions: adds items to basket, triggers refunds, or resolves payment issues</li>
        <li>Writes a friendly customer reply email as Pronto</li>
        <li>Summarises what happened back to the service employee</li>
      </ul>

      <h2>Architecture</h2>
      <ImageViewer src="/images/agent_design.png" alt="Agent Architecture Diagram" />

      <h3>Key Design Decisions</h3>
      <ul>
        <li>The <strong>coordinator (start agent)</strong> uses deterministic <code>if/else</code> routing based on the Case Reason field — no LLM reasoning wasted on routing</li>
        <li><strong>Domain subagents</strong> (<code>product_issues</code> and <code>payment</code>) reason over the case subject &amp; description to decide <em>which</em> action to take</li>
        <li>A shared <strong><code>write_response</code> subagent</strong> handles the customer reply email so tone stays consistent across all case types</li>
        <li>All actions are Apex-backed — in this prototype they return confirmation strings, but in production they'd integrate with Pronto's backend systems</li>
      </ul>

      <h2>Workshop Flow</h2>
      <div className="activity-box">
        <ul>
          <li>Environment setup &amp; org provisioning</li>
          <li>Explore the Agent Builder UI</li>
          <li>Add planning context, build the agent with Claude Code</li>
          <li>Test live &amp; iterate</li>
        </ul>
      </div>
    </div>
  )
}

function EnvironmentSetup() {
  return (
    <div className="content-section">
      <h1>Environment Setup</h1>
      <p>In this section, you'll set up your development environment: get an Agentforce Labs org, authenticate the Salesforce CLI, and install Claude Code with Agentforce skills.</p>

      <HeaderAnchor id="step1-labs">Step 1: Get Your Agentforce Labs Org</HeaderAnchor>
      <p>Go to <a href="https://labs.agentforce.com/" target="_blank" rel="noopener noreferrer">Agentforce Labs</a> and log in with your Trailhead account. This gives you a pre-configured org with all Agentforce features enabled.</p>
      <ImageViewer src="/images/labs.png" alt="Agentforce Labs homepage" />

      <hr className="step-divider" />

      <HeaderAnchor id="step2-org">Step 2: Find Your Org Credentials</HeaderAnchor>
      <p>In the top-right corner, click <strong>Labbox</strong> to open the dropdown menu, then select <strong>Manage Orgs</strong> to see your active org details.</p>
      <ImageViewer src="/images/labbox_menu.png" alt="Labbox dropdown showing Manage Orgs" />
      <ImageViewer src="/images/manage_org.png" alt="Manage Orgs option" />

      <hr className="step-divider" />

      <HeaderAnchor id="step3-auth">Step 3: Get the SF CLI Authentication Command</HeaderAnchor>
      <p>On the org management page, scroll down to the <strong>"SF CLI Authentication"</strong> section. You'll see three values:</p>
      <ul>
        <li><strong>SFDX Auth URL</strong> — used for headless auth</li>
        <li><strong>Refresh Token</strong> — for programmatic access</li>
        <li><strong>"Run this command to authenticate"</strong> — copy this one</li>
      </ul>
      <p>Copy the command under <strong>"Run this command to authenticate"</strong> — you'll paste it into your terminal in Step 5.</p>
      <ImageViewer src="/images/sf_cli_auth.png" alt="SF CLI Authentication section with copy button" />

      <hr className="step-divider" />

      <HeaderAnchor id="step4-project">Step 4: Create a Salesforce DX Project</HeaderAnchor>
      <p>Open VS Code and create a new Salesforce project:</p>
      <ol>
        <li>Open the Command Palette: <code>CMD + SHIFT + P</code> (Mac) or <code>CTRL + SHIFT + P</code> (Windows)</li>
        <li>Type: <code>SFDX: Create Project</code></li>
        <li>Choose <strong>Standard</strong> template</li>
        <li>Give it a name (e.g., <code>pronto-agent</code>)</li>
      </ol>
      <p>This scaffolds your local project structure with <code>force-app/</code>, <code>config/</code>, and <code>sfdx-project.json</code>.</p>

      <hr className="step-divider" />

      <HeaderAnchor id="step5-authenticate">Step 5: Authenticate Your Org</HeaderAnchor>
      <p>Open the integrated terminal in VS Code and paste the authentication command you copied in Step 3. This connects your local project to the Agentforce Labs org and sets it as your default.</p>
      <p>If the command doesn't work, you can alternatively log in via the browser:</p>
      <CodeBlock code="sf org login web --alias pronto-lab --set-default" language="bash" />

      <hr className="step-divider" />

      <HeaderAnchor id="step6-claude">Step 6: Install Claude Code &amp; Agentforce Skills</HeaderAnchor>
      <p>In Agentforce Labs, navigate to the menu: <strong>Start Building</strong> → <strong>Build Anywhere</strong> → <strong>Claude Code</strong> (or your preferred coding tool).</p>
      <p>Follow the setup instructions on that page. The key step is installing the Agentforce ADLC skills plugin:</p>
      <ImageViewer src="/images/claude_code_setup.png" alt="Claude Code setup showing Agentforce ADLC skills installation" />

      <p>Install the official Claude Code plugin:</p>
      <CodeBlock code="/plugin install agentforce-adlc" language="bash" />

      <p>Or use the full setup script (also installs Salesforce CLI if needed):</p>
      <CodeBlock code="curl -sSL https://raw.githubusercontent.com/SalesforceAIResearch/agentforce-adlc/main/setup.sh | bash" language="bash" />

      <div className="scenario-box">
        <p><strong>Important:</strong> Restart Claude Code after installing skills so they load correctly.</p>
      </div>
    </div>
  )
}

function ExploreAgentBuilder() {
  return (
    <div className="content-section">
      <h1>Explore the Agent Builder</h1>
      <p>Before we start coding, let's explore the visual Agent Builder to understand what we're building against. This gives you a feel for how agents are structured in Salesforce.</p>

      <HeaderAnchor id="step7-open-org">Step 7: Open Your Org</HeaderAnchor>
      <p>Open your org — you can do this from VS Code's Command Palette (<code>SFDX: Open Default Org</code>) or from the Agentforce Labs website directly.</p>
      <ImageViewer src="/images/open_org.png" alt="Open org from Agentforce Labs" />

      <hr className="step-divider" />

      <HeaderAnchor id="step8-studio">Step 8: Open Agentforce Studio</HeaderAnchor>
      <p>In the App Launcher (the grid/waffle icon top-left), search for and open <strong>Agentforce Studio</strong>. This is where all your agents live.</p>
      <ImageViewer src="/images/agentforce_studio.png" alt="Agentforce Studio in App Launcher" />

      <hr className="step-divider" />

      <HeaderAnchor id="step9-create">Step 9: Create Your First Agent</HeaderAnchor>
      <p>Click <strong>"New Agent"</strong> above the agents list. You'll see a prompt asking what you want the agent to do, plus several templates below.</p>
      <p>Select the <strong>"Agentforce Employee Agent"</strong> template. This gives us a solid starting point with built-in guardrails for off-topic handling and ambiguous questions.</p>
      <ImageViewer src="/images/new_agent_template.png" alt="New Agent dialog showing Employee Agent template" />

      <hr className="step-divider" />

      <HeaderAnchor id="step10-name">Step 10: Name Your Agent</HeaderAnchor>
      <p>Name your agent: <code>pronto agent</code></p>
      <p>This creates the agent with developer name <code>pronto_agent</code> — we'll reference this later when building with code.</p>
      <ImageViewer src="/images/agent_name.png" alt="Naming the agent 'pronto agent'" />

      <hr className="step-divider" />

      <HeaderAnchor id="step11-explore">Step 11: Explore the Agent Builder</HeaderAnchor>
      <p>Take a few minutes to explore the Agent Builder UI. Notice the key sections:</p>
      <ul>
        <li><strong>Agent Definition</strong> — basic info, name, and description</li>
        <li><strong>Subagents</strong> — the default ones (GeneralFAQ, off_topic, ambiguous_question) that came with the template</li>
        <li><strong>Variables</strong> — including <code>currentRecordId</code> which we'll use to identify which Case the agent is working on</li>
        <li><strong>Connections &amp; Data</strong> — how the agent accesses your org data</li>
      </ul>
      <ImageViewer src="/images/agent_builder.png" alt="Agent Builder showing pronto agent structure" />

      <div className="scenario-box">
        <p><strong>📖 Official Documentation:</strong> To learn more about building agents with code, check out the <a href="https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html" target="_blank" rel="noopener noreferrer">Agent Script official documentation</a>.</p>
      </div>

      <div className="scenario-box">
        <p><strong>What's next:</strong> We'll be replacing the default subagents with our custom Pronto-specific ones using code. The Employee Agent template gives us the shell and guardrails — we'll customise the brain.</p>
      </div>
    </div>
  )
}

function Planning() {
  return (
    <div className="content-section">
      <h1>Planning &amp; Context</h1>
      <p>Before we prompt Claude Code, we need to give it context about what we're building. AI coding tools work best when they have domain knowledge — in our case, that means the agent architecture and a quick brief on Pronto's tone.</p>

      <HeaderAnchor id="step12-context">Step 12: Add Planning Files</HeaderAnchor>
      <p>Create a <code>planning</code> folder in your SFDX project root and add this file:</p>
      <ImageViewer src="/images/planning_folder.png" alt="Planning folder structure in VS Code" />

      <ol>
        <li><strong><code>planning/agent_design.png</code></strong> — The architecture diagram showing the coordinator → domain subagents → write_response flow</li>
      </ol>

      <p>This file gives Claude Code the visual context it needs. The tone-of-voice instructions for Pronto live directly in the build prompt in the next step — no separate file required.</p>

      <div className="scenario-box">
        <h4>Important: File Paths Matter</h4>
        <p>In Step 13, the build prompt references the diagram using <code>@planning/agent_design.png</code>. The <code>@</code> syntax tells Claude Code to read that file as context. If you place it at a different path, update the reference in the prompt accordingly.</p>
      </div>

      <hr className="step-divider" />

      <HeaderAnchor id="architecture">Architecture Overview</HeaderAnchor>
      <p>Here's the agent architecture we're implementing. Understanding this helps you customise the prompt or iterate after the initial build:</p>

      <ImageViewer src="/images/agent_design.png" alt="Agent Architecture — Coordinator routes to domain subagents" />

      <h3>How It Works</h3>
      <div className="activity-box">
        <ul>
          <li><strong>Coordinator (start agent)</strong> — Gets case details via Apex, reads the Case Reason field, and uses deterministic <code>if/else</code> to route. No LLM reasoning here — just fast, predictable routing.</li>
          <li><strong>Product Issues subagent</strong> — Reasons over the case subject + description. Decides whether to add items to basket or trigger a refund. Then calls the write_response subagent.</li>
          <li><strong>Payment subagent</strong> — Same pattern: reasons over the case, resolves the payment issue, then calls write_response.</li>
          <li><strong>Write Response subagent</strong> — Shared across both domains. Writes a short, friendly customer email signed off as Pronto.</li>
        </ul>
      </div>

      <hr className="step-divider" />

      <HeaderAnchor id="tone-of-voice">Tone of Voice</HeaderAnchor>
      <p>For this workshop we keep the tone-of-voice instructions intentionally short — the goal is to see how a few clear sentences in the prompt are enough to get a consistent, on-brand reply. The <code>write_response</code> subagent simply needs to draft a warm, helpful customer email signed off as Pronto.</p>

      <ul>
        <li>Always respond in <strong>English</strong></li>
        <li>Friendly, helpful, conversational — never robotic</li>
        <li>Short and to the point: 4–6 sentences, around 60–90 words</li>
        <li>Acknowledge the issue, explain what was done, and close warmly</li>
        <li>Sign off as <strong>Pronto</strong> — never use a customer name or AI-style filler</li>
      </ul>

      <div className="scenario-box">
        <h4>Example reply</h4>
        <p>"Thanks for letting us know! Sorry the avocados arrived bruised — that's not what we want for you. I've added a free replacement to your next basket so you don't have to wait. If anything else looks off, just send another note and we'll sort it out."</p>
        <p style={{ marginTop: '8px', color: 'var(--muted-foreground)' }}>— The Pronto team</p>
      </div>

      <p>That's it. You'll see in the next step how this brief becomes part of the build prompt directly, instead of needing a separate context file.</p>
    </div>
  )
}

function BuildAgent() {
  return (
    <div className="content-section">
      <h1>Build the Agent with Claude Code</h1>
      <p>Now for the main event. We'll use a single comprehensive prompt to have Claude Code build the entire agent — Apex actions, Agent Script, deployment, and publishing — in one go.</p>

      <HeaderAnchor id="step13-prompt">Step 13: Run the Build Prompt</HeaderAnchor>
      <p>Open Claude Code in your terminal, the VS Code extension, or the desktop app:</p>
      <ImageViewer src="/images/claude_code_terminal.png" alt="Claude Code ready in terminal" />

      <p>Copy and paste the following prompt. This is a comprehensive instruction that tells Claude Code exactly what to build:</p>

      <div className="scenario-box">
        <h4>About the @ file reference</h4>
        <p>The prompt uses <code>@planning/agent_design.png</code> — that's a Claude Code file reference that injects the architecture diagram as context. It points to the file you created in Step 12. If you placed it at a different path, update the reference to match.</p>
      </div>

      <CodeBlock
        code={`Please build a Pronto Agentforce employee agent end-to-end: analyse the org, implement and publish, test with live preview, and generate a results report in html.

The agent we want to build:

- It should be an employee agent used on Cases
- Pronto is a supermarket / groceries provider
- Cases are either product complaints (missing/wrong/damaged items, delivery issues) or payment issues (charges, refunds, payouts, fraud)
- The agent needs to get the case details, decide what the case reason is, and route to the correct subagent
- The start_agent should do declarative routing only — no LLM reasoning for the routing decision, just if/else based on case reason
- Two domain subagents: \`product_issues\` and \`payment\` — group related case reason picklist values to each
- Each domain subagent reasons over subject + description, calls its Apex action, then routes to a shared \`write_response\` subagent
- The \`write_response\` subagent writes a short, friendly customer email reply IN ENGLISH, signed off as Pronto, and then calls reply_to_case. Tone: warm, helpful, conversational. 4–6 sentences, around 60–90 words. Acknowledge the issue, say what was done, close warmly. Never use the customer's name. Never use AI-style filler or em-dashes for drama. Sign off as "The Pronto team" or similar.
- The domain subagents should summarize back to the user what actions have been taken, show the exact subagent route (e.g. agent_router → product_issues → write_response) and actions called (e.g. ProntoGetCaseDetails → ProntoAddToBasket → ProntoReplyToCase), and show the email that was sent — all in a modern, styled HTML response using inline CSS with card-based layout, rounded corners, and subtle gradients (instruct this in the subagent instructions with a full HTML template). Use Pronto orange (#ff6a00) as the accent color in the HTML.
- Any case reason that doesn't fit either group should be politely refused in English
- The welcome message should suggest a simple utterance like "Start" so the user knows how to trigger processing — and the entire agent must operate in English

Actions needed (4 Apex stubs — this is a prototype, keep it simple):
- \`ProntoGetCaseDetails\` — real SOQL on Case by Id, returns caseId, caseReason, caseSubject, caseDescription, customerFirstName
- \`ProntoAddToBasket\` — returns a confirmation string
- \`ProntoResolvePayment\` — returns a confirmation string
- \`ProntoReplyToCase\` — returns a confirmation string

Building the agent:
- Retrieve the existing \`pronto_agent\` AiAuthoringBundle from the org and update it
- Keep the standard variables such as \`currentRecordId\` — remove everything else (existing subagents, etc)
- Query the Case.Reason picklist values to see what we're routing on
- Build the agentscript and validate + publish to the org
- Pull a few sample Cases for grounding test utterances

Don't spin up claude subagents for these tasks, and don't test the agent — we will test it live.

Important: Any subagent that calls an action as its final step (like \`write_response\` calling \`reply_to_case\`) MUST include explicit stop-after-action instructions to prevent looping. Add something like: "Once you have called the action, you are DONE. Do NOTHING else." — the LLM will otherwise re-enter reasoning and repeat the action.

Attached for reference:
- Architecture sketch: @planning/agent_design.png

Use the /developing-agentforce skill for Agent Script syntax. Use \`sf\` CLI (not sfdx), always pass \`--json\``}
        language="text"
      />

      <hr className="step-divider" />

      <HeaderAnchor id="what-happens">What Claude Code Will Do</HeaderAnchor>
      <p>When you run this prompt, Claude Code will execute these steps automatically:</p>

      <ol>
        <li><strong>Analyse the org</strong> — Query the <code>Case.Reason</code> picklist values and retrieve the existing <code>pronto_agent</code> AiAuthoringBundle</li>
        <li><strong>Write Apex classes</strong> — Create the 4 action stubs:
          <ul>
            <li><code>ProntoGetCaseDetails</code> — Real SOQL query on Case</li>
            <li><code>ProntoAddToBasket</code> — Stub returning confirmation</li>
            <li><code>ProntoResolvePayment</code> — Stub returning confirmation</li>
            <li><code>ProntoReplyToCase</code> — Stub returning confirmation</li>
          </ul>
        </li>
        <li><strong>Author the Agent Script</strong> — Build the <code>.agent</code> file with:
          <ul>
            <li>Coordinator routing logic (if/else on case reason)</li>
            <li>Product issues subagent with reasoning + actions</li>
            <li>Payment subagent with reasoning + actions</li>
            <li>Write response subagent with the Pronto reply tone</li>
          </ul>
        </li>
        <li><strong>Deploy &amp; Publish</strong> — Push everything to the org and publish the agent version</li>
      </ol>

      <div className="scenario-box">
        <p><strong>Note:</strong> This process typically takes 3–5 minutes. Claude Code will show you each step as it executes — deploying Apex, writing the agent script, validating, and publishing.</p>
      </div>

      <hr className="step-divider" />

      <HeaderAnchor id="alternative-approaches">Alternative Approaches</HeaderAnchor>
      <p>Claude Code with the Agentforce ADLC plugin is what we'll use today, but there are several other ways to build Agentforce agents:</p>

      <h3>Agent Builder UI (Manual)</h3>
      <p>The point-and-click interface you explored in Step 11. Still one of the best ways to build agents — especially for complex architectures where you want full control over every routing decision, subagent configuration, and action mapping. It's more time-consuming than prompting, but gives you direct visibility into exactly what's configured.</p>

      <h3>Agentforce Vibes</h3>
      <p>Salesforce's own natural-language agent builder — describe what you want in plain English and it generates the agent for you. A great preconfigured solution that's deeply integrated with the Salesforce platform out of the box.</p>
      <ImageViewer src="/images/agentforce_vibes.webp" alt="Agentforce Vibes — natural language agent building" />
      <p>The upcoming <strong>Agentforce Vibes 2.0</strong> will be powered by Claude Code (Claude Agent SDK), bringing even more powerful code generation and reasoning capabilities to the platform.</p>
      <p><a href="https://developer.salesforce.com/docs/platform/einstein-for-devs/overview" target="_blank" rel="noopener noreferrer">Agentforce for Developers Documentation</a></p>

      <h3>sf-pi (Salesforce Platform Intelligence)</h3>
      <p>A powerful open-source Salesforce coding agent from Salesforce itself. It understands Salesforce metadata deeply and can build, deploy, and test platform code autonomously.</p>
      <ImageViewer src="/images/pi-agent.jpg" alt="sf-pi — Salesforce Platform Intelligence agent" />
      <p><a href="https://github.com/salesforce/sf-pi" target="_blank" rel="noopener noreferrer">github.com/salesforce/sf-pi</a></p>

      <h3>Other Coding Tools</h3>
      <p>Any AI coding tool (Cursor, Windsurf, Copilot) can work with Salesforce metadata — the key is giving it the right context about Agent Script syntax and Salesforce DX project structure. The <code>/developing-agentforce</code> skill in Claude Code provides this context automatically.</p>
    </div>
  )
}

function TestIterate() {
  return (
    <div className="content-section">
      <h1>Test &amp; Iterate</h1>
      <p>Once Claude Code finishes building and publishing, it's time to see your agent in action — first in the Builder preview, then live on a Case record.</p>

      <HeaderAnchor id="step14-test">Step 14: Test in Agent Builder</HeaderAnchor>
      <p>The Agent Builder has a built-in preview panel where you can test your agent with real record context. This is the fastest way to validate your agent works before enabling it for users.</p>

      <ol>
        <li>Open the <strong>pronto agent</strong> in Agentforce Studio</li>
        <li>Click <strong>Open in Agent Builder</strong></li>
        <li>In the top-left, click the <strong>Conversation Preview</strong> panel</li>
        <li>Set the context variable <code>currentRecordId</code> to a real Case ID from your org (e.g. <code>500...</code>)</li>
        <li>Type something like: <em>"Start"</em> or <em>"Process this case"</em></li>
      </ol>

      <ImageViewer src="/images/testing.png" alt="Agent Builder preview with Case context — setting currentRecordId" />

      <p>Watch how the agent:</p>
      <ul>
        <li>Fetches the case details and routes based on the case reason (declarative — no LLM call for routing)</li>
        <li>Calls the appropriate domain action (e.g. <code>ProntoResolvePayment</code> for payment issues, <code>ProntoAddToBasket</code> for product complaints)</li>
        <li>Writes a friendly customer reply email signed off as Pronto</li>
        <li>Summarises what happened back to you in a formatted HTML response</li>
      </ul>

      <div className="scenario-box">
        <h4>Setting the Record Context</h4>
        <p>The <code>currentRecordId</code> variable is how the agent knows which Case to work with. In the preview panel, you enter a Case ID manually. When the agent runs on a real record page (Step 15), this is set automatically.</p>
        <p>To find Case IDs, run: <code>sf data query --query "SELECT Id, Reason, Subject FROM Case LIMIT 5" --json</code></p>
      </div>

      <p>For more details on testing agents in the Builder, see the <a href="https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&type=5" target="_blank" rel="noopener noreferrer">Salesforce documentation on testing agents</a>.</p>

      <hr className="step-divider" />

      <HeaderAnchor id="step15-enable">Step 15: Enable on Case Record</HeaderAnchor>
      <p>Since this is an <strong>employee agent</strong>, it can run directly on the Case record page — automatically reading the case you have open. This is the real-world experience for Pronto's service agents.</p>

      <h3>Enable Employee Agent Access</h3>
      <p>Before the agent appears on record pages, you need to grant access via a Profile or Permission Set:</p>
      <ol>
        <li>Go to <strong>Setup → Profiles → System Administrator</strong> (or your target profile)</li>
        <li>Scroll to <strong>Assigned Agentforce Service Agents</strong></li>
        <li>Add your <strong>pronto agent</strong> to the list</li>
        <li>Save the profile</li>
      </ol>

      <p>For full details on managing employee agent access, see: <a href="https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5" target="_blank" rel="noopener noreferrer">Manage Employee Agent Access</a></p>

      <h3>Use the Agent on a Case</h3>
      <p>Once access is enabled, navigate to any Case record. You'll see the Agentforce panel on the right side of the page. The agent automatically has context of the case you're viewing — no need to paste a record ID.</p>

      <ImageViewer src="/images/employee_agent_case.png" alt="Employee agent running on a Case record page" />

      <p>Just type <em>"Start"</em> and watch it work. The agent reads the case, routes, takes action, and writes a response — all without leaving the record page.</p>

      <hr className="step-divider" />

      <HeaderAnchor id="step16-iterate">Step 16: Iterate &amp; Customise</HeaderAnchor>
      <p>This is where the real workshop begins. Now that you have a working base agent, try these customisations:</p>

      <h3>Routing Logic</h3>
      <ul>
        <li>Add more case reason categories</li>
        <li>Handle edge cases (what if case reason is blank?)</li>
        <li>Add a third domain subagent for delivery issues</li>
      </ul>

      <h3>Tone Tuning</h3>
      <ul>
        <li>Adjust the <code>write_response</code> instructions for different scenarios</li>
        <li>Add example responses for the agent to learn from</li>
        <li>Test with complaint vs. positive feedback cases</li>
      </ul>

      <h3>Guardrails</h3>
      <ul>
        <li>What should happen when the agent is unsure?</li>
        <li>Add escalation logic for sensitive cases</li>
        <li>Detect repeat-issue language ("again", "still", "every time")</li>
      </ul>

      <h3>Extended Actions</h3>
      <ul>
        <li>Make the Apex stubs do real work (actual basket API calls, refund triggers)</li>
        <li>Add knowledge article retrieval (RAG) for policy lookups</li>
        <li>Implement multi-product handling rules</li>
      </ul>

      <h2>Troubleshooting</h2>
      <table>
        <thead>
          <tr>
            <th>Issue</th>
            <th>Solution</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>"No default org" error</td>
            <td>Run <code>sf org list</code> to check connected orgs, then <code>sf config set target-org=&lt;username&gt;</code></td>
          </tr>
          <tr>
            <td>Agent publish fails</td>
            <td>Check the Problems panel in Agent Builder — often a missing variable or action reference</td>
          </tr>
          <tr>
            <td>Apex deploy fails</td>
            <td>Run <code>sf project deploy start --metadata ApexClass --json</code> for detailed errors</td>
          </tr>
          <tr>
            <td>Agent doesn't route correctly</td>
            <td>Verify Case.Reason picklist values match exactly what's in your if/else conditions</td>
          </tr>
          <tr>
            <td>Tone doesn't sound right</td>
            <td>Iterate on the write_response subagent instructions — add more examples</td>
          </tr>
          <tr>
            <td>Agent doesn't appear on record page</td>
            <td>Check Profile assignment — the agent must be added to <strong>Assigned Agentforce Service Agents</strong> on the user's profile</td>
          </tr>
        </tbody>
      </table>

      <h2>Resources</h2>
      <ul>
        <li><a href="https://developer.salesforce.com/docs/einstein/genai/guide/agent-dx.html" target="_blank" rel="noopener noreferrer">Agentforce DX Developer Guide</a></li>
        <li><a href="https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html" target="_blank" rel="noopener noreferrer">Agent Script Reference</a></li>
        <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&type=5" target="_blank" rel="noopener noreferrer">Test Agents in Agent Builder</a></li>
        <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5" target="_blank" rel="noopener noreferrer">Manage Employee Agent Access</a></li>
        <li><a href="https://labs.agentforce.com/" target="_blank" rel="noopener noreferrer">Agentforce Labs</a></li>
        <li><a href="https://docs.anthropic.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer">Claude Code Documentation</a></li>
      </ul>
    </div>
  )
}

export default MainContent
