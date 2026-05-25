

                                ![][image1]

# Sign up for a Salesforce org

### Obtain a demo org from OrgFarm 

1. Go to [https://orgfarm.salesforce.com/signup](https://orgfarm.salesforce.com/signup).  
2. Enter the event code: `BCK9KJZW` (this is case-sensitive).   
3. Enter your contact information.  
4. Select **Submit**.  
5. Click **Open Your Salesforce Org**.  
6. You will also receive an email with a link to open this Salesforce org.

# **Exercise 1: Launch and Configure Agentforce Vibes**

### **Step 1: Launch Agentforce Vibes**

1. Open the Setup Menu and click Agentforce Vibes.  
   ![][image2]  
2. Accept the Terms and Conditions.  
   ![][image3]

3. The Agentforce Sidebar should be open by default, if it is not you can select the Agentforce Vibes Icon in the sidebar to open.  
4. Select I agree to the terms and click Enable and Start Building.  
   ![][image4]

### **Step 2: Configure the Agentforce Vibes Sidebar**

1. Open the Agentforce Vibes Sidebar.  
   ![][image5]  
2. You can modify the Auto-approve settings to adjust the actions an agent can take on your behalf.  
   ![][image6]  
3. We will install several Agent SKILLS to help our agent with developing, execute the below command inside the terminal, or ask the agent to execute the command:   
   * curl \-fsSL https://raw.githubusercontent.com/flemx/world\_tour/main/sync-skills.sh | bash  
4. You can click on the skills tab to see the skills that have been installed (Source code: https://github.com/forcedotcom/afv-library):  
   ![][image7]  
5. You can also add custom rules here if you want to provide project specific instructions

### **Step 3: Update the Salesforce DX MCP Servers**

1. In the Agentforce Vibes Sidebar, Click Manage MCP Servers.  
2. Click the Configuration Icon.  
   ![][image8]  
3. Click Configure MCP Servers to open the configuration file (a4d\_mcp\_settings.json).  
   ![][image9]  
4. Replace the contents with the following:

```json
{
  "mcpServers": {
    "https://github.com/salesforcecli/mcp": {
      "disabled": false,
      "type": "stdio",
      "timeout": 600,
      "command": "node",
      "args": [
        "/home/codebuilder/.local/share/code-server/User/globalStorage/salesforce.salesforcedx-einstein-gpt/MCP/a4d-mcp-wrapper.js",
        "@salesforce/mcp@latest",
        "--orgs",
        "ALLOW_ALL_ORGS",
        "--toolsets",
        "metadata,lwc-experts,data,code-analysis,users",
        "--tools",
        "run_apex_test",
        "--allow-non-ga-tools"
      ]
    }
  }
}
```

We have activated the experimental MCP tools using the \--allow-non-ga-tools flag. You can see all available MCP tools on the [Salesforce CLI](https://github.com/salesforcecli/mcp/blob/main/README.md#mcp-client-configurations) GitHub repository.

### **Step 4: Enable Local Development**

1. Open your Salesforce org from the status bar at the bottom of the IDE using the Open Default Org in Browser Button.  
   ![][image10]  
   ![][image11]  
2. Navigate to Setup.  
3. Search for and Select Local Dev in the quick find.  
4. Set Enable Local Dev to On.  
5. Back in Agentforce Vibes, Open the Extensions Sidebar.  
6. Search for Salesforce Live Preview and Select it.  
7. Click Install and Trust Publisher & Install to install the extension.

### **Step 5: Configure Your Project**

1. Open the Org Browser Sidebar to retrieve your project metadata.  
2. Expand Custom Objects and retrieve (download) the following standard objects:  
   * Account  
   * Lead  
   * Opportunity

   ![][image12]

3. Expand **LightngingComponentBundle** and download the genericPageHeader component.  
4. Confirm your project folder includes:  
   * Account, Lead, and Opportunity metadata  
   * The genericPageHeader LWC

Your project is now fully configured with the metadata Agentforce Vibes needs to plan and generate the Partner Performance Dashboard.

### 

## Exercise 2: Build a Partner Performance Dashboard

In this Exercise, you will use Agentforce Vibes to build a custom CRM app using natural language prompts. This approach to software development is called enterprise vibe coding.

**Scenario**

The Partner Management team needs visibility into the performance of their integration partners. Partners are represented as Accounts, and their sales activity is tracked in Leads and Opportunities. Leadership needs a single place to see KPIs across all partners, including revenue, pipeline, and win rates.

You have been tasked with building a Partner Performance Dashboard to surface these insights.

**Activity**

This activity is designed to be completed in several steps. Each step builds on the previous one to create a complete Salesforce application.

* Plan: Create a project plan with Agentforce Vibes  
* Build: Generate the Partner Performance Dashboard using Apex and Lightning Web Components  
* Deploy: Deploy the generated application to your Salesforce org  
* Preview and Test: Open and test your new dashboard

### 

### **Step 1: Plan your app with Agentforce**

While you can build an app with individual prompts, it is more effective to start with a complete plan. In this step, you will use Agentforce Vibes in Plan mode to generate a project specification for the Partner Performance Dashboard.

* Click the \+ button in the Agentforce Vibes Sidebar to start a new task.  
* Switch the mode toggle to Plan.  
* Copy and enter the following prompt into the Agentforce Vibes input box:  
  Here’s a simpler, plain‑language Plan‑mode prompt you can use:

```
Analyze the metadata in this Salesforce DX project and write a project plan for a "Partner Performance Dashboard."

Look at what already exists in this project:
- Objects, fields, and record types (especially Account, Lead, and Opportunity)
- Lightning Web Components
- Apex classes
- Tabs

Use only existing fields and metadata. Do NOT plan to create any new custom fields.

Write the plan with EXACTLY 6 sections, using these headings:

1) Scope
Describe the overall goal: a Partner Performance Dashboard built as a Lightning Web Component. It should have KPI summary tiles and a sortable detail table. List the main deliverables:
- One new dashboard LWC
- One Apex service class
- permission set for the partner custom tab

2) Data Model
Explain how the dashboard will use the existing Account, Lead, and Opportunity objects to measure partner performance. List which existing fields and relationships you will use for things like Tier, Leads, Opportunities, Won deals, and Revenue. If a useful field is missing, call it out as an assumption, but do NOT add a step to create it.

3) LWC
Describe the design of the new dashboard LWC:
- It should support `lightning__AppPage`, `lightning__HomePage`, and `lightning__RecordPage` within its targets and be exposed to the Lightning App Builder
- It should use lightning-card tiles for high-level KPIs, containing: a top-left icon, a label, a large emphasized numeric value, and a small subtitle
- It should use a lightning-datatable with columns like Rank, Partner, Tier (styled like badges or buttons), Leads, Opps, Won, Revenue, etc.
- Include a **"Refresh"** `lightning-button` (with `utility:refresh` icon) aligned to the top right of the table container
- It should call an Apex method with @wire to get the data.
- It should describe how loading, empty, and error states will look.


5) Permission Set
Explain how to create the existing Partner_Management permission set:
- Give access to the new Apex class
- Make sure it has access to the custom tab created

6) Apex Service
Describe one Apex service class:
- Mark it as "with sharing"
- Include a single @AuraEnabled(cacheable=true) method
- Query Accounts and related Leads and Opportunities
- Aggregate the data into a list of partner metrics (for example: Rank, Partner, Tier, Leads, Opps, Won, Revenue, Win Rate)
- Sort the results in a useful way (for example, by Revenue or number of Won opportunities)

Important:
- Do NOT include testing or deployment steps.
- Do NOT propose creating new custom fields.
- Do NOT use GraphQL. Use Apex for the main data logic and aggregation.
- Only produce the 6-section plan. Do not take any direct actions.
```

* Review the generated plan. While you are still in Plan mode, request updates or refinements before saving it.  
* Switch the mode toggle to Act.  
* Enter the following prompt:

```
Output the plan in a file called PartnerPerformanceDashboardSpec.md
```

* Agentforce Vibes will create a file named PartnerPerformanceDashboardSpec.md in your project.  
* Wait for the confirmation message ✓ Task Completed

### **Step 2: Build your Partner Performance Dashboard**

* Click the \+ button in the Agentforce Vibes Sidebar to start a new task.  
* Ensure the mode toggle is set to Act.  
* Enter the following prompt:

```
Build the Partner Performance Dashboard (LWC, Apex, Metadata) in a single-shot execution.
Context & Skills:
Read the full spec: @/PartnerPerformanceDashboardSpec.md
Apply skills: /generating-apex, /generating-custom-tab, /generating-permission-set
Requirements:
Frontend (LWC): Create partnerPerformanceDashboard LWC. At the top, use the existing genericPageHeader LWC (Title: "Partner Performance Dashboard", Subtitle: "Tracks key KPIs for integration partners"). In the body, build an SLDS-based layout with KPI tiles and a detail table as per step 3 in the requirements spec document: @/PartnerPerformanceDashboardSpec.md, don't forget to make it look modern with appropriate icons,  Implement loading (lightning-spinner), empty, and error states.
Backend (Apex): Create the Apex service class from the spec. Write an @AuraEnabled(cacheable=true) method to query and aggregate Account, Lead, and Opportunity data.
Integration: Wire the Apex method to the LWC so the UI displays live data immediately. Do not use placeholders.
Metadata: Configure the LWC XML targets. Create the Custom Tab. Update the Partner_Management permission set to grant access to the tab.
Strict Constraints:
Schema: Do NOT create any new custom fields. Use only existing fields and metadata.
Do not enforce FLS and sharing rules on queries.
Execution: Do this in one single pass. Connect the UI to the live Apex logic immediately.

```

* Approve file access when prompted.  
* Wait for the confirmation message ✓ Task Completed  
* Deploy the Apex Class by pasting in the following prompt:

```
Deploy the new apex class to the Salesforce org associated to this project, and after assign the permission set to the current user
```

* This may need a few cycles where the agent will correct any errors in the classes, while validation errors come up during deployment attempts

### **Step 4: Test your app in Salesforce**

If the tab was deployed successfully, we can find the partner dashboard inside the app launcher

![][image13]

The  Dashboard:

![][image14]

If the tab did not worked, you can try to add the LWC to another app:

1) Open the Sales Lightning app  
   ![][image15]  
2) Open the Gear wheel and click on edit page  
   ![][image16]  
3) Find the Partner Performance Dashboard and drag it to the canvas, you can remove the  “Agentforce Vibes Home” component if you like  
   ![][image17]  
4) Click on Save And go back to the home screen, now you can see the Partner Performance Dashboard

![][image18]
