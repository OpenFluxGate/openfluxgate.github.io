// English counterpart of content.mjs. Release status and verification limits are preserved.
import {apiDemo, boot4Gradle, boot4Maven, cloneCore, composeSetup, coreDocs, coreRaw, coreRelease, coreSource,
  coreTree, coreVersion, mavenFiles, mcpCompose, mcpConnect, studioDemo, studioFiles, studioRelease, studioSource,
  testkitMaven} from './release.mjs';

export const pages = [
{slug:'quickstart',label:'Prompt quick guide',eyebrow:'ASSISTED SETUP',title:'Prepare your integration with a prompt',intro:'Ask a coding assistant to inspect your project’s actual versions and configuration, then request minimal changes and validation. This is not a natural-language configuration feature built into FluxGate.',sections:[
{title:'Before you begin',list:['Open the target application repository in your coding assistant. Specify the runtime module and target environment.','The prompt below requests review, local changes and tests. It does not guarantee automatic installation or a completed deployment.','For a new integration, use the starter and samples from the 0.7.0 release. Before upgrading from 0.5.x, go through the checks in the release notes. Before upgrading from 0.3.x, plan the cutover for shared Redis counters and MongoDB writers.']},
{title:'A prompt you can copy',code:`Please integrate or update FluxGate safely in this project.

1. Before making changes, read the repository’s README/AGENTS.md and actual build configuration.
   Report the current JDK, Spring Boot, FluxGate and Redis client versions and runtime module.
   Identify whether this is a new integration or an upgrade from 0.5.x or 0.3.x to 0.7.0.
2. Check the release and coordinates at https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.7.0
   and the upgrade steps at https://github.com/OpenFluxGate/fluxgate/blob/v0.7.0/docs/release-0.7.0.md .
   Select one starter for the application’s Boot version (4.0 to 4.2, 3.5 or 2.7) and align every FluxGate module it uses at 0.7.0.
   When upgrading from 0.5.x, go through the checks of the upgrade steps in this project’s configuration and code.
   When upgrading from 0.3.x, check for a Redis 0.3.8 override. Plan how to stop old writers,
   test restores, transition counters and ACLs, and roll back before proposing dependency changes.
3. For a new integration, verify configuration keys, beans and APIs in the official samples
   and source for the selected published version before proposing minimal changes.
   Do not invent configuration. Do not force Spring 6 into Boot 2; identify residual security risks.
   The Boot 2 starter is removed in 0.8.0, so also report a plan for moving to Boot 4.
4. Use the existing environment-variable/secret-management system for Redis addresses and credentials.
   Do not put tokens, passwords or real member information in code, logs or prompts.
   Use only synthetic data and an isolated test Redis instance.
5. Inspect per-service key namespaces and TTLs, and check whether the built-in provider needs SCAN permission.
   Do not add a KEYS fallback, delete the entire shared Redis dataset, change production ACLs,
   or migrate data automatically.
6. Based on the actual configuration and code, test allowed requests, limit exhaustion,
   recovery after refill, explicit reset and the fail-open/fail-closed policy on Redis errors.
   If the application uses HTTP integration, verify the expected 429 and actual response.
7. Report the diff, executed commands, passed/failed/unrun checks, remaining risks and rollback procedure.
   Do not hide dependency-check failures or lower security gates.
   Do not push commits, merge, deploy or change production data without separate approval.

If information needed for a decision is not available in the code, ask exactly which values are needed.`},
{title:'How to review the result',list:['Check that the selected starter and every FluxGate module resolve to 0.7.0. Look for remaining 0.3.7 or 0.5.x pins or a Redis 0.3.8 override.','Request source-file evidence that the configuration keys, classes and bean names exist in the selected version.','Distinguish the commands and environments of passing tests from checks that could not be run.','Review functional compatibility tests separately from security results, and use an approved deployment path.']},
{title:'Related documentation',links:[['Maven / Gradle instructions','/docs/start/'],['Spring Boot support and security boundaries','/docs/core/'],['Operations checklist','/docs/operations/'],['Core v0.7.0 release',coreRelease]]}
]},
{slug:'start',label:'Getting started',eyebrow:'GET STARTED',title:'Start with your first policy.',intro:'Choose the version and integration path before running installation commands. Local experimentation and production rollout are separate stages.',
agent:{
  title:'Quick start prompt for AI agents',
  text:'It adds FluxGate to your Spring Boot 4, 3.5 or 2.7 MVC app, rate-limits one GET endpoint without Redis or MongoDB and tests it as shown below. Paste it into an agent like Claude\u00a0Code, Codex, Cursor or Gemini\u00a0CLI.',
  results:[['Requests 1 to 5','200'],['Request 6','429'],['2 seconds later','200']],
  skip:'Install it yourself',
  hint:'Read it before you paste it.',
  copy:'Copy prompt',
  copied:'Copied. Paste it into your agent.',
  failed:'Could not copy automatically. The prompt is selected, so press Ctrl+C (⌘C on Mac) or touch and hold it to copy.',
  label:'Prompt',
  prompt:`Add FluxGate ${coreVersion} to this Spring Boot app and confirm the first 429 with a test.

1. Find the build tool and the Java and Spring Boot versions in the build files.
2. Read the full text of these pages, not a summary. Take property names, class names and commands from them, not from memory.
   ${coreRaw}/README.md
   https://openfluxgate.org/en/docs/start/
3. Add the one starter that matches, from group io.github.openfluxgate at ${coreVersion}:
   Boot 4.0 to 4.2: fluxgate-spring-boot4-starter
   Boot 3.5: fluxgate-spring-boot3-starter
   Boot 2.7 on Java 11 or later: fluxgate-spring-boot2-starter (deprecated)
4. Follow the in-memory Path A in the README Quick Start, but put the filter and the rules in a new @Configuration class. If there is a production profile, keep this class and the fluxgate settings inactive in it.
5. Limit only one existing GET endpoint, HEAD included. The limit is 5 requests per 10 seconds for each IP, not the README's 5 per minute. If there is no GET endpoint, add the README's /api/hello.
6. Add an automated test and run the whole test suite. Requests 1 to 5 must return 200, request 6 must return 429, and after the Retry-After delay the next request must return 200 again. Other endpoints must stay unlimited.

Rules
- Change nothing, stop and tell me if no starter above fits, the app runs on WebFlux, FluxGate is already there or a page cannot be opened.
- Add the Redis or MongoDB module only when FluxGate uses that store, at the same version. This task needs neither.
- Do not change production settings, a shared Redis or MongoDB, existing tests or security settings. Do not run the app or a test with the production profile.
- Do not write secrets to files or print them. Do not commit or push.
- At the end, tell me the endpoint you limited, the files you changed, the test command and its result, and what you could not verify.
- Also tell me whether this limit applies in production, and what to decide before production: the real limit, the client IP behind a proxy and more than one instance.`,
  more:['When it finishes, review the changes and commit them yourself. If you already use FluxGate, see the','prompt quick guide','.']
},
sections:[
{title:'01. Check the version',text:'FluxGate Core v0.7.0 is available on GitHub and Maven Central under group io.github.openfluxgate. From 0.5.x, go through a few checks and then restart your instances one after another. If you use 0.3.x, plan the writer and Redis counter cutover before upgrading.',links:[['Core v0.7.0 release',coreRelease],['0.7.0 downloads','/docs/releases/'],['Upgrading from an earlier version','/docs/upgrade/']]},
{title:'02. Choose an integration path',text:'For a Spring application, select one starter matching your Boot version. To limit requests at the proxy, use the Envoy external authorization service. To manage policies, use the Studio UI and Admin API.',links:[['Core / Spring','/docs/core/'],['Envoy','/docs/envoy/'],['Studio installation and demos','/docs/studio/']]},
{
  title:'Install a Spring Boot starter with Maven',
  text:'For Boot 4 and Java 17 or later, add the code below to the dependencies section of your pom.xml. For Boot 3.5, change the artifactId to fluxgate-spring-boot3-starter. For Boot 2.7 and Java 11 or later, change it to fluxgate-spring-boot2-starter. Keep the version at 0.7.0. The Boot 2 starter is deprecated and will be removed in 0.8.0.',
  list:['If your application uses Redis counters or MongoDB rule storage, declare fluxgate-redis-ratelimiter or fluxgate-mongo-adapter at 0.7.0 as well. The starter does not bring them.', 'On Boot 2.7, fluxgate-mongo-adapter also needs MongoDB driver 5.2.1 or later, or the application does not start.'],
  code:boot4Maven,
  links:[['MongoDB driver on Boot 2.7',coreSource+'/fluxgate-spring-boot2-starter/README.md#mongodb-driver']]
},
{
  title:'Install a Spring Boot starter with Gradle',
  text:'Add this line inside the dependencies block of your Groovy build script. For Boot 3.5 and 2.7, change the name of the starter as with Maven. If your application uses Redis counters or MongoDB rule storage, declare fluxgate-redis-ratelimiter or fluxgate-mongo-adapter at 0.7.0 as well. On Boot 2.7, fluxgate-mongo-adapter also needs MongoDB driver 5.2.1 or later.',
  code:boot4Gradle
},
{title:'Check resolved dependencies',text:'Run the command for your build tool in the application’s runtime module. Verify that the selected starter and every FluxGate module you use resolve to 0.7.0. Check dependency locks and declarations that pin 0.5.x or Redis 0.3.8. A mix of 0.5.x and 0.7.0 modules can stop the application or its limits.',code:"# Maven\nmvn dependency:tree '-Dincludes=io.github.openfluxgate:*'\n\n# Gradle\n./gradlew dependencyInsight --dependency fluxgate-core --configuration runtimeClasspath"},
{title:'Applications on an earlier version',text:'From 0.5.x, go through the checks and raise all FluxGate modules to 0.7.0 in one step. From 0.3.x, stop the old writers for a shared quota and verify the restore and cutover procedures before upgrading. v0.3.8 is an earlier release that updated only the Redis module of 0.3.7. Security fixes now go to 0.7.x only.',links:[['Upgrade to 0.7.0','/docs/upgrade/'],['Redis-only v0.3.8 patch','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'03. Inspect the released source and samples',text:'Check out the tag so that sample code and configuration match the installed version.',code:cloneCore,links:[['v0.7.0 release guide',coreDocs+'/release-0.7.0.md']]},
{title:'04. Validate your first 429',text:'Use isolated local Redis and synthetic policies to verify allowed requests, limit exhaustion and recovery after refill. Use the same scope/key on each request to exercise the same counter. Specify the limit, time window and test request count; do not count a 5xx response instead of a 429 as success. The quick start in the v0.7.0 README has examples that reach a 429 in memory and with Redis.',links:[['Quick start in the v0.7.0 README',coreSource+'/README.md#quick-start'],['Failure behavior and checklist','/docs/operations/']]},
{
  title:'Test your application with fluxgate-testkit',
  text:'You can use fluxgate-testkit from 0.7.0 on. It provides an in-memory handler, rule builders, a JUnit 5 extension, assertions for HTTP headers and a handler that fails on purpose. It works without Redis, MongoDB or Spring. Your project declares JUnit and AssertJ itself. Maven Central also lists 0.1.0 and 0.1.1, but these are empty JARs. Do not use them.',
  code:testkitMaven,
  links:[['How to use the testkit',coreSource+'/fluxgate-testkit/README.md']]
}
]},
{slug:'core',label:'Core / Spring',eyebrow:'APPLICATION INTEGRATION',title:'Control requests close to your application.',intro:'Separating rules, keys and counters makes rate-limiting behavior easier to understand.',sections:[
{title:'Separate policy from state',text:'Core provides the basic model for evaluating requests and rules. Redis integration handles distributed counters; the MongoDB adapter stores dynamic rules. Account for the different responsibilities and failure effects of each store in your configuration.'},
{title:'Which requests share a bucket?',text:'Choose keys according to the scope: GLOBAL, PER_IP, PER_USER, PER_API_KEY or CUSTOM. Obtain user and tenant identifiers from trusted authentication results. Trusting arbitrary client-supplied X-User-Id or forwarded headers without validation can allow clients to bypass limits.'},
{
  title:'Spring Boot support status',
  text:'Version 0.7.0 ships a separate starter for each generation of Spring Boot. Add only the one that matches your application, and review the release’s Spring dependency notice against its runtime dependencies.',
  list:['Boot 4.0, 4.1 and 4.2: fluxgate-spring-boot4-starter. Java 17 or later, jakarta.servlet. First published in 0.7.0.', 'Boot 3.5: fluxgate-spring-boot3-starter. Java 17 or later, jakarta.servlet. Open-source support by Spring ended on June 30, 2026.', 'Boot 2.7: fluxgate-spring-boot2-starter. Java 11 or later, javax.servlet. Deprecated, and removed in 0.8.0.', 'Without Spring, Core, the Redis and MongoDB adapters and the testkit run on Java 11 or later. The Envoy external authorization service needs Java 17 or later. From 0.8.0 on, every module requires Java 17.'],
  links:[['Status by version','/docs/releases/'],['Support matrix of 0.7.0',coreSource+'/GOVERNANCE.md#supported-spring-boot-and-java-matrix'],['Spring dependency notice',coreDocs+'/release-0.5.0-readiness.md#spring-dependency-notice']]
},
{
  title:'Why we recommend Boot 4 for new integrations',
  text:'Boot 4 is the only generation that Spring still maintains as open source. Boot 2.7 and 3.5 receive no further public security fixes, and critical advisories without a public fix remain open for them. Support for Boot 4.0 ends at the end of 2026 too, so start a new application on 4.1 or 4.2. Using Boot 4 does not mean that an application is free of vulnerabilities. Check the maintenance status and full dependency graph of the exact version you select.',
  links:[['Boot 4 starter guide',coreSource+'/fluxgate-spring-boot4-starter/README.md'],['Spring: Boot support timeline','https://spring.io/projects/spring-boot#support'],['Spring advisories without a public fix',coreSource+'/SECURITY.md#supported-versions']]
},
{
  title:'What to know when you stay on Boot 2.7',
  text:'You can still use the Boot 2 starter in 0.7.0, but it is deprecated and will be removed in 0.8.0. Fixes for FluxGate’s own code continue on 0.7.x for at least 90 days after the 0.7.0 release. Compatibility support is not an extension of upstream security support or a CVE fix. Spring Web CVE-2016-1000027 / GHSA-4wrc-f8pq-fpqp concerns deserialization of untrusted Java objects through HTTP Invoker. Broadcom explains that findings may be false positives for applications that do not use it, but explicitly states that there is no backported code fix for this issue in Spring 5.3.x. Do not declare applications universally safe or disregard scanner findings without assessing actual exposure in the consuming application.',
  links:[['Boot 2 starter: timeline and migration',coreSource+'/fluxgate-spring-boot2-starter/README.md#deprecated-in-070'],['Spring: end of Boot 2 OSS support','https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now/'],['Official explanation and exposure assessment guidance','https://knowledge.broadcom.com/external/article/457652/clarification-cve20161000027-as-a-false.html']]
},
{title:'How have other products responded?',list:['Atlassian Bitbucket: confirmed that the affected classes were unused and removed the remoting package from its Spring fork. Plugins using that package require changes.','WSO2: included modified forks of Spring 5.3.31–5.3.39 with the vulnerable classes removed in the products listed in its advisory. This does not mean the original Spring 5.3.39 is harmless.','IBM OpenPages: bundled a separate spring-web JAR with unused problematic code removed and recommended a product update. This was not a fix achieved by merely renaming the original JAR’s version.'],links:[['Atlassian release notes','https://confluence.atlassian.com/bitbucketserver/bitbucket-data-center-9-0-release-notes-1369277827.html'],['WSO2 CVE explanation','https://security.docs.wso2.com/en/latest/security-announcements/cve-justifications/2025/CVE-2016-1000027/'],['IBM security bulletin','https://www.ibm.com/support/pages/security-bulletin-ibm-openpages-ibm-cloud-pak-data-vulnerable-spring-web-unsafe-deserialization-cve-2016-1000027-0']]},
{title:'Why FluxGate does not automatically substitute a vendor fork',text:'Unlike a complete-product vendor, FluxGate does not control the consuming application’s entire Spring dependency graph or feature usage. Replacing Spring or removing classes unilaterally can affect other functionality, module consistency and support contracts. HeroDevs NES offers a no-remoting classifier that excludes HTTP Invoker, but its default JAR retains the functionality for compatibility. This is a separate option requiring review of contracts, costs, licensing/redistribution rights, dependency consistency and whole-application functionality. It has not been applied to or fully validated with FluxGate. We also do not recommend forcibly substituting Spring 6 alone into Boot 2.',links:[['HeroDevs: the no-remoting option','https://docs.herodevs.com/spring/additional-info/cve-2016-1000027'],['Support scope of FluxGate 0.7.x',coreSource+'/SECURITY.md#support-scope-of-07x']]},
{title:'Consumer security review checklist',list:['Record the running application’s Boot/Spring versions, complete transitive dependencies and active profiles.','Check whether HttpInvokerServiceExporter variants or custom Java deserialization code are actually registered and exposed. Include Java/XML configuration, servlets, parent/child contexts and dynamic registration.','Remove unused HTTP Invoker endpoints and prevent untrusted input from reaching deserialization paths. Authentication or an internal network alone does not establish safety.','Rerun functional, startup and security checks after dependency or configuration changes. Assessing exposure to one CVE does not resolve other vulnerabilities.','Record the review owner, evidence, residual risks and review date. Documentation or passing limited tests is not a security-gate pass or deployment approval.']},
{title:'Counter behavior on policy changes',text:'Version 0.7.0 defaults to LEGACY_RESET. When you configure PUBLISHED_EPOCH, an ordinary policy publish preserves consumed quota and an explicit reset starts a new epoch.',links:[['Configuration and prerequisites','/docs/operations/']]},
{
  title: 'Choose and activate a 0.7.0 servlet starter',
  text: 'The starters are built with Boot 4.0.10, Java 17 and jakarta.servlet (fluxgate-spring-boot4-starter), Boot 3.5.16, Java 17 and jakarta.servlet (fluxgate-spring-boot3-starter), and Boot 2.7.18, Java 11 and javax.servlet (fluxgate-spring-boot2-starter). The Boot 4 starter is also tested with 4.1.3 and 4.2.0. Choose one starter and align every FluxGate module you use at 0.7.0.',
  list: ['Provide the rules in one of three ways: fluxgate.ratelimit.rule-sets in YAML, MongoDB, or a RateLimitRuleSetProvider bean. The starter connects its default handler. Add @EnableFluxgateFilter to a configuration class and set fluxgate.ratelimit.default-rule-set-id to the ID of a rule set, such as api-limits. The filter then registers in a servlet application.', 'Start the app under the intended profile. Check the fluxgateRateLimitFilter registration. To observe HTTP 429, use a matching rule configured with REJECT_REQUEST and the default response writer. Send requests with the same test identity until its quota is exhausted and record the allowed and rejected responses. WAIT_FOR_REFILL can allow a request after it waits. In a separate run with fluxgate.ratelimit.enabled=false, verify the registration is absent.'],
  links: [['v0.7.0 servlet filter sample', coreTree+'/fluxgate-samples/fluxgate-sample-filter']]
}
]},
{slug:'envoy',label:'Envoy',eyebrow:'AT THE EDGE',title:'The same questions at the proxy boundary.',intro:'First decide which requests to limit and what should happen if the decision service fails.',sections:[
{title:'Envoy external authorization service',text:'Envoy Gateway asks the /authz endpoint of fluxgate-envoy-extauth whether to allow a request. The authorization service reads published policies from MongoDB and shared counters from Redis. Backends can use this path without adding a Java starter.',links:[['v0.7.0 Envoy setup and local tests',coreDocs+'/en/guides/envoy-local-testing.md'],['Maven Central JARs','/docs/releases/']]},
{title:'Avoid unintended double limiting',text:'Check that the proxy and application do not consume tokens twice for the same request. If limits at both layers are intentional, distinguish their keys and policy ownership, and make rejection reasons observable at each layer.'},
{title:'Validate before deployment',text:'Test allowed requests, excessive requests, decision-server timeouts, Redis disconnection and missing identity separately. Inspect the actual integration scope and release notes of the 0.7.0 source, then validate against a pinned version.',links:[['Inspect the v0.7.0 implementation',coreTree+'/fluxgate-envoy-extauth'],['Operations checklist','/docs/operations/']]}
]},
{slug:'studio',label:'Studio',eyebrow:'CONTROL PLANE',title:'See policies and understand changes.',intro:'Studio provides a UI/API for rule management and observation. Success in the management interface and success in the data path must be checked separately.',sections:[
{
  title:'Studio 0.7.1 installation files',
  text:'To self-host Studio, install the Admin API and web UI from the same release as a pair. They run on Java 21 and Node.js 22. Set ADMIN_API_URL for the UI service to the address of the Admin API. The release page shows the commands that unpack and stage the prebuilt pair. Its text is in Korean. Download both ZIP files, the source archive and SHA256SUMS into the same directory, then verify the three archives with this command.',
  code:'shasum -a 256 -c SHA256SUMS',
  links:[['Admin API (ZIP)',studioFiles.api],['Web UI (ZIP)',studioFiles.ui],['Installation source (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio v0.7.1 release and installation steps (Korean)',studioRelease],['Staging and recovering the pair',studioSource+'/deploy/candidate/README.en.md']]
},
{
  title:'What an installation from the ZIP files needs',
  list:['You provide MongoDB 6.0 or newer, Redis and Keycloak.', 'Set STUDIO_LIVE_FINGERPRINT_SECRET (32 characters or more) and FLUXGATE_CONTROL_SECRET for the Admin API. It does not start when one of them is missing. FLUXGATE_CONTROL_SECRET is the same value as fluxgate.reload.pubsub.secret in your services.', 'Give the Keycloak client of the UI a mapper that adds fluxgate-studio-admin-api as an audience. Without it every request is refused with 401.'],
  links:[['Production checklist',studioSource+'/README.md#production-checklist']]
},
{
  title:'If you run a UI ZIP of 0.6.1 or earlier',
  text:'The UI ZIP files of 0.5.0 to 0.6.1 contain the address of an outside Admin API that was set when they were built. When you run such a UI without ADMIN_API_URL, it sends every request there over unencrypted HTTP, together with the access token of the person who is signed in. Upgrade to 0.7.1, or set ADMIN_API_URL for the UI service. A UI that you built from source or started with Compose is not affected.',
  links:[['Studio changelog',studioSource+'/CHANGELOG.md#070'],['Upgrade Studio','/docs/upgrade/']]
},
{
  title:'Start locally with Docker Compose',
  text:'Use Docker with BuildKit and Docker Compose 2.17 or later. Add 127.0.0.1 keycloak to the host’s hosts file so the browser and containers use the same login issuer. Run these commands in the source archive’s download directory, then open http://localhost:3000. Other computers in your network can reach the ports of this stack, and its logins are published examples. Run it only in a network that you trust. For external access, configure dedicated credentials, HTTPS and production authentication.',
  code:composeSetup,
  links:[['0.7.1 installation guide in English',studioSource+'/README.md#quick-start']]
},
{
  title:'Public demos',
  text:'The public Studio demo is a separate service that shows masked data. It is run independently of the releases, so its pages and features can differ from Studio 0.7.1. Use the release downloads above to install Studio 0.7.1. The rate-limiting API demo serves Swagger UI.',
  links:[['Studio demo with masked data (HTTPS)',studioDemo],['Rate-limiting API · Swagger UI (HTTPS)',apiDemo]]
},
{title:'Audit TTL is a retention policy',text:'Automatic creation of audit indexes is opt-in. STUDIO_AUDIT_CREATE_INDEXES=false does not remove an existing TTL index or stop expiration-based deletion. Check the existing expireAfterSeconds value and obtain data-retention approval first.'},
{title:'Checks when editing policies',text:'Compare data before and after saving, including empty attributes edits, an empty tags array, ACL fields and ruleSetId/id combinations. New fields may disappear when old writers share the database. A UI success notification alone does not establish compatibility.',links:[['Upgrade risks','/docs/upgrade/']]},
{title:'Protect the management interface',text:'Do not expose Studio directly to the internet without protection. Authentication, access control, TLS, secret management and audit-log access policies must be validated in the actual deployment environment. This documentation does not provide security certification.'},
{title:'Connect AI apps (MCP)',text:'Run the MCP server from the source archive next to Studio, and AI apps such as Claude Code and Codex can read rules and traffic. From 0.7.1 on, an app can also prepare a change of a rule. An administrator checks it in the console and saves it there.',links:[['MCP server guide','/docs/mcp/']]}
]},
{
  slug:'mcp', label:'Connect AI apps (MCP)', eyebrow:'STUDIO MCP SERVER', title:'Connect AI apps (MCP)',
  intro:'Run the MCP server next to Studio, and AI apps such as Claude Code and Codex can read rules, published policies and traffic counts. The tools for reading are available from Studio 0.7.0 on, the tools that prepare a change of a rule from 0.7.1 on. The MCP server saves nothing. An administrator checks a prepared change in the console and saves it there.',
  sections:[
    {title:'What you can ask an AI app',text:'Ask a question such as “Which rule sets rejected the most requests in the last hour?” and the app picks the right tool. A time range covers at most 24 hours.',list:['Rules: the list of stored rules, one rule in detail, and whether a burst of requests would pass a rule', 'Traffic: decisions per rule set, allowed and rejected decisions over time, and who was rejected most. These callers appear as fingerprints instead of identifiers.', 'Published policies: the newest published policy and the history of publications'],links:[['All tools and how to read them',studioSource+'/fluxgate-studio-mcp/README.md#what-you-can-ask']]},
    {title:'An administrator saves every change',text:'When STUDIO_CONSOLE_URL is set, you can ask the app to change a limit or to add a rule. The app cannot save it. It answers with an address of the console that holds the change. An administrator opens this address, compares the stored values with the new ones and saves them. The activity log marks a change that was saved this way. An app cannot delete a rule or publish a policy.',list:['Sign in to Studio first, then open the address. If it does not begin like the address of your console, close the page and do not sign in there.', 'Anybody can write such an address. Read all the new values before you save.', 'Do not give an AI app the token of an administrator. With it the app can save rules in the Admin API without asking anybody.'],links:[['Change a rule',studioSource+'/fluxgate-studio-mcp/README.md#change-a-rule']]},
    {title:'Access and data',list:['People sign in with their own Studio account. An administrator, too, reads through this server with the rights of a viewer.', 'The server never returns names, user IDs, keys or IP addresses of the people who call your services, or allow and deny lists.', 'The rules and traffic counts it does return go to the AI app, and most apps send them on to the company that runs their AI model. Make sure that this is allowed first.', 'The names of rules and limits and the tags come back as they were written, and so do the attributes of a rule when the app asks for them. Do not put contact data or secrets there.'],links:[['How access is limited',studioSource+'/fluxgate-studio-mcp/README.md#how-access-is-limited']]},
    {title:'Try it on your computer',text:'In the directory of the installation source, name both Compose files. Write 127.0.0.1 keycloak keycloak.localhost studio.localhost into your hosts file and keep port 8091 free. Studio opens at http://studio.localhost:3000. Name both files again when you stop the stack. Other computers in your network can reach its ports, except for the one of the MCP server, and its logins are published examples. Run it only in a network that you trust.',code:mcpCompose,links:[['Studio installation files','/docs/studio/'],['From the first start to the first question',studioSource+'/fluxgate-studio-mcp/README.md#try-it-on-your-computer']]},
    {title:'Connect Claude Code and Codex',text:'These commands connect to the server on your computer. For a server that you installed yourself, use the value of its STUDIO_MCP_PUBLIC_URL as the address. Sign in with your Studio account when the browser opens. claude mcp login needs Claude Code 2.1.186 or newer.',code:mcpConnect,links:[['Connect other apps, or disconnect',studioSource+'/fluxgate-studio-mcp/README.md#connect-an-ai-app']]},
    {title:'Add it to an existing installation',text:'You need Keycloak 26.2 or newer and a reverse proxy that provides HTTPS. Build the image of the MCP server from the fluxgate-studio-mcp folder of the source archive. To allow changes of rules as well, update the Admin API, the UI and the MCP server to 0.7.1 or newer in this order, then set STUDIO_CONSOLE_URL for the UI first and the MCP server second. Without it the server only reads.',links:[['Steps for an existing installation',studioSource+'/fluxgate-studio-mcp/README.md#add-it-to-an-existing-installation'],['Operate the MCP server',studioSource+'/docs/operations/studio-mcp.md']]}
  ]
},
{slug:'operations',label:'Operations',eyebrow:'OPERATE DELIBERATELY',title:'Design for failure as well as success.',intro:'Failure paths and recovery procedures matter more to operational quality than a successful response alone.',sections:[
{title:'Specify failure behavior',text:'Test Redis latency and connection failures, MongoDB lookup failures, missing policies and management API failures separately. With fail-open, requests pass without a limit while the limiter fails. With fail-closed, the default, they are refused with 503. Neither is the right choice for every service.'},
{title:'Shared Redis and the cost of SCAN',text:'Dedicated Redis is not mandatory. With shared Redis, separate key namespaces, ACLs, TTLs and memory/connection budgets, and measure cross-service impact. SCAN in 0.3.8 reduces the prolonged blocking associated with KEYS; it does not eliminate the cost of iterating the entire keyspace. Multiple pods performing the same initialization multiply the work, and synchronous iteration in a Pub/Sub receive path can delay subsequent notifications. Validate load on a large keyspace even if rule changes are infrequent.'},
{title:'Policy refresh and counters',text:'LEGACY_RESET is the default. Once all writers are ready and the provider meets the published-policy contract, you can select PUBLISHED_EPOCH. In this mode, an ordinary policy publish preserves counters and an explicit reset starts a new epoch. Old keys expire according to their TTL. Measure latency and shared Redis load in your own environment.',links:[['Configuration and prerequisites',coreDocs+'/operations/shared-redis-published-epochs.md']]},
{title:'Pre-deployment checklist',list:['Record the running version and artifact checksum','Verify that backups can be restored, not merely created','Check current indexes, TTLs and all database writers','Validate health checks alongside real rate-limited requests','Keep the previous artifact and configuration and rehearse rollback','Verify SSH, ports, ExecStart and permissions on the actual target']},
{title:'Data retention',text:'Keeping a rollback binary does not restore data. Fields or indexes changed by a new version may be incompatible with an older one. Code rollback cannot recover TTL-deleted data or ACLs removed by an old writer.',links:[['Upgrade and rollback','/docs/upgrade/']]},
{title:'Observability',text:'Monitor allow/deny counts, decision latency, backend errors, policy versions and reset history together. Do not put raw API keys or unbounded user identifiers in metric labels. Benchmark figures without a stated environment, workload and version are not evidence of production capacity.'}
]},
{slug:'upgrade',label:'Upgrade / rollback',eyebrow:'DATA COMPATIBILITY',title:'Check your writers before upgrading.',intro:'From 0.5.x, go through a few checks and then restart your instances one after another. From 0.3.x, plan a maintenance window and check your writers first, because the Redis key format has changed.',sections:[
{
  title:'Upgrade from 0.5.x to 0.7.0',
  text:'Raise all FluxGate modules of the application to 0.7.0 in one step and restart the instances one after another. The public API, the configuration properties and the data in Redis and MongoDB are unchanged, so both versions can run side by side. Check these points first.',
  list:['A header that you named with fluxgate.ratelimit.identity.api-key-header is no longer in the request context. A rule whose matcher names this header no longer applies, and your own KeyResolver no longer finds it. Change both as the Security section of the changelog describes.', 'Patterns that end with /* or / now also apply to a path with a slash at the end. /files/* limits /files/ too, so check the limits behind such patterns.', 'The Envoy authorization service does not start when the host of a route names a port. An encoded exclude pattern such as /api/my%20file also needs the readable form /api/my file.', 'From 0.5.0, also go through the three checks at the top of the 0.5.1 section of the changelog. One of them: a Redis user with a list of single commands needs +del.'],
  links:[['Upgrading',coreDocs+'/release-0.7.0.md#upgrading'],['Changelog',coreSource+'/CHANGELOG.md']]
},
{
  title:'Security fixes that only 0.7.0 has',
  text:'0.7.0 has nine security fixes that 0.5.1 does not have, and the 0.5.x line receives no further fixes. One of them stops callers who passed a limit by writing the path of a request differently. Releases up to 0.3.7, and version 0.3.8 of the Redis module, log the whole Redis password at every start, unless the address names a user and Control Support is not in use. If you upgrade from one of them, delete the old log files and change the password.',
  links:[['List of security fixes',coreDocs+'/release-0.7.0.md#security-fixes']]
},
{
  title:'Upgrade from 0.3.x to 0.7.0',
  text:'Plan a maintenance window, because 0.5.0 changed the Redis key format. Follow the 0.5.0 release notes and the checklist of the migration guide, with 0.7.0 in place of 0.5.0. Also go through the points about writers, indexes and counters below.',
  list:['An application with rules in MongoDB does not start until the collection has a new unique index. It does not start with the old unique id_1 index either. See “Duplicate IDs and indexes” below.', 'The headers X-User-Id and X-API-Key no longer count as the identity by default. Limits per user or API key therefore become limits per IP address.', 'While Redis is down, limited requests are answered with 503 instead of passing.'],
  links:[['0.5.0 release notes: upgrading from 0.3.x',coreDocs+'/release-0.5.0.md#upgrading-from-03x'],['Migration checklist',coreDocs+'/en/operations/migration-0.4.md#upgrade-checklist']]
},
{
  title:'Move to Spring Boot 4',
  list:['Replace fluxgate-spring-boot3-starter with fluxgate-spring-boot4-starter. If you use @RateLimit, also replace spring-boot-starter-aop with spring-boot-starter-aspectj. Annotations, properties, the filter and metrics keep their names.', 'Declare the Redis and MongoDB adapters yourself, also at 0.7.0. The Redis module of 0.5.x does not work with the Redis client of Boot 4.1 and 4.2.', 'Remove mongodb-driver-sync if you declared it with a version of its own. A Boot 4 application does not start with an older driver.', 'From Boot 2.7, move to Java 17 and change your own javax.servlet imports to jakarta.servlet. Also remove the setting that raised the MongoDB driver. A Boot 4 build stops while the mongodb.version property is still there.'],
  links:[['Boot 4 starter guide',coreSource+'/fluxgate-spring-boot4-starter/README.md'],['Moving from the Boot 2 starter',coreSource+'/fluxgate-spring-boot2-starter/README.md#deprecated-in-070']]
},
{
  title:'Upgrade Studio to 0.7.1',
  text:'Replace the API and the UI together. With the MCP server, the order is Admin API, UI, MCP server. Stored data does not have to be moved. If the UI service had no ADMIN_API_URL so far, add it.',
  list:['From 0.5.x, set STUDIO_LIVE_FINGERPRINT_SECRET (32 characters or more) for the Admin API, which does not start without it. MongoDB has to be 6.0 or newer. If you grant MongoDB access per collection, also allow the Studio account to read, write and create indexes in studio_live_rollup and studio_minute_rollup. The Compose stack is not affected.', 'Studio refuses to save a token bucket that services with Redis cannot count. A token bucket can hold up to 104,249 requests a day or 3,474 in 30 days. When an enabled rule is already above this bound, the Rules page of the console says so.', 'If you grant MongoDB access per collection, allow the Studio account to find in rate_limit_rules_policies and rate_limit_rules_revisions.', 'Compose names data volumes after the folder, so a new folder starts with empty data. Move the .env file of the old folder and name the old project with docker compose -p. The project name is the old folder name without its dots. For the folder fluxgate-studio-0.7.0, run docker compose -p fluxgate-studio-070 up --build.', 'If the MCP server runs with Compose too, also pass -f docker-compose.yml -f docker-compose.mcp.yml before up.'],
  links:[['Studio changelog',studioSource+'/CHANGELOG.md#071'],['Studio v0.7.1 release (Korean)',studioRelease]]
},
{title:'ACL loss with a 0.3.7 writer',text:'In an isolated MongoDB 7.0.26 experiment using synthetic data, saving a new-format document through a 0.3.7 writer removed deniedIps, deniedKeys and aclUpdatedAt. Being able to read a document with an older service does not mean it can safely write it.'},
{title:'Duplicate IDs and indexes',text:'If the new structure permits the same id in documents with different ruleSetId values, old writes and deletes using id alone may become ambiguous. The application does not start while the collection still has a unique id_1 index, even when the new index exists. Verify a backup, stop all old writers and replace it as the migration guide describes. Do not automatically delete or change production indexes.',links:[['Migration guide for MongoDB rule identities',coreDocs+'/architecture/lts-mongo-identity-migration.md']]},
{title:'Redis counter migration and mixed versions',text:'Since 0.5.0 the Redis key format and token-bucket timestamp units differ from 0.3.x. If clients using different keys process requests concurrently, a single policy’s quota can be split and its intended limit exceeded. Renaming keys alone is not a safe migration. Do not assume zero-downtime compatibility or automatic migration before blocking old writers and validating counters, time units, TTLs and rollback together.',links:[['Redis cutover and rollback for 0.3.x',coreDocs+'/operations/shared-redis-legacy-migration.md']]},
{title:'A safe sequence / rollback',list:['Identify the exact version and target database of every writer','Validate backups, including a restore test','Validate indexes and policies in a synthetic or approved replica environment','Isolate old writers before performing an approved migration','Validate ACLs, composite identifiers, counters and TTLs after changes','Reassess data compatibility before returning to an older version']},
{title:'Validation boundaries',text:'The points above about ACL loss, duplicate IDs and Redis counters concern 0.3.7 and 0.5.0 development source with synthetic data. They do not claim complete validation of production data, equivalence to previous production artifacts, all mixed UI/API combinations or the full signed PubSub path. They are not an automatic migration tool or a backup guarantee.',links:[['Detailed validation guide at a pinned commit','https://github.com/OpenFluxGate/fluxgate-studio/blob/1419b4cc43035ebdfbbdc1118c7a1193ac33aa7b/deploy/UPGRADE-ROLLBACK.md']]}
]},
{slug:'reference',label:'Concepts / reference',eyebrow:'MENTAL MODEL',title:'Understand rate limiting through its core concepts.',intro:'Consistent terminology makes configuration and failure analysis easier.',sections:[
{title:'ruleSetId / id',text:'ruleSetId identifies a rule set; id identifies a rule within it. Do not confuse the new composite identifier with older access patterns using id alone.'},
{title:'Token bucket / band / refill / rate limit',text:'A bucket holds tokens consumed by requests. A band describes constraints such as capacity and time window. When combining bands, validate short-burst limits and longer-term quotas separately. Refill and explicit reset are different operations.'},
{title:'Scope / key',text:'Scope defines which requests belong together, while a key identifies the actual bucket. Choosing IP, user, API key or composite keys affects fairness, security and cardinality.'},
{title:'Configuration reference',text:'Check property defaults and API signatures against the source of the selected release. The development track may differ from published versions, so this portal does not reproduce an unverified complete configuration table.',links:[['Core v0.7.0 configuration reference',coreSource+'/README.md#configuration-reference'],['Official Core source','https://github.com/OpenFluxGate/fluxgate'],['Official Studio source','https://github.com/OpenFluxGate/fluxgate-studio']]}
]},
{slug:'releases',label:'Release status',eyebrow:'RELEASE STATUS',title:'FluxGate releases and downloads',intro:'The latest versions are Core 0.7.0 and Studio 0.7.1. Choose the files and instructions for the component you are installing.',sections:[
{title:'Core v0.7.0 · 2026-12-28',text:'Version 0.7.0 is available on GitHub and Maven Central. For Maven or Gradle, use group io.github.openfluxgate and version 0.7.0. It is the first release of the Spring Boot 4 starter (fluxgate-spring-boot4-starter) and the first version of fluxgate-testkit that you can use to test an application. The Boot 2 starter is deprecated and will be removed in 0.8.0.',links:[['GitHub release',coreRelease],['English release guide',coreDocs+'/release-0.7.0.md'],['Changelog',coreSource+'/CHANGELOG.md'],['Maven / Gradle setup','/docs/start/']]},
{title:'Download from Maven Central',text:'Choose the parent POM or a module JAR. Spring applications use one starter matching their Boot version. Declare fluxgate-testkit with test scope. The Envoy external authorization service is distributed as a separate JAR.',links:mavenFiles},
{
  title:'Studio v0.7.1 · 2026-12-31',
  text:'Download the Admin API and web UI from the same release for self-hosting. They are built with Core 0.7.0. The source archive includes Docker Compose, the MCP server and the installation guides in English and Korean.',
  links:[['Studio GitHub release (Korean)',studioRelease],['Admin API (ZIP)',studioFiles.api],['Web UI (ZIP)',studioFiles.ui],['Installation source (tar.gz)',studioFiles.source],['SHA256SUMS',studioFiles.checksums],['Studio installation and public demos','/docs/studio/'],['Connect AI apps (MCP)','/docs/mcp/']]
},
{
  title:'Matching Core and Studio versions',
  text:'From 0.7.0 on, Core and Studio share the first two numbers. Use Studio 0.7.x with Core 0.7.x. The last number can differ. Services on Core 0.5.x also work with Studio 0.7.x. There is no Core 0.6.0, because Studio had already used 0.6.0 and 0.6.1.',
  links:[['Spring Boot and Java support','/docs/core/'],['Upgrading from an earlier version','/docs/upgrade/']]
},
{
  title:'Earlier versions',
  text:'Core 0.5.1, released on 2026-12-27, is the last version of 0.5.x. Version 0.5.0 came out on 2026-11-20. Security fixes go to 0.7.x only. The files and descriptions of earlier versions remain in their releases.',
  links:[['Core v0.5.1','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.5.1'],['Core v0.5.0','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.5.0'],['All Studio releases (mostly Korean)','https://github.com/OpenFluxGate/fluxgate-studio/releases']]
},
{title:'0.3.8 · Redis module published',text:'fluxgate-redis-ratelimiter 0.3.8 was published on 2026-11-17. This maintenance release replaces KEYS with SCAN in the built-in standalone/cluster providers. At the time, Core, the parent POM and Spring Boot starters stayed at 0.3.7. Only the Redis module was updated in that release.',links:[['Official 0.3.8 release and upgrade instructions','https://github.com/OpenFluxGate/fluxgate/releases/tag/v0.3.8']]},
{title:'Important notes for 0.3.8',text:'Version 0.3.8 can also write the whole Redis password to the log at every start, and it gets no more fixes. Upgrade to 0.7.0, then delete the old log files and change the password. The built-in provider requires SCAN permission in Redis ACLs and has no KEYS fallback. This does not mean KEYS has been removed from custom providers or application code. SCAN is not an atomic snapshot, and list-returning APIs still consume memory. Rolling back to 0.3.7 also restores the previous blocking KEYS risk. This patch is not a comprehensive security update; existing dependencies require a separate security assessment.',links:[['Upgrading from an earlier version','/docs/upgrade/']]},
{title:'0.3.x · Existing installations',text:'Check the exact patch version and published artifacts used by your application. Do not generalize the 0.3.7 compatibility experiments to every 0.3.x version. Versions older than 0.7.0 are no longer supported, so upgrade to 0.7.0.',links:[['Upgrading from an earlier version','/docs/upgrade/']]},
{title:'Verify the evidence',text:'Verify the Git tag, Maven artifact, CI commit and production executable separately. Do not infer them all from a README version string or a single successful CI run.',links:[['Core releases','https://github.com/OpenFluxGate/fluxgate/releases'],['Core CI','https://github.com/OpenFluxGate/fluxgate/actions'],['Studio releases (mostly Korean)','https://github.com/OpenFluxGate/fluxgate-studio/releases']]}
]}
];
