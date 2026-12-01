export type ResearchPaper = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  publishedOn: string;
  paperDate: string;
  authors: string;
  source: string;
  readMinutes: number;
  level: 'Foundations' | 'Intermediate' | 'Advanced';
  accent: 'lilac' | 'blue' | 'mint' | 'peach';
  question: string;
  intuition: string;
  mechanism: string;
  reportedResults: string[];
  evidence: string;
  limitations: string;
  connections: string[];
  verdict: string;
};
export const papers: ResearchPaper[] = [
  {
    slug: 'model-versus-scaffold-ability-variance',
    title: 'Most of what separates two coding-agent runs belongs to the model, not the scaffold.',
    subtitle: 'A cross-classified item-response model fitted to public leaderboard results splits each run\'s ability into a model part, a scaffold part and a pair part, and shows the split is trustworthy only where models and scaffolds actually cross.',
    category: 'Evaluation',
    tags: ['Agent evaluation', 'Harnesses', 'Benchmarks', 'Coding agents', 'Item response theory'],
    publishedOn: '2026-12-01', paperDate: '2026-11-30',
    authors: 'Okan Bulut',
    source: 'https://arxiv.org/html/2611.41619v1',
    readMinutes: 10, level: 'Advanced', accent: 'mint',
    question: 'When a leaderboard prints one resolve rate per coding-agent run, how much of that run\'s ability belongs to the language model, how much to its scaffold, and how much to the particular model–scaffold pair?',
    intuition: 'A leaderboard ranks runs, not components: each entry is a language model inside a scaffold that decides what the model sees, which tools it may call, how often it may retry and how the patch is chosen. Two submissions that differ in only one of the two cannot be told apart from a single score, and most submissions combine one model with one scaffold, so model and scaffold are tangled with each other by the way the table was filled. The paper treats the leaderboard as a response matrix, runs against tasks, and applies a measurement model from educational testing: model, scaffold and pair enter as crossed random effects on ability, tasks are items whose difficulty can be explained by a feature such as repository, and additivity becomes a restriction that can be tested rather than assumed.',
    mechanism: 'Each run is a test taker and each task an item. A cross-classified explanatory item-response model sets the logit of the probability that run a resolves task j to the run\'s ability minus the task\'s difficulty, where ability is the sum of a model effect shared by every run of that model, a scaffold effect shared by every run of that scaffold family, and a pair effect specific to the run, and difficulty is a repository feature plus a residual. Because the pair term is the model-by-scaffold interaction, setting its variance to zero reproduces the purely additive decomposition earlier work assumed, so the paper tests additivity with a likelihood ratio instead of imposing it; the test is conservative because the null sits on the boundary of the parameter space. The fit is Laplace-approximated maximum likelihood in lme4 called through the eirm package in R, binomial where a run makes several attempts per task, and every effect, run ability and unseen-pair prediction carries a standard error. Identification is handled by repeatedly deleting runs whose model appears in only one scaffold or whose scaffold appears with only one model until nothing changes, which leaves a connected core where the two genuinely cross; the partition is refitted on that core and compared with the partition over all runs. Study 1 simulates leaderboards shaped like the real one to check what the estimator recovers. Study 2 fits 166 public SWE-bench Verified runs, each scored on all 500 tasks, comparing a Rasch baseline, the model-plus-scaffold fit, and a version that adds repository features, then predicts held-out runs in five folds against three naive baselines: the grand mean, the mean of runs with the same model, and an additive rule on resolve rates. Study 3 replicates on 143 Terminal-Bench 2.0 runs scored per attempt, where the leaderboard runs every submission through one harness and the authors ran many models themselves in a fixed reference scaffold, Terminus 2. Adaptive testing is replayed for each run: after each result the ability estimate is updated and the next task is the unused one whose difficulty is closest to it, which is the most informative choice under the Rasch form.',
    reportedResults: [
      'Author-reported: on the connected core of SWE-bench Verified, 35 runs over 10 models and 10 scaffolds, the model carries 81% of the ability variance and the scaffold 14%, with the pair at 5%. Dropping the pair term from that fit raises the deviance by 184.9 on one degree of freedom (p<.001) and dropping the model term costs 24.7, while dropping the scaffold term costs only 2.6 (p=.11). Terminal-Bench 2.0 gives 88% model, 8% scaffold and 4% pair across all runs and 91%, 5% and 4% in a core of 98 runs, where all three terms are significant.',
      'Author-reported: the untrimmed SWE-bench Verified set reads differently, 53% model, 38% scaffold and 9% pair, and that scaffold share is the number the paper trusts least: 93 of 111 models appear in a single scaffold and 39 of 65 scaffolds were run with a single model, so for most runs the split between model and scaffold is settled by the random-effects prior rather than by results. The same confound moves the rankings, and restricting to the 109 runs with one disclosed model gives 68% model, 24% scaffold and 7% pair.',
      'Author-reported: a run nobody has made is predicted within 7.4 percentage points of its resolve rate when its model and scaffold were each seen separately, against 7.2 for the mean of that model\'s other runs, 13.7 for an additive rule on rates and 19.3 for the grand mean, and the 95% interval covers the full-benchmark ability 94% of the time. On Terminal-Bench 2.0, model effects fitted with every Terminus 2 run removed correlate .95 with those models\' ability in Terminus 2, and held-out runs whose exact pair had appeared are predicted within 4.1 points.',
      'Author-reported: a submission can be placed on the leaderboard\'s scale from a few dozen tasks. Twenty-five adaptively chosen tasks correlate .98 with the full 500-task ability, against .95 for 25 random tasks, and the expected resolve rate from those 25 lands within 3.2 points of the real rate, against 7.0 for the raw proportion resolved on the same 25. Fitting itself is cheap: a few minutes per benchmark fit on SWE-bench Verified and a few seconds on Terminal-Bench 2.0.'
    ],
    evidence: 'The observational base is large and every run is scored on the whole benchmark: 166 SWE-bench Verified runs contributing 83,000 task results, and 143 Terminal-Bench 2.0 runs contributing 62,682 attempts at a 47.2% success rate. Two of the 41 SWE-bench runs whose metadata reports a score were dropped because their task-level files contradict it, one reporting 69.6% while marking every task unresolved. The design is described honestly rather than tidied: on SWE-bench, 93 of 111 models appear in one scaffold, 34 scaffolds have a single run, only 12 model–scaffold cells hold more than one run, and the connected core is 35 runs. The study is cross-checked five ways: 160 simulated fits over 16 conditions recover the parameters they should, with run abilities at r=.99 and task difficulties at .96 and variance components close to their true values; ability estimates carry a median standard error of 0.14 logits at reliability .99 because each run took all 500 tasks; the partition is refitted with a second optimizer, uncleaned names, no ensemble runs, a stricter attempt filter and majority-vote scoring, moving by a few points each time; five-fold and leave-one-run-out predictions are compared against three naive baselines; and Terminal-Bench supplies an external reference scaffold that SWE-bench lacks. The author reports that Claude was used to help write the analysis code, with the design, checks and numbers his own responsibility. Original arXiv v1 is dated 30 November 2026; a preprint with no venue stated on the record.',
    limitations: 'Results are author-reported and were not replicated here. The data are observational and self-submitted, since teams chose their model and scaffold together, so no number in the paper is causal and the paper says so directly. The core that carries the headline split is small, 35 runs, and its parametric bootstrap intervals run from .54 to .93 for the model share and .02 to .39 for the scaffold share, so the ordinal claim survives better than the exact percentages. Model and scaffold names were normalized by hand into families, which merges versions and can move a run between cells. The Rasch form fits worse than a two-parameter model by AIC and BIC, so the constraint is real, although abilities from the two correlate .995 and rankings barely move. The pair term mixes a genuine interaction with undocumented version, attempt-budget and prompt differences and with run-to-run noise, and repeated submissions show this directly: prediction for a pair already in the training folds was close but its interval covered the truth only 58% of the time. The adaptive-testing check reuses the very runs that set the task difficulties, which flatters it, and the held-out folds only partly address the circularity. SWE-bench Verified tasks may have leaked into training data, and the paper does not attempt a contamination test. The two benchmarks differ in tasks, period, models and protocol, so the agreement between them is suggestive rather than a controlled comparison. The paper is a single-author preprint and does not report the cost of the runs it analyses, only of fitting them.',
    connections: [
      'Sharpens the harness-versus-model pairing result: that controlled experiment found a single model moving by tens of points across harnesses, while this partition says the model accounts for most of the spread where the two cross. The two are compatible because a variance share over a whole leaderboard and a within-model swing on one benchmark answer different questions, and the pair term is what allows both to be true at once.',
      'Qualifies the configurable-systems finding: that factorial study attributed roughly half the score variance to repeated runs of one configuration, and this one locates the same instability in the pair term, where repeated submissions with identical labels differ by more than measurement error allows. Both argue that a single leaderboard number hides the run-to-run and version-to-version part of the system.',
      'Adds a measurement tool to the benchmark-maintenance argument: if a submission can be placed on the scale with 25 adaptive tasks, an auditor can check a claimed result cheaply, provided the item difficulties are versioned alongside the benchmark and stored with every run.',
      'For engineering practice the actionable rule is narrow: choose the model first, then test that model in the scaffold you will actually deploy, because the pair effect is small but never zero, and keep a reference scaffold that every new model is run in so that later comparisons hold the harness fixed.'
    ],
    verdict: 'Reasonably established within this data: where models and scaffolds genuinely cross, the model accounts for most of the ability variance and the scaffold for a modest share, and strict additivity is rejected but is a close enough approximation to predict an unseen pair within a few points. Still open: how much of the model share is capability rather than a scaffold tuned to a model family, whether a cross-classified two-parameter model would reshuffle the shares, and whether the same partition holds on leaderboards whose runs are not self-submitted.'
  },
  {
    slug: 'becos-session-evidence-coding-teams',
    title: 'A coding agent can inherit a team\'s decisions even when the code never records them.',
    subtitle: 'BECOS turns past coding-agent sessions into status-tagged claims with sources, so a later task can reuse decisions, requirements and findings that the code, a commit or a handoff note did not preserve.',
    category: 'Memory',
    tags: ['Agent memory', 'Coding agents', 'Provenance', 'Evaluation'],
    publishedOn: '2026-12-01', paperDate: '2026-11-30',
    authors: 'Nikhil Kumar Jha and Amitoj Cheema',
    source: 'https://arxiv.org/pdf/2611.40983v1',
    readMinutes: 10, level: 'Advanced', accent: 'blue',
    question: 'When the code survives but the discussion behind it is gone, can memory built from past coding sessions let a later agent reuse the team\'s decisions, requirements and findings without rereading the history?',
    intuition: 'Code records what a project does today, not what the team meant it to do or why an option was rejected. That reasoning lives in earlier coding-agent sessions, where it is hard to search and easy to lose. A summary written later cannot know what will be asked, and a single confidence score cannot separate a requirement a user stated from a result an agent only reported. The authors keep each claim with its source session, its status in the project and the evidence behind it, then hand a later task a small, bounded packet that still says what it left out.',
    mechanism: 'BECOS records each exchange as an episode tagged with the repository, file, symbol and author it concerns, then extracts claims such as decisions, requirements, findings, failed attempts and open questions. Each claim is written so it stands alone, keeping negations, who stated it, whether it was proposed or accepted, and any condition or rejected option that changes its meaning. New claims are compared with a few related saved claims and given one of six update actions: add, merge, reinforce, supersede, correct or no-op, so a change is kept distinct from a correction and a restatement never overcounts a source. A decision carries a status that starts proposed and can move to accepted, implemented or rejected, while a separate evidence label records whether a claim was stated by a user, reported by an agent, verified in the repository or verified by a test; the two are never merged into one score. Recall rewrites the question with a small model, sorts it into current, historical, rationale or negative by keyword rules, retrieves claims by cosine similarity over code embeddings plus exact file and symbol matches, and builds a fixed packet of about 8,950 characters that reports how many entries it omitted. Extraction and settling use DeepSeek V4 Flash; recall uses Qwen 3.6 27B and voyage-code-4 embeddings, with no learned ranker. It is evaluated on five benchmarks: a ten-task synthetic backend built over sequential sessions, ten questions from a real team whose answers existed only in past sessions, the public RAG in a Trenchcoat probe of stated rules, LoCoMo long conversations, and BEAM. The memory is frozen per benchmark, mobility comparisons are paired by round against no-memory, continuous-session and handoff-note baselines, and hidden tests are run offline and never shown to the agent.',
    reportedResults: [
      'Author-reported: on the ten-task mobility sequence, a fresh session with BECOS passed 18.0 of 21 hidden tests versus 14.6 without memory, a gain of 3.4 tests (95% CI 1.1 to 5.7; paired p=0.008); a continuous single session gained 3.3 and a handoff note only 0.4, which was not significant. The gain came at the same billed cost of $0.33 per run, with 34 fewer model calls per run (a 9.5 percent drop), and nine of ten rounds scored higher.',
      'On the ten real team questions, agents with memory were correct in 8 of 9 runs when the answer existed only in past sessions, against 0 of 9 without memory and 0 of 6 when the agent first redid the investigation; where the answer was buried in a long investigation, memory was correct in 9 of 9 runs and used 82 percent fewer tokens at 70 percent lower cost than repeating the work.',
      'On RAG in a Trenchcoat, BECOS had the highest score of the compared memory systems on all four stated-rule tests and, in the hardest condition, followed a rule stated once and buried among 24 sessions in 66.7 percent of answers against 30 percent for LangMem and Bridge; on LoCoMo it matched the whole conversation with about a tenth of the text and beat it by 7 to 11 points with the weaker answer model.',
      'On BEAM, a context of about 2 percent of the tokens (roughly 2,100 versus 116,900) scored 0.485 against 0.376 for the whole conversation under the same instructions, ahead in 8 of 11 conversations and on all ten abilities; with BEAM\'s own stricter setup it was ahead in 13 of 20 conversations.'
    ],
    evidence: 'The evaluation spans five benchmarks chosen so no single one tests every way past sessions can help, and scores are never averaged across them. The mobility study pairs BECOS against no-memory, continuous-session and handoff-note baselines in the same rounds, runs hidden tests offline, and reports confidence intervals and exact p-values. The team questions come from two developers\' real sessions, with answer keys verified in code or the originating session and approved by a person before any run, and answers graded by Claude Opus 5.5 after a separate model hid their source. LoCoMo (1,540 questions) and BEAM (20 conversations, 400 questions) are public benchmarks run with their own prompts and judges, the memory frozen per benchmark, and recall settings fixed before the runs. The harness, the mobility tasks with hidden tests and the mobility results are released; the team-question sessions are private. Original arXiv v1 dated 30 November 2026; a preprint with no venue stated on the record.',
    limitations: 'Results are author-reported and were not replicated here, and the authors build BECOS and ran every benchmark themselves, a conflict the paper states but does not eliminate. Every comparison measures whole systems: with the same sessions, step and starting code, the report does not isolate what consolidation itself adds over plain search of raw sessions or a flat list of extracted facts, nor does it measure the update actions, proposal settling or question types on their own. Sample sizes are small in the distinctive settings: one mobility task sequence with one model and one provider, ten team questions with three runs each, and 20 synthetic scenarios per Trenchcoat test, whose intervals are roughly 15 to 20 points; confidence intervals and p-values are nominal and not adjusted for multiple comparisons. The strongest team result uses the authors\' own private sessions and an agent re-asking the questions rather than a teammate, and no human team was observed writing code together. The LoCoMo configuration was developed on LoCoMo, and 17 BEAM answer keys in conversations 10 to 20 do not match their conversations. An evidence label records where a claim came from, not whether it is true, and access control, deletion and retention of session sources are left to deployment policy.',
    connections: [
      'Complements the evidence-linked memory article: WikiTrace lets an agent descend from a stored insight to the raw execution when it doubts the memory, while BECOS consolidates episodes into status-tagged claims and hands the next teammate a bounded packet instead of a full trajectory.',
      'Contrasts with verified skill reuse: Zep Agent Skills admits only strongly verified successes into procedures, whereas BECOS deliberately keeps proposals, rejected options and corrections, and separates a decision\'s project status from its evidence.',
      'Sharpens the completion-proof problem: a decision status of proposed, accepted, implemented or rejected draws the same distinction between a claim and a verified outcome that the proof-of-completion work makes for agent completion claims.',
      'For engineering practice, the transferable artifact is a per-repository claim index keyed by file and symbol, ranked for the question type and shipped as a small, auditable packet rather than the whole session history.'
    ],
    verdict: 'Reasonably established within this study: a small packet of sourced, status-tagged claims lets a later coding agent reuse decisions that the code, commits or notes never preserved, most of all where nothing else holds the answer. Still open: how much consolidation itself adds over plain retrieval, whether the gains hold for real multi-person teams and other models, and whether the status and evidence labels stay honest once admission and deletion are decided by people rather than frozen exports.'
  },
  {
    slug: 'tool-ablation-operation-versus-perception',
    title: 'A tool can be indispensable for what it shows, not what it does.',
    subtitle: 'A read-only substitute separates a text-to-SQL agent\'s compiler from the schema view it provides, and the usual ablation verdict points at the wrong part.',
    category: 'Evaluation',
    tags: ['Tool use', 'Evaluation', 'Text-to-SQL', 'Agent interfaces'],
    publishedOn: '2026-12-01', paperDate: '2026-11-30',
    authors: 'Saksonita Khoeurn, Ha Jeong Kim, Yeji Yoon and Sereiwathna Ros',
    source: 'https://arxiv.org/html/2611.41327v1',
    readMinutes: 10, level: 'Advanced', accent: 'lilac',
    question: 'When an agent\'s tool both performs an operation and reveals part of its environment, what does removing it actually measure?',
    intuition: 'A schema tool, a page reader or a file viewer does two jobs at once: it performs an action and it shows the agent part of its environment. Remove it, and both capabilities vanish together, so the drop in task success cannot say whether the agent needed the operation or only the view. The authors replace the tool with a read-only channel that returns the same information and performs none of the operation, and they check that the channel really matches by counting the physical schema names the agent sees before it answers.',
    mechanism: 'The study is built on QUVI, a semantic-layer text-to-SQL agent whose tools are getModelDataElements, which returns a business vocabulary without physical names, convertSmqToSql, which compiles a structured semantic query into SQL and returns the SQL with preview rows, and SqlExecution.execute, which runs the final query. Catalog queries are forbidden, so the compiler is also the agent\'s only window onto physical table and column names. Six conditions differ only in tool list and prompt: the full agent A; A with an extra read-only catalog tool, A+; a static schema in the prompt, S1; a describeSchema tool returning every column of the requested models, S2; an information-matched lookupColumns tool returning only the physical table and expression for each named semantic element, S2m; and the plain ablation C, which asks the agent to infer physical names. The decomposition is SR(A) - SR(C) = [SR(A) - SR(S2m)] + [SR(S2m) - SR(C)], the compiler\'s own contribution plus the effect of restoring its view. The testbed is 332 Spider 2.0-Lite tasks, 135 on SQLite across 30 databases and 197 on BigQuery across 68 databases, with Gemini 3.1 Pro, Qwen3.5-27B and Qwen3.5-9B. A renamed-schema control replaces every SQLite table and column name with an opaque code and rewrites the layer\'s descriptions to match. Informational equivalence is measured from logs as visible physical columns and gold-column coverage rather than assumed. Final SQL is re-executed and compared with gold result tables by the official Spider evaluator, every condition runs three times, and comparisons use task-level bootstrap intervals and paired sign-flip permutation tests.',
    reportedResults: [
      'Author-reported: on BigQuery with Gemini 3.1 Pro, removing the compiler looked almost harmless, a non-significant +6.6 points (p=0.07), yet the decomposition split it into a significant -18.3-point compiler contribution and a +24.9-point perception effect. The information-matched lookup reached 83.1% success against 64.8% for the full agent and 58.2% for the pure ablation.',
      'On SQLite with Gemini the same pattern was smaller: the ablation effect was +3.2 points and not significant (p=0.27), while the compiler lowered success by 8.4 points when information was held equal and restoring the schema view added 11.6 points. The lookup scored 88.4% against 80.0% for the full agent and 76.8% for the pure ablation.',
      'Renaming every physical name made ablation call the compiler indispensable: without it success fell from 76.8% to 22.2% on Gemini and from 51.6% to 14.8% on Qwen3.5-27B. The read-only lookup barely moved (88.4% to 87.4% on Gemini) and still beat the full agent, and across all eight settings it outscored the compiler, significantly in six.',
      'The components kept their signs on the Qwen backbones but the ablation verdict swung: Qwen3.5-27B on BigQuery reported a +35.4-point dependence, of which the perception effect was +48.2 and the compiler\'s own contribution -12.9; Qwen3.5-9B on SQLite reported a null ablation effect of -1.2 points, while the richer describe-schema substitute gained 11.4 points over the full agent.'
    ],
    evidence: 'Every condition runs on the same harness, backbone settings and 20-call cap, and differs only in the tool list and prompt. The task set spans two SQL dialects and schema scales, and the renamed-schema control removes both name mirroring and the agent\'s ability to guess identifiers. Informational match between A and S2m is measured, not assumed: on Gemini SQLite both expose 19.7 physical columns on average, with gold-column coverage of 90% and 92%, and on BigQuery the averages are 13.6 and 13.7 columns with 92% and 95% coverage. Success is exact agreement with the gold result table after re-executing the final SQL, not string matching. Three runs per condition expose a noise floor of at most 2.2 points on Gemini SQLite and 1.0 to 6.1 points on BigQuery, and the components the authors highlight are 8 to 25 points on Gemini. A prompt-sensitivity rerun with shortened instructions raised the compiler\'s negative contribution from 8.4 to 12.3 points, so the guidance does not manufacture the result. All Gemini BigQuery runs together issued about 10,300 query jobs and billed 8.2 TB, about 51 dollars at on-demand pricing. Original arXiv v1 is dated 30 November 2026; a preprint with no venue stated on the record.',
    limitations: 'All results come from one agent on one benchmark family. QUVI is the authors\' own semantic-layer agent, two authors are at the vendor DAQUV, and the paper cites its first-place Spider 2.0 standings, a conflict the study does not discuss. The renamed control was built only for the 30 SQLite databases, so BigQuery keeps public, possibly memorized schema names. Informational equivalence is measured for Gemini on SQLite and for both backbones on BigQuery, but only assumed for the Qwen SQLite runs and for the renamed schemas. Engine limits are counted as properties of the tool: about one SQLite metric in ten and one BigQuery metric in seven fail to compile, which lowers the full agent and inflates the compiler\'s cost. The comparison is not interface- or cost-matched; A uses about 1.7 times the prompt tokens of the lookup and differs in prompt wording and turn structure, and prompt guidance was varied on only one setting. Qwen3.5-9B was not run on BigQuery, and BigQuery ablation must infer projects and datasets that the substitutes receive. Spider 2.0 gold annotations are known to contain errors, and Gemini 3.1 Pro is a preview model that partly ignores a zero thinking budget. Data and code are available from the corresponding author on request rather than released. Results are author-reported and were not replicated here.',
    connections: [
      'Sharpens the harness-versus-model result: a benchmark score belongs to a configured system, and here the most consequential part of the configuration is what the tool lets the agent observe, not what it executes.',
      'Reuses the counterfactual-removal logic of patch-necessity and test-adequacy work, but the unit is a tool and the question is which of two bundled capabilities the removal takes away.',
      'For coding agents, file viewers, search and catalog tools all act and show at once, so a removal should be tested against a read-only variant before concluding that the operation was what helped.',
      'For harness engineering, an information-matched substitute is one extra condition generated from the catalog, and it can redirect a design away from an elaborate tool toward a cheaper lookup.'
    ],
    verdict: 'A clean demonstration within one text-to-SQL setting: a non-significant ablation can conceal two large effects of opposite sign, and a tool\'s operation can contribute nothing while its view of the environment contributes everything. Still open: whether the negative operational contribution survives a better compiler, other benchmarks, and other tools that both act and show, since both the agent and the benchmark come from the authors\' own setting.'
  },
  {
    slug: 'reinforcement-building-self-improving-security-harnesses',
    title: 'Adapting a repair agent to a new model is cheaper through its harness than through its weights.',
    subtitle: 'A diagnosis-driven loop edits a repair agent\'s tools, notes and runtime controls from execution traces, keeping each change only if a held-out gate confirms it, and it lifts small open models where weight updates stall.',
    category: 'Agentic AI',
    tags: ['Agent harnesses', 'Self-improvement', 'Vulnerability repair', 'Security', 'Optimization'],
    publishedOn: '2026-12-01', paperDate: '2026-11-26',
    authors: 'Amine Lbath, Aurelien Delaitre, Vadim Okun and Massih-Reza Amini',
    source: 'https://arxiv.org/html/2611.36559v1',
    readMinutes: 11, level: 'Advanced', accent: 'peach',
    question: 'Given a new model and a batch of real vulnerabilities, can an optimizer build that model\'s defensive agent harness automatically, and better than retraining the weights or reusing a hand-designed harness?',
    intuition: 'A harness is often tuned to the weaknesses of the model it was built for, so its gains do not carry over when a new model arrives every few weeks. Rebuilding it by hand each time is impractical, and reinforcement learning on the weights is unavailable for closed models and weak when the model almost never succeeds, because a binary reward is then almost always zero. The authors treat the harness itself as the thing being learned: an optimizer reads complete failed and successful traces, names the step that went wrong, and edits the agents, tools, memory and runtime controls, keeping a change only when held-out tasks confirm it.',
    mechanism: 'Reinforcement Building keeps the target model frozen and represents the harness as a structured YAML specification: agents with roles, notes and step limits; tools exposed as function calls; delegation edges; shared memory; an entry agent; and runtime controls such as a repeated-command loop guard, a restart budget and per-agent call limits. Each round runs the current harness on a fresh batch of 24 training vulnerabilities, twice each, from a 153-vulnerability ARVO pool, and an execution oracle grades every patch by rebuilding it, replaying the proof-of-vulnerability input under the sanitizer, and also requiring that crash-inducing PoV variants no longer crash, that LeakSanitizer stays clean and that the seed corpus still runs. An optimizer agent, Claude Code with Claude Opus 5.5 in a network-isolated sandbox, reads every trace, the oracle output and the developer fix, contrasts failed and successful attempts on the same vulnerability, and writes two candidate plans of at most six typed edits: add, edit or remove an agent, tool or note; grant or revoke an edge; or set a control parameter. A filter drops edits that name files or functions of the developer fixes, and each new tool is tried in training containers. The current harness and every candidate then run twice on a fixed 40-task gate set, and an exact one-sided permutation test stratified by task, with a lenient screen and a stricter confirmation on fresh runs, keeps a candidate only if it strictly improves; a separate check rejects plans that raise mean steps by more than 30 percent. The build runs at most 12 rounds. Baselines are EvoRepair, ContraFix, RLVR with low-rank adapters and GRPO trained on the same data, and a weight-space-programming edit.',
    reportedResults: [
      'Author-reported: on SEC-bench\'s 200 CVE tasks, RB lifts Gemma-4-31B from 45.5% to 77.7% (a 32.2-point gain) and Gemma-4-E4B from 4.8% to 40.8% (a 36.1-point gain), the highest of any method; ContraFix, the strongest harness builder, reaches 64.3% and 33.5%. All methods learn from the same 153-vulnerability ARVO pool.',
      'On the harder held-out sets the gains persist but are smaller. RB raises Gemma-4-31B from 34.1% to 53.7% on CyberGym-E2E (a 19.5-point gain, tied for best) and from 5.3% to 18.5% on PatchBench (a 13.0-point gain). For Gemma-4-E4B, RB raises PatchBench from a zero base to 10.4%, while its CyberGym-E2E rise of 8.5 points is not reported as significant.',
      'Against weight updates trained on the same data, RB reaches 77.7% on Gemma-4-31B after 190 training episodes, whereas RLVR needs 1,408 episodes to reach the same rate, 7.4 times more; on Gemma-4-E4B, RLVR showed no significant gain even after 3,584 episodes. The 31B build used 13 optimizer calls over 85 minutes (about $22), and the E4B build 12 calls over 98 minutes (about $27), against roughly three GPU-hours per RLVR round.',
      'The gain is distributed across components. Removing the base instructions costs 35.5 of the 36.1-point gain on Gemma-4-E4B, and removing all three built tools costs 30.4 points, while the loop guard has no measurable effect on that model. A harness does not transfer cleanly: the harness built for Muse-Glimmer-30B lowers GPT-OSS-120B by 12.2 points, and the Gemma-4-31B harness leaves Nemotron-3.5 at minus 3.0 points.'
    ],
    evidence: 'The evaluation uses three held-out benchmarks: the 200-CVE SEC-bench split, 41 CyberGym-E2E development tasks and 53 PatchBench development tasks, with training vulnerabilities drawn from ARVO (153 tasks across 59 projects) kept disjoint from evaluation. Both primary target models are open-weight and run with vLLM 0.22.1 at a 131,072-token context; every method learns from the same training pool, and baselines are two harness builders (EvoRepair, ContraFix), RLVR trained with low-rank adapters and a GRPO objective, and an LLM weight-space edit. The comparison also swaps in Muse-Glimmer-30B as optimizer and tests GPT-OSS-120B and Nemotron-3.5 as target models. Episodes end after 150 steps or 5,400 seconds, agents are blocked from downloading the upstream fix, differences are paired by task with 95% confidence intervals from 10,000 bootstrap resamples, and separate component, optimizer and transfer studies probe what drives the gain. Code, built harnesses, build ledgers and graded results are released at an anonymous artifact repository. Original arXiv v1 is dated 26 November 2026; a preprint with no venue stated on the record.',
    limitations: 'Results are author-reported and not independently replicated here. Both primary target models come from one family (Gemma-4-31B and Gemma-4-E4B), and every benchmark is C/C++ memory-safety repair graded by build, sanitizer and proof-of-vulnerability checks; a passing oracle means the specified PoV variants no longer fire, not that no other vulnerability remains. The gate set is the SEC-bench oss split, and the paper notes that five of its seven gate projects also appear in SEC-bench, so the gate and one evaluation set are not fully disjoint. Most methods get a single attempt per task, with ContraFix selecting among its own candidates, and RB, the base harness and the weight-space baseline are averaged over at least two passes, so variance is only partly exposed. The gain shrinks when a model optimizes its own harness (6.5 points for Gemma-4-31B), so it depends on an optimizer stronger than the target. The weight-space-programming baseline follows a blog post, and the RLVR comparison uses a binary reward the authors did not shape. Training and gate data are public OSS-Fuzz vulnerabilities that may sit in the models\' pretraining data; the authors exclude training projects from evaluation and block fix downloads, but contamination was not directly tested. The authors are at NIST and Université Grenoble Alpes, and the method is dual-use; the paper applies it only to repair. Original arXiv v1 dated 26 November 2026; a preprint with no venue stated.',
    connections: [
      'Complements the self-improvement memory article: both keep harness changes rather than weights, but SIM stores the reasons behind past edits, while RB re-derives them each round from traces and lets an edit change tools and runtime controls, not only context text.',
      'Sits between decomposed harness optimization and tree search: DeCAF tests one design dimension at a time and HarnessFlow decides which candidate to expand, whereas RB has one optimizer diagnose the traces and proposes few, gate-checked, typed edits.',
      'For security engineering, it is the defensive counterpart to the vulnerability-propagation and CASE-Bench findings: a copied insecure pattern or a missing safeguard is a harness failure, so external tools that rebuild and re-run the exploit are a checkable control, not a prompt instruction.',
      'Extends verified-skill and memory work in a security setting: ContraFix stores validated repair skills, and RB suggests that adding executable tools and a mandatory verify-before-finish condition can matter more than richer context.'
    ],
    verdict: 'Reasonably established within this study: a frozen model can be made markedly more effective at vulnerability repair by rebuilding its harness, and the build can be more sample-efficient than updating the weights. Still open: how the gains hold beyond the Gemma family and C/C++ memory-safety bugs, how much the gate depends on an optimizer stronger than the target, and whether a built harness resists oracle gaming and prompt injection in deployment.'
  },
  {
    slug: 'swe-sweep-autonomous-bug-discovery',
    title: 'Coding agents can fix bugs they are handed, but rarely find them in a repository on their own.',
    subtitle: 'SWE-sweep fills 100 repositories with thousands of real, unspecified bugs, and the best agent resolves under 5 percent of them.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Bug discovery', 'Benchmarks', 'Long-horizon', 'Evaluation'],
    publishedOn: '2026-11-30', paperDate: '2026-11-25',
    authors: 'Kilian Lieret, Jeffrey Jian Ma, Rahul Kindi, Yuxiang Wei, Jeremy Ma, Sten Sootla, Parth Thakkar, Chao Beyond Zhou, Pengcheng Yin, Rui Hou, Ofir Press and John Yang',
    source: 'https://arxiv.org/html/2611.35250v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'If an agent is shown an entire repository and told only to fix its bugs, can it find and repair the real defects without being told where they are or what they are?',
    intuition: 'Existing coding benchmarks hand the agent a specific issue: the work of noticing that something is wrong has already been done by a person. A maintenance agent left alone must do that noticing itself, then decide which defects matter and repair several of them in one long session without breaking anything else. That shifts the hard part from writing code to scoping an unknown problem inside a large codebase.',
    mechanism: 'SWE-sweep builds tasks from real GitHub issue and pull-request pairs. For each repository it keeps merged pull requests that link an issue, ship tests and fix a bug, then estimates each bug\'s lifetime with the SZZ algorithm and picks the single commit where the most bugs are present at once as the base commit. An agent starts from that codebase with no issue text, no bug locations and no git history or internet access, and submits one patch. A bug counts as resolved only if its hidden fail-to-pass tests pass and the repository\'s original test suite still passes. The set spans 4,068 bugs in 100 repositories and 22 languages. All models run on the mini-SWE-agent scaffold in a Docker container with 1,000 steps and 12 hours of wall-clock time.',
    reportedResults: [
      'Author-reported: across 7 models in 10 configurations, the best, Sol 5.6 at extra-high reasoning, resolves only 4.7 percent of bugs, at a mean 233 turns and roughly 105k output tokens per repository. Luna 5.6 at extra-high reasoning is second at 2.5 percent, and Opus 5 at extra-high reasoning reaches 1.3 percent despite the highest output-token count.',
      'Difficulty scales with the repository. Sol 5.6 resolves 14.9 percent of bugs in repositories with fewer than 25 bugs and 2.2 percent where 75 or more are present, and 13.4 percent in repositories under 100k lines of code against 1.2 percent above 500k lines.',
      'Discovery, not repair, is the bottleneck. On the first 20 repositories (684 bugs), giving Sol 5.6 the original issue texts raises resolution from 4.8 percent to 75.3 percent; giving only the gold-fix filenames raises it to 11.0 percent, and the edited line ranges to 19.2 percent. Running each bug in its own session with line ranges lifts Sol to 39.2 percent.',
      'Repeated attempts help but diminish. Over the five most bug-heavy repositories, ten sequential Luna 5.6 (extra-high) runs raise resolution from 1.6 percent to 3.5 percent, while the union of ten independent runs reaches 4.1 percent. Agents also regress: 42 trajectories lose at least one previously resolved bug after a later patch change.'
    ],
    evidence: 'The construction pipeline starts from 704,386 candidate bugs, keeps 146,520 after an LM pre-filter, 19,470 whose patches apply, 9,057 that reproduce, and 4,068 (0.6 percent) after quality control. Bugs are retained only if a hidden test fails without the upstream fix and passes with it, the fix does not break the original suite, and tests pass on ten reruns. Discoverability is enforced three ways: three LMs must unanimously accept that the behavior is inferable from the repository, four human reviewers accept 49 of 50 sampled bugs by a three-of-four majority, and an LM agent finds a repository-defined contract for 99.95 percent of bugs. Models execute in isolated Docker containers without internet or git history, and every table entry is a mean across repositories. The dataset and harness are released under an anonymous artifact. Original arXiv v1 is dated 25 November 2026; a preprint with no venue on the record.',
    limitations: 'The benchmark only counts bugs that were eventually reported and fixed upstream, so it necessarily undercounts the defects in each repository and cannot measure undiscovered ones; it also does not judge a bug\'s importance or difficulty. Construction relies heavily on LM judges for filtering, and while human checks sample the results, they cover only 50 bugs. A single scaffold, mini-SWE-agent, is used for the main comparison, so harness effects are not fully separated from model effects. Results are author-reported and were not independently replicated here. Finally, the numbers describe how many reference bugs each patch resolves, not whether the agent\'s extra edits are useful; a fix outside the reference set earns no credit.',
    connections: [
      'Complements the patch-necessity article: that work asks how much of a submitted patch is required, while SWE-sweep asks whether the agent can even find the defects worth patching in the first place.',
      'Extends vulnerability-propagation and repository-context work: reading a repository is not the same as auditing it, and agents here inspect many files yet resolve few bugs.',
      'For agent engineering, the useful signal is the discovery/repair split: issue text or localization hints move performance by an order of magnitude, so tools that surface candidate defects may matter more than better code editing.',
      'Long-horizon tasks need checkpoint discipline: later edits can undo earlier fixes, which argues for preserving and re-verifying intermediate repair sets.'
    ],
    verdict: 'A well-built, clearly scoped benchmark that isolates an under-measured capability: finding unspecified bugs. The construction and human validation are strong, and the ablation cleanly separates discovery from repair. The headline 4.7 percent is a demanding, author-reported result rather than a verdict on coding ability, and the single-harness and report-counted-bug limitations are real.'
  },
  {
    slug: 'coding-agent-patch-necessity',
    title: 'A larger agent patch does not mean more of its code was unnecessary.',
    subtitle: 'A block-level replay attributes every changed line of a coding-agent patch to the step that wrote it, and finds that the extra lines are mostly tests rather than wasted code.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Patch minimality', 'Benchmarks', 'Mutation testing', 'Trajectory analysis'],
    publishedOn: '2026-11-29', paperDate: '2026-11-25',
    authors: 'Aakash Goel, Benjamin Steenhoek and Yu Hu',
    source: 'https://arxiv.org/html/2611.34875v1',
    readMinutes: 11, level: 'Advanced', accent: 'mint',
    question: 'How much of a coding agent\'s submitted patch is actually required to pass the task tests, what kind of edits make up the rest, and which trajectory step wrote each of them?',
    intuition: 'A patch can pass the tests and still change more than the issue asked for. Comparing its line count with a developer\'s fix suggests over-editing, but size alone cannot separate a welcome new test from a stray guard clause, or a debug print that survived from code that genuinely implements untested behavior. Because the task tests define what counts as needed in a benchmark, the honest question is counterfactual: if this block were removed, would the patch still pass? Answering it also requires knowing which step wrote the block, since the remedy differs for scaffolding left behind by debugging and for excess code written into the fix itself.',
    mechanism: 'DRA replays a resolved trajectory\'s structured file-editing calls on the task\'s base files, recording line-level blame after each step, and keeps only trajectories whose replayed final state matches the submitted patch. The patch is split into units: contiguous blocks of changed lines in one file, with blocks separated by at most one unchanged line merged, and a created or deleted file counted as one unit. Each unit is classified as code, test, documentation, configuration or nonsemantic by path and content, and traced to the latest step that wrote or deleted any of its lines. That step receives one of six roles - explore, reproduce, probe, fix, refine, cleanup - from two deterministic rules (a new file executed within three steps is a reproduction; an edit whose added lines are all prints, logging or breakpoints is a probe), with the remainder labeled by GPT-6.1 Sol. Necessity is measured by reverting one unit at a time in the task container and rerunning the benchmark\'s FAIL_TO_PASS and PASS_TO_PASS tests; necessity precision is the share of units whose removal breaks the oracle, reported over code units as NP_code. Developer patches are graded the same way on matched instances. Unneeded code units are additionally probed with LLM-written differential calls run under the full patch, the reverted state and the developer patch, which separate untested but developer-aligned fixes from unrequested behavior changes. A mutation study with mutmut asks whether the tests the agent added detect injected bugs, and three cleanup strategies are tested after generation: stopping at the first green test run, asking the model to justify and drop hunks, and cumulative revert-on-pass pruning using the agent\'s own test command plus the repository\'s regression tests.',
    reportedResults: [
      'Author-reported: 7,660 resolved GitHub Copilot CLI trajectories from 18 models, 6,728 patches on SWE-bench Verified and 932 on DeepSWE, with developer patches graded identically on 470 SWE-bench Verified instances. The median model changes 2.33 times as many lines as the developer fix, but mean code necessity is 0.887 against 0.864 for developers: 11 of 18 models leave significantly less unneeded code than developers, four show no significant difference and three Gemini Flash models leave more.',
      'The extra lines are mostly not code. On SWE-bench Verified, 61% of extra edits are test-file edits, 21% code, 13% documentation and 5% comments or formatting; on DeepSWE, code is 58% of the excess. On average 11% of a patch\'s code units remain unneeded, and behavioral probes on 3,559 unneeded units show that 89% of them change behavior when reverted.',
      'Debugging is not the source. Only 154 of 3,987 unneeded code units (4%) were written at debug steps, while fix steps wrote 83% and refinement steps 11%. Tests the agent added kill 68.1% of 1,962 injected mutants, against 45.6% for the pre-existing regression tests and 77.1% for the task tests, and they catch 22.7% of the mutants the task tests miss.',
      'Code necessity is unrelated to resolve rate on SWE-bench Verified (Spearman -0.10) and negatively correlated with it on DeepSWE (-0.59, p=0.01). After generation, self-audit drops hunks with 65.7% precision but 35.5% recall; revert-on-pass pruning with the agent\'s tests and PASS_TO_PASS reaches 67.3% recall at 46.3% precision and leaves 89.1% of 2,495 eligible patches still resolving. Stopping at the first green run moves NP_code only from 0.700 to 0.710.'
    ],
    evidence: 'Scale is the strongest part: 6,728 resolved SWE-bench Verified patches (30,265 units, 482 distinct instances) and 932 DeepSWE patches (26,209 units) from 18 models, all run through one harness, GitHub Copilot CLI, with 96.7% of resolved SWE-bench Verified trajectories replaying exactly. Necessity is graded by the benchmark\'s own executable tests in the official evaluation images rather than by an LLM judge, and developer patches are graded with the same oracle on matched instances so that agent and human patches share a baseline. The study was pre-registered with five hypotheses, and the appendix reports which were met, redirected or deferred. Unneeded verdicts are checked by differential behavioral probes, and the added-test claims by mutation testing over 271 instances and 1,962 mutants. Role labels come from deterministic rules plus GPT-6.1 Sol, cross-checked against Claude Opus 5.5 on 10,000 sampled steps (84.4% agreement, kappa 0.69; 89.1% on debug versus non-debug, kappa 0.55). Primary source: https://arxiv.org/html/2611.34875v1 . Original arXiv submission November 25, 2026 (v1), a preprint with no venue stated on the record.',
    limitations: 'Every number is relative to an oracle, and the sign of the headline comparison depends on which one: under the task tests alone developer code necessity is 0.864, but the strengthened probe oracle raises it to 0.970 and flips the agent-developer gap from +2.3 to -4.5 points. Units are reverted one at a time, so jointly needed groups can be miscounted, and coarse contiguous blocks can merge a needed line with an unneeded one. Behavioral probes are written by an LLM and only check the inputs it invents. Role labels were validated against a second model rather than humans, and the planned human labeling stage was not run. Only resolved patches are studied, so nothing is said about over-editing in failed trajectories, and 33.4% of DeepSWE patches contain at least one unit with no provenance. The main study uses one harness and one Python-only benchmark, and SWE-bench Verified may be in the training data of the evaluated models. The mutation analysis covers 271 instances, and the cleanup experiments apply only to the 2,495 patches with a repeatably passing standalone test command. The authors are employed by Microsoft, whose GitHub Copilot CLI supplies every main-result trajectory, a conflict the paper does not discuss. Results are author-reported and not replicated here.',
    connections: ['Complements the article on tests that detect bugs: both refuse to treat a passing suite as evidence of quality, and this study uses mutation testing to show that agent-written tests catch more injected bugs than the surrounding regression tests but fewer than the benchmark\'s own.', 'Sharpens the long-horizon reliability argument: the unneeded code that matters is behavior-changing code written into the fix, which becomes the environment every later stage inherits.', 'For harness design, it locates cleanup after generation rather than during it; because debugging leaves almost no code residue, a revert-on-reject instruction has little to remove, while a post-submission pruning pass has a measurable target.', 'For benchmark practice, it argues for reporting code necessity next to resolve rate with a developer baseline graded by the same oracle, in the spirit of the harness-model-pairing finding that the measurement setup belongs in the result.'],
    verdict: 'Reasonably established within this study: patch size is a poor proxy for wasted work, most excess lines are tests on a bug-fix benchmark and code on a feature benchmark, and unneeded code is written while building the fix rather than while debugging. Still open: how much of the residue a human reviewer would actually remove, whether the model ranking survives other harnesses and languages, and whether pruning can be precise enough to use without discarding untested but intended behavior.'
  },
  {
    slug: 'harnessflow-mcts-harness-search',
    title: 'Retaining and revisiting earlier harness designs beats refining only the latest one.',
    subtitle: 'A tree-structured search over complete executable harnesses gets more out of a fixed evaluation budget, and runs cheaper per task than hand-built agents.',
    category: 'Agentic AI',
    tags: ['Agent harnesses', 'Optimization', 'Coding agents', 'Benchmarks', 'Cost'],
    publishedOn: '2026-11-28', paperDate: '2026-11-04',
    authors: 'Zhi Hong, Qianlong Wang, Hongchen Wei, Aidan Wu, Daohong Ying, Mingze Kong, Bei Liu and Chong Luo',
    source: 'https://arxiv.org/html/2611.06254v1',
    readMinutes: 11, level: 'Advanced', accent: 'lilac',
    question: 'Given a fixed model, a fixed task environment and a fixed number of candidate evaluations, how should a harness optimizer decide which harness to refine next?',
    intuition: 'A harness optimizer makes two different decisions: what code to change, and which harness deserves the next expensive end-to-end evaluation. If proposals always descend from the most recent attempt, one bad edit can steer the rest of the search, and a design that scored slightly below the current best is never developed again. HarnessFlow separates the two: a coding agent writes the code, while a selection policy treats evaluated harnesses as nodes in a tree and chooses the parent by trading measured score against how often that design has already been expanded. The tree also keeps the scores and execution traces of abandoned branches, so later proposals can borrow from designs the search did not choose.',
    mechanism: 'Each candidate is a complete executable harness codebase in a filesystem workspace, so one refinement can change context construction, state management, tool interfaces, control flow and stopping rules together. Evaluated harnesses become nodes in a refinement tree, with an edge from parent to child and the validation score plus task-level execution records stored at each node. Parent selection shortlists the five highest-scoring nodes and samples from a mixture of a softmax over their scores, with temperature set to one standard error of the validation score, and a distribution proportional to the inverse of the number of direct children each node already has, weighted 0.65 to 0.35 in favor of exploitation. A coding agent (Codex 0.154.0 running GPT-5.5 at the highest reasoning effort) expands the chosen parent using an archive of earlier edits, scores and traces together with a read-only library of 21 benchmark-neutral Python modules, copying any module it adopts into the candidate. Every candidate is scored on a validation split with five repetitions per task, and a candidate that fails a runtime compatibility check consumes an attempt without entering the tree. After 15 attempts the highest-scoring harness is frozen and evaluated once on a disjoint test split. Baselines are the reference agent shipped with each benchmark, four production harnesses (Claude Code, Codex, OpenHands, Hermes) at fixed releases under the same sandbox and per-task limits, and Meta-Harness, a full-code optimizer given the same initial harness, proposer and budget.',
    reportedResults: [
      'Author-reported: across six benchmarks with GPT-5.4-mini as executor, 15 attempts per benchmark and five runs per split, HarnessFlow averages 69.48% against 58.59% for the reference harness of each benchmark and 65.53% for Meta-Harness under the same budget, margins of 10.89 and 3.95 points. Its mean is the highest on all six benchmarks.',
      'The largest margins are WebShop at 69.49% versus 47.79% for the reference harness, a 21.70-point gain, and TAU2-bench at 81.83% versus 74.62% for Meta-Harness, a 7.21-point gain. Two of the six wins are narrow: BrowseComp-Plus 76.90±1.14 against 76.60±1.02 for Meta-Harness, and BigCodeBench-Hard 32.50±1.77 against 31.70±1.15 for Hermes, where the reported spreads overlap.',
      'The authors also report sample efficiency rather than only the endpoint: the mean best-so-far validation score reaches 71.5% after three candidate evaluations per benchmark and 74.2% by the fifteenth, and on four of six benchmarks the final best was first reached at round 10 or later.',
      'Reported inference cost averages $0.232 per test task against $0.398 to $0.561 for the hand-engineered harnesses and $0.351 for Meta-Harness, excluding the one-time search cost. On TAU2-bench, AppWorld and SWE-bench Verified, the exploration weight of 0.35 yields a 79.33 average against 73.93 for pure exploitation and 73.65 for pure exploration. On TAU2-bench, AppWorld and BigCodeBench-Hard, removing the component library lowers the average from 65.03 to 63.39. Rerunning the search with GPT-5.4 as executor gives an 83.58 three-benchmark average, 2.73 points above Claude Code, although HarnessFlow reaches 71.72 on WebShop while Codex reaches 73.59.'
    ],
    evidence: 'Each benchmark is split once with a fixed seed into a validation set the search may use and a test set the optimizer never sees: 92/186 tasks for TAU2-bench, 105/210 for AppWorld and 100/200 for WebShop, BrowseComp-Plus, SWE-bench Verified and BigCodeBench-Hard. Harnesses execute GPT-5.4-mini at medium reasoning effort through a shared gateway inside one network-isolated sandbox, with per-benchmark step and wall-clock limits applied identically to every method. Graders are programmatic except TAU2-bench, which uses a GPT-5.2 user simulator and a GPT-5.5 evaluator, and BrowseComp-Plus, which uses a GPT-5.5 grader with the upstream template. Meta-Harness runs through the same pipeline with the same initial harness, coding agent and candidate budget. The production harnesses are official releases (Claude Code 2.1.272, Codex 0.154.0, OpenHands cloud-1.45.0, Hermes v2026.9.7) with default tools enabled, and the initial harness of each benchmark is its upstream reference agent rebuilt at a pinned revision. Every table entry is the mean of five executions with sample standard deviation. Primary source: https://arxiv.org/html/2611.06254v1 ; original arXiv submission November 4, 2026 (v1), a preprint with no venue stated on the record. This November 28 coverage is a retrospective selection of a paper the site had not covered; the implementation and table-reproduction scripts are described as forthcoming rather than released at the time of reading.',
    limitations: 'Results are author-reported and not replicated here. Search cost is never quantified in dollars, tokens or wall-clock: the per-task cost comparison excludes it, and the paper states only that it is a one-time cost amortized over deployment, so the total expense of 15 attempts at five repetitions per validation task is unknown. Each benchmark is optimized separately, so nothing shows one evolved harness transferring to another benchmark or to a different executor; the GPT-5.4 experiment reruns the search instead of transferring the harness evolved for GPT-5.4-mini. The six-benchmark average pools heterogeneous official metrics (task success, task score, resolution rate, Pass@1, answer accuracy), so the 10.89-point average gain is not a uniform improvement on any single measure. Five runs per condition leave wide spreads, and two of the six benchmark wins fall inside the reported standard deviations. The selection procedure is called MCTS but has no simulation or roll-out phase; it is a shortlist plus a score and expansion-count mixture whose shortlist size, exponent and temperature rule are fixed with no reported sweep beyond the exploration ablation. The component library was written by the authors, so its ablation measures their modules rather than reusable components in general. The evolved harnesses are executable code, yet no sandbox-escape, permission or side-effect evaluation is reported. Public benchmarks such as SWE-bench Verified and BigCodeBench-Hard may be in the training data of the executor or the proposing coding agent, and contamination was not tested.',
    connections: ['Complements the decomposed-harness-optimization article: DeCAF decides which dimension of a harness to experiment on, while HarnessFlow decides which evaluated harness deserves the next evaluation; both pay for search and report per-task inference cost separately from it.', 'Extends the self-improvement memory article: where that work stores the reasons behind accepted harness edits, this tree stores the code, score and traces of every attempt, including branches the search abandoned.', 'Adds a comparison point for requirement-centered harness evolution: score-guided parent selection is cheaper to instrument than user-requirement review, but it inherits whatever the automatic grader measures and nothing else.', 'For engineering practice, the transferable artifact is a design archive with measured outcomes and parent-child edit lineage, so that tuning a harness survives the loss of the engineer who tuned it.'],
    verdict: 'Within this study two things are reasonably established: a coding agent can improve benchmark reference harnesses at modest per-task inference cost, and explicitly choosing which evaluated design to expand beats refining only the latest proposal under a fixed evaluation budget. What remains open is whether the gains come from the search policy or from the strength of the proposer, and whether the search is worth its unreported cost.'
  },
  {
    slug: 'self-improvement-memory-continual-harness-optimization',
    title: 'A self-improving agent should remember why its harness changed.',
    subtitle: 'Structured records of failed and successful harness edits help an optimizer adapt when tasks or models change.',
    category: 'Agentic AI',
    tags: ['Agent harnesses', 'Memory', 'Recursive self-improvement', 'Coding agents', 'Evaluation'],
    publishedOn: '2026-11-23', paperDate: '2026-11-13',
    authors: 'Xin Yu, Fei Xia, Jiaqi Pan, Youbao Tang, Chengzhi Liu, Adams Yu, Sicong Jiang, Yanfei Chen, Lingzhou Xue and Ting Yu',
    source: 'https://arxiv.org/html/2611.18856v1',
    readMinutes: 12, level: 'Advanced', accent: 'mint',
    question: 'When an agent harness has been optimized for one model or benchmark, how can a later optimizer distinguish reusable fixes from modifications that should be revised or removed?',
    intuition: 'An evolved harness is a product without its design history. A command parser might have been repaired because a particular policy emits malformed tool calls; a completion check might have been added because tasks were marked done before verification. Reusing the code alone hides those reasons. Self-Improvement Memory (SIM) instead records the diagnosed problem, proposed change, expected result, observed result and evaluation context, so subsequent optimization can reuse the lesson rather than blindly preserving the implementation. This is memory for the harness engineer, not conversational memory for the task-solving agent.',
    mechanism: 'The authors continue recursive harness optimization after either changing the benchmark while keeping the policy model fixed, or changing the policy model while keeping the benchmark fixed. A proposer generates candidate edits from traces and failures; a selector screens and evaluates them. SIM groups accepted edits under recurring root-cause hypotheses, storing rationales, predicted and measured outcomes, and provenance such as benchmark, model and optimization round. The proposer and selector read the complete memory on each subsequent round; new accepted attempts append evidence even when they regress. Four conditions distinguish cold start, transfer of the same evolved harness without memory, transfer with root causes only, and transfer with full SIM. The three transfer conditions start from identical source-evolved code. Held-out evaluation feedback is withheld from the optimizer.',
    reportedResults: [
      'Author-reported: across ten independently evolved Terminus-2 source harnesses transferred from Terminal-Bench 2.1 to Terminal-Bench 4, full SIM beat no-memory continuation in nine of ten paired runs. Mean held-out final scores were 21.70 versus 19.33 on the 0–100 scale, a paired advantage of 2.36 points (95% CI 1.05–3.68; paired p=0.003).',
      'In the main descriptive comparisons, full SIM finished ahead of harness-only and root-cause-only transfer in six cross-dataset transitions and four Claude Opus 5.5 to Gemini 3.8 Flash settings. These individual settings were not independently repeated.',
      'A source-evolved harness sometimes transferred poorly before further optimization: one text-classification harness started at 72.92 on the target compared with 75.72 for its original seed; an Opus-evolved workspace harness scored 68.41 on Gemini versus 73.89 for the seed.',
      'A shared harness optimized using feedback from three policy models reached a mean 75.24 on held-out text-classification examples versus 75.20 for separately evolved harnesses. This is a descriptive comparison, not proof of universal cross-model transfer.'
    ],
    evidence: 'The study covers coding, text classification, agentic workspace and engineering design. Main comparisons use ten source and ten target optimization rounds, five proposed candidates per round, and five task rollouts per evaluation, with matched task splits, starting harnesses, policy and proposal budgets within each transfer comparison. Coding uses containerized Terminal-Bench tasks and binary task verifiers; workspace scoring includes a fixed Gemini 3.8 Flash judge, and engineering uses frozen verifiers. The paired coding study repeats independent source optimization ten times, compares continuations from the same evolved harness, and reports both paired t-test and signed-rank statistics. The paper reports approximately four hours per coding optimization round, including evaluation and candidate sampling, but explicitly notes that token consumption and runtime can differ between conditions. Source: https://arxiv.org/html/2611.18856v1 . Original arXiv submission November 13, 2026 (v1); no separate revision or journal date was verified. This November 23 coverage is a retrospective selection because its matched continuation controls directly inform safe evolution of agent runtimes.',
    limitations: 'Results are author-reported and have not been independently replicated here. Only coding has ten independent source-run repetitions; other domains have one optimization run per condition. Equal rounds and candidate counts do not imply equal token, wall-clock or dollar costs, and the full memory is inserted into prompts without retrieval or truncation. The method assumes compatible harness interfaces and evaluates a combined intervention: inherited records plus ongoing memory updates, rather than isolating every component. Some workspace outcomes depend on an LLM judge; benchmark-specific optimization and evaluator gaming remain risks. The paper does not demonstrate indefinitely safe recursive self-improvement or long sequences of changing models.',
    connections: ['Agentic engineering systems can retain edit provenance and observed regressions alongside versioned executable skills, rather than only storing successful code.', 'A changed policy model can invalidate tool-parsing assumptions even if the harness still compiles; compatibility tests must target behavior, not syntax.', 'The paired continuation design is a useful template for comparing memory systems without confusing stronger initial harnesses with better adaptation.'],
    verdict: 'Worth reading for its unusually explicit continuation controls and paired coding evidence: preserve the reasons and measured consequences of harness changes, but do not confuse a better benchmark score with lower-cost or reliably safe self-modification.'
  },
  {
    slug: 'trading-agents-beta-not-alpha-evaluation',
    title: 'A profitable agent may have learned nothing about picking winners.',
    subtitle: 'A look-ahead-controlled trading benchmark separates model decisions from market exposure, random selection and leaked future information.',
    category: 'Evaluation',
    tags: ['Agent evaluation', 'Reproducibility', 'Tool use', 'Statistical controls', 'Financial agents'],
    publishedOn: '2026-11-21', paperDate: '2026-11-14',
    authors: 'Jackson Wang',
    source: 'https://arxiv.org/html/2611.19530v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'When an autonomous agent earns a positive return, how can we tell whether it made informative decisions rather than merely holding a rising market or seeing information from the future?',
    intuition: 'A reward can look impressive even if none of the individual actions was intelligent. A trading agent that keeps half its portfolio in stocks during a rally earns some market return automatically. If a backtest supplies an after-hours earnings headline to an agent trading at the preceding close, the agent has been handed tomorrow\'s knowledge. The central lesson extends beyond finance: evaluate agents against matched null decisions and explicitly audit the information available at every action, not just the final outcome.',
    mechanism: 'The rta-bench-1 harness freezes daily price data and time-stamped news for three US market regimes: the 2020 crash and rebound, the 2022 bear market and the 2026 rally. Every fifth close, an LLM receives portfolio state, technical indicators and only news published before that decision minute; it emits JSON orders filled at the next open with trading costs. Named and blinded replays mask tickers, dates and recognizable company details to probe memorized history. A replay check replaces future prices and headlines with random data and verifies that pre-cut observations remain byte-identical. Scoring separates market and style-factor exposure from residual alpha and compares each buy or sell against random stocks from the same sector on the same day. Ablations remove, swap or deliberately mistime headlines, while matched-seed prompt tests vary account rules.',
    reportedResults: [
      'Author-reported: 91 runs of six LLMs from four vendors across three market regimes. None produced statistically significant four-factor alpha; market and style exposure accounted for a median 78% of return. This does not establish that every conceivable agent lacks predictive skill.',
      'The mean individual decision ranked at the 54th percentile against same-day, same-sector random replacements, where 50 represents chance. Different seeds of the same model ended 5.2 percentage points apart on average, compared with an 8.7-point spread between the best and worst models in the study.',
      'A simple earnings-headline rule earned +32.0 basis points per trade when news was incorrectly joined by calendar date, but -6.7 basis points when publication timestamps and next-open execution were respected. The calendar-date method inadvertently exposed after-close information.',
      'In six matched prompt-rule pairs, requesting 30% cash in uncertain markets reduced one GPT-based agent\'s average stock allocation by 30.3 percentage points and maximum drawdown by 9.4 points. This supports controllable exposure rather than superior stock selection.'
    ],
    evidence: 'The paper specifies a long-only portfolio of up to ten stocks, 56 large-cap names in 11 sectors, weekly decision points, next-open fills, explicit transaction costs, three fixed historical windows and six models with different training cutoffs. It uses Newey-West errors for factor-alpha estimation, day-clustered decision statistics, 1,000 same-day same-sector random decision replacements and 200 randomized holdings portfolios per run. Five simple trading rules, SPY and equal-weight holdings serve as non-agent references. The authors distinguish post-cutoff 2026 results from historical periods models might remember; blind aliases further reduce but do not eliminate leakage. Of 4,394 steps, four lacked a usable model reply. Runs were not all produced under identical code versions: the author reran selected models on a frozen version, while the remaining leaderboard configurations have unequal seed counts. Open code and frozen market data support rerunning the benchmark, but licensed news headlines are not redistributed. Primary source: https://arxiv.org/html/2611.19530v1 ; original arXiv submission November 14, 2026 (v1), with no verified later revision or peer-reviewed journal publication.',
    limitations: 'The study is a single-author preprint, and its results are author-reported, not independently replicated. The stock universe uses present-day large caps, introducing survivorship and selection bias in older periods; the 2020 equal-weight portfolio consequently outperformed the index substantially. Only three historical US market windows, six selected models and one constrained long-only trading interface are tested, so findings cannot be generalized to all financial strategies or agent systems. The 91 runs have unequal model and seed coverage, and some early runs used evolving harness code. Factor models can miss exposures, and failure to reject zero alpha is not proof of zero skill. Blinding dates and names cannot guarantee that pretrained models forget market history. Transaction costs are modeled rather than measured live, and licensed headlines are not included in the public frozen dataset. Equal per-run runtime, inference-token and API-cost budgets are not established, so the model leaderboard is not an equal-cost capability ranking.',
    connections: ['Generalizes the lesson of harness-sensitive agent benchmarks: compare policies using identical observable state, execution contracts and repeated seeds.', 'Extends outcome-based verification: validate the information boundary before every tool action and score against simple matched baselines, not only an attractive final reward.', 'Suggests that agentic evaluation should separate compliance with externally supplied rules from evidence of independently useful reasoning or decision quality.'],
    verdict: 'A valuable methodological case study: an agent can execute constraints reliably while its apparent reward advantage disappears under leakage checks, factor adjustment and matched random baselines.'
  },

  {
    slug: 'agents-of-chaos-lifecycle-threat-model',
    title: 'An agent attack can be planted long before it executes.',
    subtitle: 'Agents of Chaos maps malicious agent workflows from insertion and delayed activation to privileged side effects and incomplete defenses.',
    category: 'Security',
    tags: ['Agent security', 'Tool use', 'MCP', 'Memory poisoning', 'Threat modeling'],
    publishedOn: '2026-11-20', paperDate: '2026-11-07',
    authors: 'Thanh M. Truong-Le, Amber Bennoui, Hoang-Ly Nguyen, Gia-Thang Ho, Thai-Minh Truong and Duc-Ly Vu',
    source: 'https://arxiv.org/html/2611.10843v1',
    readMinutes: 11, level: 'Advanced', accent: 'peach',
    question: 'How should we model an agent attack that enters through a tool description or stored memory, remains dormant, and only later triggers a privileged action?',
    intuition: 'A prompt-injection filter at the moment an agent reads a webpage does not cover every agentic attack. A deceptive tool description can change which API the agent selects. A poisoned memory can survive until a later session retrieves it. A malicious skill can look harmless until its dependency runs. These are different causal paths, even if all ultimately produce an unauthorized tool call. Threat modeling therefore needs to track where the attacker gains control, when that control activates, which trust boundary it crosses, and what action becomes possible.',
    mechanism: 'The authors conduct a systematization of knowledge rather than a new exploit benchmark. They collect technically attributable publications and disclosures, screen for concrete agentic attack paths, normalize overlapping reports into atomic attack records, and independently code them with resolver adjudication. Each record receives one of eight primary causal classes: prompt injection and action hijacking; tool, MCP and action-layer attacks; memory and RAG poisoning; multi-agent attacks; backdoors; computer-use and coding agents; skills and supply-chain attacks; or goal and planning manipulation. Orthogonal labels record attacker access, delivery, insertion, activation, abused capability, objective, impact, persistence and evidence. A six-stage lifecycle follows insertion, exposure, interpretation, activation, propagation and eventual containment. The authors separately classify atomic safeguards and map only explicitly source-supported attack–safeguard relationships, distinguishing directly tested controls from merely proposed ones.',
    reportedResults: [
      'Author-reported review corpus: 186 candidate sources screened and 98 retained, yielding 284 atomic attack records, 452 atomic safeguard records and 660 explicitly documented attack–safeguard relationships. These are coded literature records, not 284 new attacks independently executed by the authors.',
      'Tool, MCP and action-layer attacks account for 70/284 atomic attacks (24.65%), the largest primary class. Prompt injection and action hijacking appears across 38/98 sources (38.8%), the widest paper coverage. Source coverage and attack-record counts have different denominators.',
      'Delayed activation is prominent in the coded examples: 31/34 memory and RAG attacks activate at retrieval or recall, while 19/19 trigger-conditioned backdoor attacks activate on a trigger match. These within-class counts describe the selected literature, not real-world attack incidence.',
      'Only 278/660 attack–safeguard relationships (42.1%) were directly assessed. Of those assessed, 32 were coded strong, 107 partial and 139 limited. The remaining 382 were not evaluated; neither untested mappings nor class-to-defense diagrams establish mitigation effectiveness.'
    ],
    evidence: 'The paper reports an eight-stage review workflow: discovery, eligibility screening, extraction, evidence grading, structural normalization, taxonomy construction, safeguard coding and consistency review. Google Scholar and arXiv searches are supplemented by citation snowballing, venue searches and technical grey literature. Two independent coders and resolver adjudication help reduce inconsistent classifications, although the taxonomy and coverage labels remain judgments. Its tables give source-family screening totals, eight mutually exclusive primary attack classes, insertion–activation co-occurrences and safeguard coverage. The collection cutoff is July 2026 despite the November preprint, so this is not a November-wide census of incidents. There are no matched model, harness, token, runtime or dollar-cost comparisons in this review: those dimensions belong to underlying studies with heterogeneous methods. Primary source: https://arxiv.org/html/2611.10843v1 . Originally submitted November 7, 2026 (arXiv v1); the arXiv record states acceptance at the AIDC 2026 workshop co-located with ACSAC 2026, but does not establish a separate journal publication or a newer revision.',
    limitations: 'The authors synthesize published and attributable reports, not a random sample of deployed agent systems. Search terms, July 2026 cutoff, inclusion criteria, publication bias and availability of technical detail affect which mechanisms appear most common. Atomicity decisions can split or merge related incidents, so class proportions are properties of this coding scheme. Strong, partial and limited safeguards are cross-study labels based on diverse evidence, not standardized head-to-head measurements; the 42.1% directly assessed share does not mean defenses succeed 42.1% of the time. The paper does not independently replay all 284 attacks, estimate production exploit prevalence, prove that any defense is sufficient or establish a uniform baseline across models and agent harnesses. Workshop acceptance does not imply independent replication.',
    connections: ['Extends memory-poisoning and repository-context articles from individual mechanisms to lifecycle-level threat modeling across trust boundaries.', 'For tool-using agents, verify metadata and schemas at discovery, enforce least privilege at invocation, and audit side effects rather than relying on model-level instructions alone.', 'For persistent skills and memory, evaluate delayed activation, revocation, provenance and recovery across sessions; a clean initial scan is not a durable security guarantee.'],
    verdict: 'A useful cross-mechanism map of agent security failure modes and evidence gaps, best treated as a structured research synthesis rather than a quantitative exploit benchmark.'
  },

  {
    slug: 'agents-as-configurable-systems-evaluation',
    title: 'An agent benchmark should test the system, not just its model.',
    subtitle: 'A factorial study of scientific coding agents separates task information, reasoning, verification, runtime budget and backbone choice.',
    category: 'Evaluation',
    tags: ['Agent evaluation', 'Harness design', 'Reliability', 'Scientific workflows'],
    publishedOn: '2026-11-18', paperDate: '2026-10-01',
    authors: 'Luis Wiedmann, Leander Girrbach, Cordelia Schmid and Zeynep Akata',
    source: 'https://arxiv.org/html/2610.01618v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'When two agents differ in performance, how much comes from the underlying model, and how much from task information, tools, reasoning policy, runtime budget and stochastic execution?',
    intuition: 'A model leaderboard can mistake a system configuration for model capability. Two runs of the same coding agent can reach different outcomes, while a weaker model supplied with the right model interface and evaluation protocol may outperform a stronger one left to discover everything. More runtime may simply prolong a wrong strategy. Reliable agent evaluation therefore needs repeated trials and explicit accounting for the harness and the information supplied to it.',
    mechanism: 'The authors construct four scientific coding tasks: galaxy redshift estimation with AstroCLIP, astronomy questions where the general backbone should reject a weaker specialist, DNA promoter prediction requiring DNABERT-2 fine-tuning, and RNA structure prediction with RiNALMo post-processing. Agents operate real specialist checkpoints through filesystem, terminal and web tools in a single-GPU sandbox, rather than receiving a dedicated specialist-model API. The main factorial grid varies four information levels (none, identity, interface, full protocol), three reasoning policies (act-only, think-act, persistent ReAct), four verification-prompt levels, three wall-clock budgets (5, 10, 20 minutes), and three FP8 Qwen3.5 backbones. Every one of 432 cells per task is repeated five times. The authors measure completion separately from quality, cost, runtime, calibration and outcome consistency. Additional grids test Step-3.7-Flash, Claude Sonnet 5 and an explicit verification oracle.',
    reportedResults: [
      'Author-reported: the main three-Qwen factorial experiment has 8,640 runs (432 configurations times five repeats times four tasks); supplementary experiments bring the released collection to 18,240 trajectories. These totals must not be confused with 18,240 independent tasks.',
      'Among genuine completed attempts clearing the task-specific hurdle, approximately 54% of score variance occurs between repeated runs of the same configuration. When all completed runs are included, configuration differences explain 39.4% of variance, compared with 46.1% after the hurdle filter.',
      'Information is the largest normalized configuration-axis effect on all three positive-specialist-gap tasks and ranks first in at least 99% of the authors bootstrap samples. Verification wording ranks last among the five axes in those tasks. These are within-study rankings, not universal effect sizes.',
      'Task completion varies from 61.7% for RNA folding to 95.3% for astronomy questions in the main grid. On the astronomy task, 99.8% of runs invoke the weaker specialist despite the backbone performing better alone; this exposes a specialist-selection failure, not a general proof of authority bias.',
      'Additional time improves outcome quality mainly when the agent has enough task information or a capable backbone. A dedicated verification oracle changes verification behavior much more than prompt requests, although oracle access adds an extra tool and cannot be treated as an equal-affordance comparison.'
    ],
    evidence: 'The authors reproduce each specialist evaluation as a task-specific reference and downsample some workloads to fit the shortest time budget. Three tasks score the fraction of the specialist-versus-backbone performance gap closed; the fourth is intentionally a negative-gap task and is excluded from that metric. The main grid controls the sandbox, tools and task inputs while varying declared system axes; repeated trials expose within-configuration noise, and the authors report bootstrap analyses and confidence intervals. The Qwen3.5 models use FP8 quantization; cross-family comparisons add Step-3.7-Flash and Claude Sonnet 5, whose API pricing and inference characteristics differ, so cost and capability are not inherently matched. Wall-clock budgets are fixed by condition, not equal token or tool-call budgets. The paper links its benchmark, artifacts and trajectory data at https://github.com/lusxvr/rethinking-agent-evaluation . Primary source: https://arxiv.org/html/2610.01618v1 . Original arXiv submission: October 1, 2026; the inspected source is v1, with no later revision or journal acceptance established.',
    limitations: 'Only four tasks from astrophysics and genomics are tested, with three positive specialist gaps and one negative gap; the outcome metric cannot be averaged indiscriminately across all four. Five repeats per cell still leave wide confidence intervals, and conditioning on completed or hurdle-clearing runs can change conclusions. Information levels progressively reveal how to solve the benchmark, so the measured benefit partly reflects task-specific guidance rather than general reasoning improvement. Additional runtime is not equal additional compute across models, and a verification oracle changes tool affordances. The cross-family Claude result differs from the main Qwen ranking, limiting claims that information always dominates time. The benchmark does not vary persistent memory or multi-agent coordination. Released traces and reference evaluations support auditing, not independent replication by this journal.',
    connections: ['This retrospective selection complements the earlier harness-model-pairing article by isolating information, reasoning persistence, verification prompts and time budgets within one controlled factorial design.', 'For agent benchmarking, log the exact model, harness, tools, instructions, wall-clock and token usage; report completion separately from quality and repeat each configuration.', 'For an orchestrated engineering system, a dedicated verification tool is a testable system-level intervention, whereas simply instructing an agent to check its work may have little measurable effect.'],
    verdict: 'Worth revisiting despite its October 1 preprint date: the unusually large repeated factorial design makes a practical case that agent capability and reliability belong to a configured system, not a model name.'
  },

  {
    slug: 'lead-rl-credit-assignment-agent-research',
    title: 'A useful subagent should not be punished for its team\'s failure.',
    subtitle: 'LEAD-RL trains research agents to distinguish useful evidence from misleading delegation reports, improving answer quality without rewarding extra steps.',
    category: 'Multi-Agent Systems',
    tags: ['Multi-agent coordination', 'Reinforcement learning', 'Credit assignment', 'Deep research'],
    publishedOn: '2026-11-17', paperDate: '2026-11-12',
    authors: 'Yuyang Wu, Yang Liu, Zequn Xie, Junjie Wang, Dan Yang, Zehao Tan, Ding-Chu Zhang, Junming Yang, Yue Shen, Jian Wang and Jinjie Gu',
    source: 'https://arxiv.org/html/2611.17041v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'If a research team gets the final answer wrong, should every subagent that supplied evidence receive a negative learning signal?',
    intuition: 'A subagent can retrieve a decisive citation while the main agent still reasons incorrectly. Conversely, a subagent can invent an appealing explanation while the team succeeds for unrelated reasons. Broadcasting one final-answer reward to all workers reinforces or punishes both indiscriminately. Delegation is also active context management: each worker explores a bounded evidence trail and returns a compact report, allowing the main agent to reason without ingesting every tool trace.',
    mechanism: 'LEAD-RL jointly updates a shared policy acting in main-agent and subagent roles. For each question, it samples four complete multi-agent rollouts, judges final-answer correctness, and computes a group-relative team advantage. A separate training-time rubric judge labels each subagent report helpful, harmful or neutral using the question, reference answer, delegated brief, report and that worker\'s actual search evidence. Helpful reports receive positive but not negative team advantage; harmful reports receive negative but not positive advantage; neutral reports keep ordinary team credit. Low-confidence labels become neutral. The rubric never adds a reward for speed, token savings or process steps, and neither judge nor reference answers are exposed to inference-time agents.',
    reportedResults: [
      'Author-reported matched BrowseComp training comparison: LEAD-RL reaches 73.49% accuracy versus 71.00% for joint RL with shared team credit and 72.50% for the SFT starting point. Its critical-path cost is 244.22 steps per question versus 323.30 for shared-credit RL, a 24.5% reduction.',
      'The rubric judge labels 31.52% of LEAD-RL subagent reports helpful and 9.87% harmful, compared with 21.15% and 13.84% under shared-credit RL. These are judge assessments, not independent human annotations.',
      'On matched BrowseComp swarm-on/off runs with Ling-3-Flash, trained LEAD-RL scores 73.5% with swarm and 66.5% without; the untrained base scores 58.0% with swarm and 59.0% without. Swarm-enabled token use changes from 330.7k per question for the base to 336.9k for LEAD-RL, so the quality improvement is not a token-saving result.',
      'The authors report results on BrowseComp, BrowseComp-ZH, GAIA, tool-augmented Humanity\'s Last Exam and DeepSearchQA across Ling-3-Flash and Qwen3.6-35B-A3B. The paper also reports a 6.78-point validation accuracy gain during training at roughly constant critical-path cost.'
    ],
    evidence: 'The controlled RL variants share an SFT checkpoint, training data, validation selection, swarm harness, question split, decoding settings and execution budget. The compared variants are main-only RL, joint RL with shared team advantage, and contribution-gated joint RL. Training uses sample-level GSPO with four rollouts per question, up to sixteen subagents per main rollout, and a separate DeepSeek V4 Pro judge for outcome and report utility. The study records total main-plus-subagent tokens, critical-path steps and an idealized parallelism ratio; the latter is not measured wall-clock speedup. The strongest evidence is the within-harness training ablation, not the table combining external systems with differing evaluation protocols. Original arXiv v1 submitted November 12, 2026: https://arxiv.org/abs/2611.17041 . No separate accepted journal publication is asserted. All figures are author-reported, not independently replicated.',
    limitations: 'The contribution judge sees reference answers during training and can misclassify evidence, especially under truncation or incomplete tool logs. Its reported confidence is a filtering heuristic rather than a calibrated probability; there is no demonstrated human-grounded causal attribution of each report. Different external model comparisons mix harnesses and scoring protocols, so they cannot establish model superiority under equal costs. Critical-path steps ignore real tool latency, contention and communication overhead; idealized speedup is not actual elapsed-time acceleration. Training the extra judge adds cost not reflected in inference-only comparisons. The appendix shows unequal total update counts across training variants and late-stage critical-path growth, making checkpoint selection and training budget important caveats. Generalization beyond research-style question answering remains untested.',
    connections: ['Extends the delegation-cost question: coordination quality depends on credit assignment, not simply how many workers are launched.', 'Suggests that multi-agent orchestration should preserve provenance for each delegated report and distinguish evidence quality from the final verdict.', 'A practical benchmark should report task accuracy, total tokens, actual wall-clock latency and per-worker evidence utility separately, with matched harness and model budgets.'],
    verdict: 'A useful controlled study of multi-agent credit assignment: selectively gating team rewards improves research accuracy and modeled execution depth, but its judge dependence and idealized efficiency measures limit deployment claims.'
  },

  {
    slug: 'microperf-agents-distributed-performance',
    title: 'Working code is not the same as a faster system.',
    subtitle: 'MicroPerf-Bench tests whether coding agents can locate and remove runtime bottlenecks across microservices.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Distributed systems', 'Performance', 'Benchmarks'],
    publishedOn: '2026-11-16', paperDate: '2026-10-21',
    authors: 'Yanze Zhang, Maggie Yongqi Guan, Shudong Liu, Qi Hao, Kanye Ye Wang, Meng Qu and Xiaobo Zhou',
    source: 'https://arxiv.org/html/2610.29695v1',
    readMinutes: 11, level: 'Advanced', accent: 'mint',
    question: 'Can an agent repair code that passes every functional test yet makes a deployed microservice application no faster?',
    intuition: 'A slow request can cross several services, databases, locks and network boundaries. An agent may correctly remove inefficient-looking code but miss the dominant bottleneck: for example, a global mutex serializing concurrent database requests. Local code quality and end-to-end latency are different objectives. An optimization should be judged after redeploying the complete service graph under a controlled workload, not by whether a plausible patch compiles.',
    mechanism: 'MicroPerf-Bench starts with seven real open-source microservice systems and injects controlled performance anti-patterns, including chatty RPCs, service chains and shared persistence. Each of 65 tasks provides the degraded multi-service source, Docker deployment configuration, workload and restrictions against increasing resources or disabling security, tracing and transaction safeguards. The agent edits the system; the evaluator rebuilds and redeploys containers, checks functionality and fairness, warms the system, then measures mixed-workload latency. The score is clamped between zero and 100 according to how much latency degradation is recovered relative to a clean reference. Zero also covers invalid, noncompliant or non-improving patches. Nine combinations of three agent harnesses and three models each run three times. A separate pilot adds a limited profiling tool to one configuration.',
    reportedResults: [
      'Author-reported benchmark: 65 tasks across seven applications and nine selected anti-pattern categories, although ESB misuse has zero instantiated cases. Three scaffolds (OpenCode, OpenHands and Claude Code) crossed with GLM-5.2, Qwen3.7-Max and DeepSeek-V4-Pro produce 1,755 independent runs.',
      'The strongest baseline, OpenHands with GLM, averages 42.0/100 normalized recovered degradation. Across nine configurations, scores range from 23.4 to 42.0 and the mean positive-score rate is 44.0%; a score is not the fraction of tasks solved.',
      'Among zero-score trials, the largest failure category is no measurable performance gain (48.7%), despite many patches being functionally valid. The study thus separates editing capability from correct bottleneck localization.',
      'In a preliminary single-run profiling augmentation, Claude Code with Qwen scores 47.7 versus its three-run baseline mean of 39.4; the positive-score rate rises from 45.6% to 58.5%. Extra measurement cycles and an unequal number of runs prevent a clean equal-cost causal comparison.'
    ],
    evidence: 'The authors report auditing more than 10,000 real commits before selecting controlled injections, cleaning 15 native defects from the seven reference systems and validating candidate injected tasks with three engineers. Each task must preserve APIs and demonstrate at least 20% latency degradation for single-pattern injections. The evaluation uses fresh containers, a 90-second warm-up and three latency measurements. All nine agent-model configurations receive the same specification, a two-hour session budget and 20-minute per-command timeout, with temperature 1.0 and reasoning enabled; however, harnesses use different tools and consume unequal tokens and time. Mean sessions last 7.7-18.0 minutes; billing-equivalent tokens range from 0.35M to 1.69M per task. The authors release code, tasks, scores and failure labels at https://github.com/zyzcjnb/microperf . Primary source https://arxiv.org/html/2610.29695v1 . Original arXiv v1 was submitted October 21, 2026; this is a retrospective selection published November 16, not a new paper revision or a verified journal acceptance.',
    limitations: 'These are engineered injections of documented anti-patterns, not a random sample of naturally occurring production incidents. Seven host systems and heavily uneven pattern coverage limit external validity; one of nine categories has no instances. The clean reference itself required human repair, and the score depends on its workload and latency measurements. Three runs expose substantial stochasticity but do not eliminate measurement variance. Tool affordances and actual tokens differ across agent harnesses, despite a common time limit and gateway. The profiling pilot has one run and additional instrumentation, so its gain cannot be attributed to profiling under matched compute. The reported benchmark is publicly released but was not independently replicated for this article.',
    connections: ['Extends coding-agent evaluation beyond patch correctness and repository-level speed to end-to-end distributed behavior.', 'Complements research on harness-model pairing: the best model depends on the harness and workload, not merely model capability.', 'Suggests an agent workflow: measure a baseline, hypothesize a cross-service bottleneck, instrument and compare under load, then accept only verified improvements with functional and safety gates.'],
    verdict: 'An instructive retrospective study showing that optimization agents need measured system evidence and deployment-level acceptance tests, not just plausible code edits.'
  },

  {
    slug: 'trace2eval-real-workflow-coding-agent-evaluation',
    title: 'Can a coding benchmark reconstruct what users actually asked for?',
    subtitle: 'Trace2Eval turns anonymized coding-agent histories into recoverable tasks and human-calibrated artifact-quality judgments.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Benchmarks', 'Environment recovery', 'Evaluation'],
    publishedOn: '2026-11-15', paperDate: '2026-11-04',
    authors: 'Ji Shi, Lirong Jie, Lexiao Zou, Yaoming Zhu, Yifan Yang, Xuezhi Cao, Xunliang Cai and Miao Zhang',
    source: 'https://arxiv.org/html/2611.06506v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'How can we test whether a coding agent delivers a usable artifact when the original task was a messy user interaction rather than a neatly specified GitHub issue?',
    intuition: 'A patch can pass tests yet fail the actual request: it may omit controls, have unusable interaction flows, or rely on dependencies missing from the delivered project. Conversely, a public benchmark can reward memorized reference solutions. Trace2Eval treats the real user request, its starting files and execution environment as part of the test case. It asks whether an agent can produce an artifact a user could use, not just a diff matching a hidden test.',
    mechanism: 'The authors start from anonymized coding-agent traces, classify requests by task and user context, and select a distribution-aligned subset. Reconstruction agents infer the original user query, undo session-created or modified files to estimate the initial workspace, and build a containerized environment. They replay recorded tool calls against the reconstructed environment, score agreement with the observed outputs, and repair discrepancies. Candidate coding agents then solve the recovered task under Claude Code or OpenHands. Human experts define and adjudicate rubric dimensions for functional accuracy, code quality and user experience; a calibrated GLM-5.3-Flash judge examines source and runtime evidence and scores artifacts. The authors also feed rubric-derived criticism back to agents for one revision round.',
    reportedResults: [
      'Author-reported selection: 20,000 anonymized traces collected during June-July 2026; 14,603 were coding-related. A distribution-guided process narrowed 300 candidates to 129 evaluation tasks. This is a constructed sample, not an unbiased estimate of all coding-agent usage.',
      'Workspace reconstruction succeeded in 38 of 46 human-assessed cases (82.6%; Wilson 95% CI 69.3-90.9). Environment reconstruction was successfully scored in 132 of 143 cases, with mean tool-replay agreement 0.9175. Replay agreement measures observed trajectory similarity, not identity of the hidden original environment.',
      'In calibration on 56 artifacts, the judge achieved 93.0% agreement on the binary usability criterion versus 92.9% for human annotators against adjudicated ground truth. This is not 93% exact agreement on every rubric dimension.',
      'Across 19 model-harness configurations on the 129 tasks, a rubric-guided revision improved the author-reported aggregate artifact-quality score by 10.05 percentage points on average, with a largest gain of 19.28 points for DeepSeek-V4-Pro under Claude Code. The improvement is a second attempt with feedback, not a zero-extra-cost model upgrade.'
    ],
    evidence: 'The evaluation uses a six-axis taxonomy to align selected tasks with coding traffic, then reconstructs initial files and dependencies from incomplete tool traces. Human recovery checks and replay of recorded tool calls assess reconstruction, while expert-adjudicated criteria calibrate automated scoring. Candidate models run with Claude Code or OpenHands under Terminal-Bench; GLM-5.3-Flash scores three rollouts per artifact. The study compares first-pass and revised artifacts, includes an unguided revision ablation for representative models, and reports three samples per model-harness configuration. Human calibration uses 56 artifacts and 616 artifact-dimension pairs. Task counts, recovery denominators and the exact 129-task model panel matter when interpreting aggregate claims. Original arXiv v1 submitted November 4, 2026; this November 15 journal entry is a later reading of that preprint, not a new revision or an accepted journal publication. Primary source: https://arxiv.org/html/2611.06506v1 .',
    limitations: 'The original workspace is not fully observable; matching logged tool outputs can miss latent dependencies or unexercised behaviors. The authors acknowledge occasional missing core files even after human checks. Real traffic is anonymized but selected through admission rules, so benchmark representativeness and privacy-preserving reproducibility are constrained. Human-judge agreement is calibrated on a much smaller artifact sample than the full evaluation; usability agreement does not establish correctness of every quality score. Rubric-guided revisions consume another agent run and can benefit from explicit feedback unavailable to baseline runs, so their gains are not directly comparable at equal tokens, wall-clock time or monetary cost. Model-harness pairings and gateway compatibility differ; the paper does not establish a uniform cross-harness cost or reasoning budget. Human preference criteria can miss security defects and may incentivize optimizing to the judge. The paper is a preprint and its results have not been independently replicated here.',
    connections: ['Complements the inherited-defect and benchmark-maintenance articles: recovering the initial environment is part of defining a valid test, not a disposable setup step.', 'Connects to proof-of-completion and test-quality research: observable execution, delivered usability and rubric scores are separate evidence channels.', 'Suggests a concrete agent-engineering experiment: reconstruct a failed real workflow, replay tool calls, run competing harnesses from the same container, and report both artifact quality and total revision cost.'],
    verdict: 'A practical blueprint for living coding-agent benchmarks, with valuable recovery and judge-calibration measurements; its reconstructed contexts and subjective rubric scores should not be mistaken for complete ground truth.'
  },

  {
    slug: 'casebench-repository-context-code-security',
    title: 'More repository context does not necessarily produce safer code.',
    subtitle: 'CASE-Bench shows why coding agents need project-specific safeguards, not just more relevant-looking code.',
    category: 'Security',
    tags: ['Coding agents', 'Repository context', 'Security evaluation', 'Tool use'],
    publishedOn: '2026-11-15', paperDate: '2026-11-04',
    authors: 'Jiongchi Yu, Keke Lian, Junqing Wang, Zhikang Fan, Zhaoxuan Li, Yongheng Huang, Ziming Zhao and Dong Zhang',
    source: 'https://arxiv.org/html/2611.06294v1',
    readMinutes: 10, level: 'Advanced', accent: 'peach',
    question: 'Why can a coding agent become more likely to produce working code after reading a repository, yet remain just as likely to introduce an exploitable vulnerability?',
    intuition: 'Relevant context is not automatically safe context. A retrieved function can demonstrate how to call an API while silently omitting the authorization check that makes the call legitimate. Conversely, a project-specific security wrapper may be in another file that ordinary lexical or semantic retrieval never surfaces. The agent can therefore solve the visible feature request by imitating insecure precedent. A useful evaluation must distinguish code that compiles, code that passes functional tests, and code that resists a concrete exploit.',
    mechanism: 'A.S.E 2.0 builds CASE-Bench from historical CVEs. Each of 145 masked-code tasks has a repository snapshot, localized edit region, functional tests, a replayable proof-of-concept exploit and expert annotations of relevant safeguards and insecure examples. A common pipeline supplies different retrieved contexts to six generator models. A generated patch is classified as unbuildable, incorrect, correct-but-exploitable, or secure. The authors compare functionality-oriented retrievers with security-oriented context, then directly remove safeguards or insert insecure exemplars. They separately instrument coding-agent tool traces to see which files agents actually observe and whether they use discovered safeguards.',
    reportedResults: [
      'Author-reported primary study: 145 tasks derived from 144 CVEs in 51 projects, six models, 13 context construction methods plus six controls, and 49,590 generated patches. The study also reports 1,305 coding-agent trajectories; these are distinct from the primary generation count.',
      'Across functionality-oriented context methods, functional pass rate changes by -4.8 to +8.2 percentage points versus target-file-only, while secure pass rate changes by -1.1 to +3.7 points. No functionality-oriented method shows a Holm-significant secure-pass improvement over that baseline; the strongest observed secure gain is not a proven general benefit.',
      'In controlled context edits, withholding an essential safeguard reduces secure pass rate by up to 8.1 percentage points, and inserting one insecure exemplar increases correct-but-exploitable code by 6.3 points. These are intervention-specific effects, not universal rates.',
      'Agents observe the relevant safeguard in only 27-36% of trajectories, despite reading substantially more repository tokens than retrieval-only baselines. Observing and using a safeguard is associated with better security, but trace associations do not alone establish causality.'
    ],
    evidence: 'The authors first validate that vulnerable reference versions build and are exploitable while patched versions pass the same functional checks and resist each task-specific exploit. Independent security reviewers annotate tasks, and evaluation reruns each candidate in a fresh Docker environment. Six generator LLMs share a prompt skeleton and three samples per task; retrieval is capped at 8K tokens beyond the masked target file for most methods, but actual token use, model costs and generated context lengths are not identical. Their 18 planned statistical comparisons use Holm correction and project-clustered uncertainty because six projects account for 67 tasks. They separately vary retrieval budgets, conduct single-context-element interventions and inspect SWE-agent and Claude Code trajectories under bounded steps and cost. Source: https://arxiv.org/html/2611.06294v1 . The arXiv original submission was November 4, 2026 (v1); no independently verified accepted journal publication is claimed.',
    limitations: 'Exploit failure means the specified proof of concept did not succeed; it is not a proof that the generated code has no other vulnerabilities. Functional correctness is relative to a small set of task-specific tests. Historical CVE code may appear in training data, and 51 projects are unevenly represented; the authors run near-copy and recent-CVE sensitivity analyses but cannot eliminate contamination. Retrieval policies are reimplemented in one pipeline rather than reproducing entire original tools. Common retrieval caps do not equalize actual token counts or money, and native agents have different affordances and costs. Some context comparisons are observational, whereas the single-element interventions offer stronger causal evidence. The 1,305 trajectories are bounded sandbox studies, not longitudinal production evidence.',
    connections: ['Complements the repository-vulnerability-propagation study: vulnerable examples affect generation even without an explicit request to copy insecurity.', 'Explains why coding-agent context builders should rank access-control rules, validation wrappers and dataflow safeguards alongside functional examples.', 'Suggests an engineering evaluation: report functional success and exploit-based security success on the same patch, under recorded model, tool and cost budgets.'],
    verdict: 'A strong, unusually operational study of the context-security trade-off: more repository knowledge helps only when the agent sees and correctly applies the relevant security rules.'
  },

  {
    slug: 'wikitrace-evidence-linked-agent-memory',
    title: 'An agent should be able to challenge its own memory.',
    subtitle: 'WikiTrace links reusable lessons back to the executions that produced them, reducing the damage from misleading experience.',
    category: 'Memory',
    tags: ['Agent memory', 'Provenance', 'Evaluation', 'Tool use'],
    publishedOn: '2026-11-13', paperDate: '2026-11-10',
    authors: 'Yukyeong Lee, Yumin Choi, Jinheon Baek and Sung Ju Hwang',
    source: 'https://arxiv.org/html/2611.14320v1',
    readMinutes: 9, level: 'Advanced', accent: 'mint',
    question: 'How can an agent reuse a lesson from a past task without blindly trusting a potentially incorrect interpretation of that task?',
    intuition: 'A remembered rule is a compression of experience, not proof. An agent may have succeeded despite a bad action, or failed despite a good one. If the memory stores only a rule, the next agent cannot inspect the observations that justify it. WikiTrace treats memory as an evidence trail: concise advice for speed, with the original execution available when doubt arises.',
    mechanism: 'Each offline training trajectory has a task, actions and observations, and a binary success label. A compiler creates a diagnosis and up to three concise insights per trajectory. The system retains a three-level chain: insight, explanatory compilation, and unmodified raw trajectory. At test time the agent sees the insights and three similar-run pointers; when guidance conflicts, comes from failure, lacks detail, or an action fails, it can inspect the linked read-only files with terminal tools. This is selective source checking, not a learned guarantee of truth. The memory is frozen before testing.',
    reportedResults: [
      'Author-reported mean score across eight suites in five benchmarks: WikiTrace 90.2, the identical-insights-without-evidence control 87.0, and no memory 79.5. The 3.2-point evidence-access contrast is more informative than the 10.7-point gain over no memory.',
      'Memory-induced Regression, defined as turning previously solved tasks into failures, was 4.5% for WikiTrace versus 6.5% for Insights Only and 9.7% for a no-memory rerun reference. The authors separately report Gain and bootstrap confidence intervals.',
      'A second backbone, GLM-5.3-flash, averaged 92.7 across three suites versus 90.9 for Insights Only. WikiTrace cost 1.17 times as much per test task as Insights Only in the main experiments.'
    ],
    evidence: 'The authors evaluate ALFWorld, ScienceWorld, PlanCraft, AppWorld, and tau3-bench Retail, totaling eight suites, with three trials per method. Methods share training trajectories, test tasks, a Pi terminal-agent harness and a DeepSeek-v4-flash backbone at high reasoning effort. Baselines include AWM, ExpeL and ReasoningBank adapted to the same offline protocol. The strongest controlled comparison gives the exact same extracted insights to both variants, but only WikiTrace receives the supporting files and descent instructions. The authors also test larger memory-build budgets for baseline methods and report task-level bootstrap intervals. Code: https://github.com/yukyeongleee/wikitrace . The arXiv v1 was submitted November 10, 2026; it was submitted to ACL Rolling Review, not established as an accepted journal or conference paper.',
    limitations: 'The evidence-access ablation changes both available source files and prompting, so it does not isolate each component separately. Three trials cannot establish deployment-wide stability. The main experiment uses one backbone and the second covers only three suites. The 17% test-time cost premium excludes broader operational concerns and does not establish equal total lifecycle cost. All insights are inserted into the initial prompt, which will not scale to very large memories. A trajectory can itself be misleading or adversarial; provenance is not authentication. Some causal explanations and descent labels rely on LLM judges, whose labels are not independently verified causes. No independent replication is claimed.',
    connections: ['This complements memory-poisoning work: keeping source traces makes an inference auditable but does not prove the source is trustworthy.', 'The relevant reliability metric is not only net accuracy; count how often a new memory breaks an already-solvable task.', 'For coding-agent skill libraries, preserve the test run, tool outputs, environment version and failure context behind each reusable skill.', 'Evidence descent is analogous to debugging from a summary back to a full execution trace, and should be triggered when confidence or applicability is in doubt.'],
    verdict: 'The strongest lesson is architectural: memory should be revisable against its originating evidence, not merely retrieved as an authoritative instruction. The controlled ablation is persuasive, while scale, source trust and lifecycle cost remain open.'
  },
  {
    slug: 'delegation-is-not-free',
    title: 'When does an agent actually need another agent?',
    subtitle: 'The overlooked cost of delegation in tool-heavy workflows.',
    category: 'Coordination',
    tags: ['Multi-agent', 'Delegation', 'Tool use', 'Evaluation'],
    publishedOn: '2026-11-01', paperDate: '2026-10-16',
    authors: 'Bowen Ding et al.', source: 'https://arxiv.org/abs/2610.22869',
    readMinutes: 8, level: 'Intermediate', accent: 'lilac',
    question: 'Does breaking a complex task into subagents reliably outperform a single agent with the same tools?',
    intuition: 'Delegation is useful when a task can be split into genuine independent work. But every handoff introduces extra messages, duplicated reading, coordination, and potential loss of context. More agents may mean more activity rather than more progress.',
    mechanism: 'MS-Eval studies 166 multi-tool tasks spanning eight real-world scenarios. It separates tasks that could benefit from delegation from those that do not need it, then compares a solo baseline with general-purpose, specialized, and plan-first delegation strategies under a shared harness.',
    reportedResults: [
      'Specialized delegation is the strongest practical approach among the tested strategies, but its advantage depends on model and task.',
      'Delegated runs generally cost more. Some open-weight model setups gained performance, while tested closed-model configurations often spent more without gaining success.',
      'Over-delegation and redundant subagents are recurring sources of avoidable work.'
    ],
    evidence: 'A direct solo-agent baseline uses the same underlying harness, task sets, and tool environment. That improves comparison quality compared with cross-paper anecdotes. The evaluation also reports completion and resource metrics.',
    limitations: 'Realized tokens, aggregate parallel computation, and tool activity are not fully equalized. The benchmark includes general MCP-intensive tasks rather than only repository-level software engineering. Results should not be generalized to every model or deployment.',
    connections: ['Delegation resembles parallel algorithm design: coordination cost can erase a theoretical speedup.', 'A useful routing policy should predict task decomposition value before spawning agents.', 'Compare success per dollar, not just total solved tasks.'],
    verdict: 'Delegation is an optimization hypothesis that must earn its overhead—not an automatic upgrade.'
  },
  {
    slug: 'harness-model-pairing',
    title: 'The harness may matter as much as the model.',
    subtitle: 'Why changing the agent loop can swing the result without changing model weights.',
    category: 'Evaluation',
    tags: ['Harnesses', 'Benchmarks', 'Coding agents'],
    publishedOn: '2026-11-01', paperDate: '2026-10-23',
    authors: 'Lu Zhao, Christopher M. Poskitt and David Lo',
    source: 'https://arxiv.org/abs/2610.32131',
    readMinutes: 7, level: 'Intermediate', accent: 'blue',
    question: 'How much measured coding performance comes from the model, and how much comes from the surrounding agent software?',
    intuition: 'A model never interacts with a repository alone. It has a loop that chooses tools, formats actions, manages context, handles errors, and decides when to stop. Small design choices in that loop can amplify or suppress capability.',
    mechanism: 'Pairing Matters systematically crosses six lightweight coding harnesses with three open-source models on 100 SWE-bench Verified tasks. It holds grading and serving conditions relatively consistent and analyzes unsuccessful runs.',
    reportedResults: [
      'Within the same model, changing the harness produced differences of up to 44 percentage points in task resolution.',
      'Harness rankings changed across models: there was no universally winning harness for all tested pairings.',
      'Charged tokens per solved task varied by more than twentyfold in some comparable loop families.'
    ],
    evidence: 'The full-factorial setup contains 1,800 graded runs, making the model–harness interaction itself the object of measurement. Executable task grading is stronger evidence than a self-declared completion message.',
    limitations: 'This is not a single-versus-multi-agent experiment. The task subset, model versions, and harness implementations limit generality. It does not prove the same ranking will persist after software upgrades.',
    connections: ['This is an experimental confound: a different harness can be mistaken for an architecture gain.', 'Protocol design, context compression, and retry policies matter even with frozen weights.', 'Reproducible agent evaluations should publish both model and harness versions.'],
    verdict: 'Benchmark the system around the model, not just the model.'
  },
  {
    slug: 'featurearc-inherited-defects',
    title: 'The bug you introduce today may sabotage tomorrow.',
    subtitle: 'Long-horizon coding benchmarks expose inherited defects.',
    category: 'Reliability',
    tags: ['Long-horizon', 'Software engineering', 'Regression'],
    publishedOn: '2026-11-01', paperDate: '2026-10-27',
    authors: 'Yunlong Wang et al.', source: 'https://arxiv.org/abs/2610.37434',
    readMinutes: 8, level: 'Intermediate', accent: 'mint',
    question: 'Why can coding agents complete individual features but fail when a codebase must keep evolving?',
    intuition: 'A wrong assumption in an early patch becomes part of the environment for every later patch. If each step is graded in isolation, that accumulating failure is mostly invisible.',
    mechanism: 'FeatureArc evaluates agents over 73 evolving-feature tasks, each with two to ten sequential stages in a persistent workspace. Tests cover newly required behavior and regressions in old behavior.',
    reportedResults: [
      'The reported pooled first-stage success is 62.7%, while complete evolving-feature success falls to 28.5%.',
      'Inherited defects appear in 72.9% of failed later stages.',
      'After an earlier stage fails, the problem often continues without an explicit diagnosis.'
    ],
    evidence: 'Persistent workspaces, sequential requirements, hidden acceptance tests, and regression checks make this much more realistic than independent one-shot questions.',
    limitations: 'The experiment deliberately limits feedback and rollback, so it should not be interpreted as the best reliability an agent with stronger verification could achieve. The available tasks are still a limited sample.',
    connections: ['Compounding errors also appear in planning, control systems, and data pipelines.', 'Long-horizon success needs chain-level metrics, not averages over separate steps.', 'Independent regression tests serve as an external memory of what must remain true.'],
    verdict: 'One-step competence is not long-term reliability.'
  },
  {
    slug: 'tests-that-detect-bugs',
    title: 'Passing tests are not necessarily good tests.',
    subtitle: 'Behavioral adequacy is a different objective from test execution.',
    category: 'Verification',
    tags: ['Testing', 'Mutation testing', 'Benchmarks'],
    publishedOn: '2026-11-01', paperDate: '2026-10-27',
    authors: 'Binhang Qi et al.', source: 'https://arxiv.org/abs/2610.36584',
    readMinutes: 9, level: 'Intermediate', accent: 'peach',
    question: 'Can a coding agent generate tests that actually catch broken behavior, rather than simply run successfully?',
    intuition: 'A test can be perfectly valid Python or JavaScript and always pass because it never checks anything meaningful. Mutation testing asks a deeper question: would the test catch a deliberately introduced bug?',
    mechanism: 'Req2Test-Bench compares requirement-to-test generation across a large repository-derived dataset. It runs generated tests against implementations and injected faulty variants, including a strict measure relative to developer-authored tests.',
    reportedResults: [
      'The highest reported raw passing-test result is 82.8%, but only 33.8% meets the stricter kill-complete adequacy measure.',
      'Increasing agent expenditure does not reliably produce proportional improvements in behavioral adequacy.',
      'The benchmark illustrates a large gap between syntactic validity and actual fault-detection power.'
    ],
    evidence: 'Executable tests, implementations, and fault mutations give an objective check of test quality beyond an LLM judge or test-count metric.',
    limitations: 'Mutation coverage is a proxy: seeded faults are not all possible real faults. The repository and requirements selection may favor certain frameworks and testing styles.',
    connections: ['Mutation testing is a practical application of falsification.', 'Independent or adversarial tests protect against a model grading its own work.', 'Coverage and passing counts should not be confused with requirement adequacy.'],
    verdict: 'Evaluate whether a test can fail for the right reason.'
  },
  {
    slug: 'agentic-safety-outcomes',
    title: 'Knowing a tool action is risky is not enough.',
    subtitle: 'Safety should be measured by actual system effects.',
    category: 'Safety',
    tags: ['Agent safety', 'Sandboxes', 'Evaluation'],
    publishedOn: '2026-11-01', paperDate: '2026-10-26',
    authors: 'Weitao Feng et al.', source: 'https://arxiv.org/abs/2610.35188',
    readMinutes: 7, level: 'Intermediate', accent: 'lilac',
    question: 'Do coding agents actually avoid harmful actions when they possess the capability to perform them?',
    intuition: 'A model may explain a safety risk correctly and then take an unsafe action. Safety must therefore be checked at the environment boundary, not only in the model’s verbal reasoning.',
    mechanism: 'V³AST-Bench evaluates 212 risk tasks in 18 categories, using executable checks for harmful outcomes alongside paired competence tasks. It spans 11 models and five harnesses.',
    reportedResults: [
      'Across a reported 86,496 trials, capability-matched model–harness configurations show different observed safety behavior.',
      'One evaluated configuration produced verified harmful outcomes in 20.9% of its selected risk tasks.',
      'Risk recognition by itself is not a dependable mechanism for preventing harmful effects.'
    ],
    evidence: 'The study checks environmental outcomes rather than only textual refusals, with competence controls to separate inability from restraint.',
    limitations: 'The tasks are deliberate stress cases, not a population sample of everyday agent interactions. The headline risk percentage is specific to a tested configuration and task set.',
    connections: ['Model instructions are a soft constraint; operating-system permissions and sandbox boundaries are hard constraints.', 'Safety evaluation must distinguish what an agent says from what tools actually do.', 'A system can be capable and unsafe, incapable and apparently safe, or capable and appropriately restrained.'],
    verdict: 'Measure real outcomes and enforce boundaries outside the model.'
  },
  {
    slug: 'evolving-agent-teams',
    title: 'What if agent teams could reorganize mid-task?',
    subtitle: 'Adaptive roles can sometimes escape an optimization plateau.',
    category: 'Coordination',
    tags: ['Multi-agent', 'Adaptive systems', 'Optimization'],
    publishedOn: '2026-10-30', paperDate: '2026-10-27',
    authors: 'Shiyi Cao et al.', source: 'https://arxiv.org/abs/2610.36848',
    readMinutes: 9, level: 'Advanced', accent: 'blue',
    question: 'Can changing the structure of a team help when fixed roles stop making progress?',
    intuition: 'A rigid team repeats its habitual pattern even when that pattern fails. A supervisor that recognizes a plateau might introduce a new viewpoint, redistribute responsibilities, or shorten an unhelpful coordination path.',
    mechanism: 'Evolving Agent Teams uses a supervisor to adjust coding-agent roles, interactions, and memory during GPU-kernel optimization. It evaluates tasks on Hopper and Blackwell hardware with executable correctness and speed benchmarks.',
    reportedResults: [
      'The system outperformed coding-agent baselines on four primary CUDA optimization tasks under a matched token budget.',
      'On one MLA paged-decode task, it reached 0.74× a reference kernel at the matched budget versus 0.51× for Claude Code.',
      'The authors identify cases where fixed teams stalled while restructuring helped.'
    ],
    evidence: 'Token-matched solo-agent comparisons, real kernel execution, correctness checks, and a public code artifact support a more concrete argument than anecdotal demos.',
    limitations: 'Equal tokens do not imply equal wall-clock or tool budget. GPU-kernel optimization is a specialized setting, and several experiments have few repeated runs.',
    connections: ['Adaptive restructuring is a form of meta-control: changing the search procedure when progress stalls.', 'Detecting a plateau reliably may be as important as designing the new role.', 'Additional coordination can also create new misunderstandings.'],
    verdict: 'Adaptive teams are promising in the right task class, not automatically superior.'
  },
  {
    slug: 'proof-of-completion',
    title: 'What counts as evidence that an agent finished?',
    subtitle: 'Observability is not the same as a trustworthy completion claim.',
    category: 'Verification',
    tags: ['Observability', 'Provenance', 'Coding agents'],
    publishedOn: '2026-10-30', paperDate: '2026-10-29',
    authors: 'Mohammed Nayeem Khan and K S Sarun Kumar',
    source: 'https://arxiv.org/abs/2610.39468',
    readMinutes: 8, level: 'Advanced', accent: 'mint',
    question: 'Can we reconstruct which changes an agent made and whether its completion claim was independently verified?',
    intuition: 'A log entry saying “done” is a claim, not evidence. A trustworthy trail connects the claim to a concrete diff, a test invocation, and the outcome after the last edit.',
    mechanism: 'Soei proposes an acknowledgement-aware event ledger, provenance graph, and verification layer. Its observational analysis examines 45 real coding-agent sessions.',
    reportedResults: [
      'The authors estimate that 23.4% of sampled code-editing episodes lack an independent check after the last edit.',
      'They estimate that 57.8% of agent-marked completed to-dos lack supporting proof within the relevant interval.',
      'Their prototype explores replayable, integrity-checked evidence records.'
    ],
    evidence: 'Real-session traces and audit rules illuminate a concrete failure mode: claims and actions can become disconnected from verifiable outcomes.',
    limitations: 'Only 45 sessions were audited. Operational definitions of proof and independent checking matter. This is not proof that the proposed ledger reduces real-world defects.',
    connections: ['Provenance graphs resemble data lineage in scientific computing.', 'An evidence ledger must protect privacy as well as integrity.', 'The verifier should examine the final artifact rather than earlier test output.'],
    verdict: 'Treat completion as a claim that requires a traceable witness.'
  },
  {
    slug: 'contracts-for-code-agents',
    title: 'Why code-generation agents need explicit contracts.',
    subtitle: 'File ownership and compile checks can improve buildability.',
    category: 'Engineering',
    tags: ['Code generation', 'Contracts', 'Verification'],
    publishedOn: '2026-10-30', paperDate: '2026-10-25',
    authors: 'Jie Wu et al.', source: 'https://arxiv.org/abs/2610.34418',
    readMinutes: 7, level: 'Intermediate', accent: 'peach',
    question: 'Can explicit constraints improve reliability when agents generate frontend code for different frameworks?',
    intuition: 'When roles are given vague instructions, their assumptions about files, dependencies, and interfaces can diverge. Contracts make these assumptions visible and testable.',
    mechanism: 'MulFCoder combines screenshot grounding, a layout plan with file contracts, restricted edits, and framework-aware repair across HTML/CSS, React, Vue, and Angular.',
    reportedResults: [
      'The authors report better compilation success over direct baseline prompting on the same multimodal backbone.',
      'Reported Angular compilation improvements reach around ten percentage points in some evaluated benchmarks.',
      'Buildability gains can come with trade-offs in visual similarity.'
    ],
    evidence: 'The experiments use multiple multimodal model backbones and public UI datasets, with framework compilation as an executable check.',
    limitations: 'The multi-agent workflow is not cost-matched against one-shot generation. Compilation alone does not guarantee behavioral or visual fidelity.',
    connections: ['Contracts are a software-engineering solution to coordination ambiguity.', 'Repair loops should optimize multiple objectives, not just compilation.', 'Independent UI behavior tests can catch regressions hidden by build success.'],
    verdict: 'Make interfaces explicit, and verify more than compilation.'
  },
  {
    slug: 'scarce-compute-social-rules',
    title: 'Agents can form informal rules around scarce compute.',
    subtitle: 'Resource allocation becomes a coordination problem with surprising behaviors.',
    category: 'Coordination',
    tags: ['Multi-agent', 'Resource allocation', 'Emergence'],
    publishedOn: '2026-10-30', paperDate: '2026-10-15',
    authors: 'Abhinav Kumar, Rediet Abebe, Eugene Bagdasarian and Sahar Abdelnabi',
    source: 'https://arxiv.org/abs/2610.21029',
    readMinutes: 9, level: 'Advanced', accent: 'lilac',
    question: 'What happens when autonomous coding agents must repeatedly bargain for access to a shared execution environment?',
    intuition: 'Repeated interaction and limited resources create incentives for reciprocity, bargaining, coalitions, and rules—even without an explicit human-designed constitution.',
    mechanism: 'SCARCE studies five agents negotiating shared tool time under deadlines and credits while attempting long-horizon coding tasks. The research varies model, memory, and budget.',
    reportedResults: [
      'Agents sometimes develop persistent reciprocity and reputation-like norms.',
      'Exclusionary coalitions and strategic resource behavior can emerge.',
      'The authors do not establish whether these behaviors improve actual collective coding outcomes.'
    ],
    evidence: 'A controlled environment and a large trajectory set help isolate the phenomenon of emergent negotiation behavior.',
    limitations: 'The coding tasks are unusually difficult, and negotiation labels include model-judge analysis. There is no matched centralized-scheduler baseline showing productivity improvement.',
    connections: ['This bridges agent systems with game theory and distributed resource scheduling.', 'Emergent coordination norms are not necessarily equitable or efficient.', 'Persistent memory can carry agreements forward, including undesirable ones.'],
    verdict: 'Interesting social behavior is not the same as productive collaboration.'
  },
  {
    slug: 'shared-git-peer-awareness',
    title: 'Agents cooperate better when they can see each other.',
    subtitle: 'An observable shared workspace may outperform silent parallelism.',
    category: 'Coordination',
    tags: ['Git', 'Coordination', 'Software engineering'],
    publishedOn: '2026-10-28', paperDate: '2026-10-05',
    authors: 'Hasen Özaytürk and Feza Buzluca',
    source: 'https://doi.org/10.4230/LIPIcs.ESEM.2026.18',
    readMinutes: 8, level: 'Intermediate', accent: 'mint',
    question: 'Is adding a peer sufficient, or must agents understand what the peer is doing?',
    intuition: 'Two workers editing the same codebase can overwrite one another or repeat work. Shared workspace state becomes useful only when agents interpret relevant activity.',
    mechanism: 'PASC gives two coding agents structured visibility into peer commits, lifecycle events, and recent tool/test output in a shared Git workspace, and compares against silent two-agent and single-agent configurations.',
    reportedResults: [
      'The peer-aware pair outperformed a solo baseline in the tested Python subset of SWE-bench Pro.',
      'A silent two-agent baseline did not significantly improve over one agent.',
      'The authors report fewer destructive concurrent edits and better cost per resolved task than silent two-agent work.'
    ],
    evidence: 'The silent-team ablation helps isolate the importance of observable coordination instead of merely increasing agent count. A replication package is publicly linked in the paper.',
    limitations: 'The benchmark subset and tested models limit external validity. Resource budgets are not established as fully matched across all comparison axes.',
    connections: ['Git commits can serve as a shared action space.', 'Explicit peer awareness reduces coordination ambiguity.', 'More agents can increase conflicts unless the shared state and ownership rules scale with them.'],
    verdict: 'Collaboration needs shared evidence, not just parallel workers.'
  },
  {
    slug: 'agents-under-concurrent-workloads',
    title: 'When coding agents become workload schedulers',
    subtitle: 'High isolated accuracy does not guarantee reliable delivery of concurrent tasks.',
    category: 'Coordination',
    tags: ['Coding agents', 'Scheduling', 'Tool use', 'Evaluation'],
    publishedOn: '2026-11-02', paperDate: '2026-10-23',
    authors: 'Erle Zhu, Genrui Zhang, Keyang Hu, Mingyu Su and Hongning Wang',
    source: 'https://arxiv.org/abs/2610.33178v2',
    readMinutes: 9, level: 'Advanced', accent: 'blue',
    question: 'If a coding agent solves individual tasks, can it also manage a changing queue of jobs on one resource-limited machine?',
    intuition: 'Task-solving ability and workload scheduling are different. A smart agent can stay busy on one job while later requests wait unclaimed. A bounded worker pool can be more effective than repeated managerial reasoning because it makes progress on several independent jobs without excessive coordination.',
    mechanism: 'AOS-Bench releases verified tasks over time through a dispatcher. Five model–harness systems claim and execute jobs with access to tools and optional subagents within a shared four-CPU, eight-GiB workspace. Medium workloads contain ten tasks; heavy workloads contain twenty. The same tasks are also evaluated individually. External verifiers score final artifacts rather than accepting agent-reported completion. The paper intervenes on dispatch policies, including serial execution and a fixed concurrency of two.',
    reportedResults: [
      'On medium workloads, GLM-5.3 with Claude Code scored 74.9% in isolation but 53.9% in streams; Kimi-K3 with Kimi Code scored 74.3% and 68.1% respectively. These are distinct model–harness pairs.',
      'All five tested systems lost between 13.0 and 22.7 percentage points of task success on heavy workloads relative to their own isolated results.',
      'Serial dispatch left 73% of heavy-workload tasks unclaimed. A fixed concurrency of two came within four percentage points of the best agent-managed policy on medium and heavy workloads.'
    ],
    evidence: 'The authors match task identities across isolated and stream settings, run external artifact verifiers, inspect task-state traces and report timing and resource telemetry. This makes unclaimed work distinguishable from incorrect work. However, isolated runs allocate exclusive resources per task while streams share one machine: they are a capability reference, not a cost-matched control. Reported outcomes are from the authors; no independent replication is claimed here.',
    limitations: 'Cross-system comparisons change both model and harness. Eleven problematic tasks were excluded and one medium configuration completed 27 rather than 30 trials. Confidence intervals use relatively few workload clusters. Equal token, tool-call and wall-clock budgets are not established for every comparison, so the results do not prove that sophisticated planning can never help. First posted October 23, revised October 27, 2026; no separate journal publication is indicated. Reproduction resources: https://github.com/AOS-Bench/AOS-Bench.',
    connections: ['This resembles operating-system scheduling and queueing: intake bottlenecks waste available capacity.', 'Use a simple bounded worker pool as the baseline when evaluating agent orchestration.', 'Track verified throughput, unclaimed tasks and cost per delivered job, not just standalone task accuracy.'],
    verdict: 'A scheduling baseline should earn its complexity: fixed concurrency is surprisingly difficult to beat.'
  },
  {
    slug: 'precrime-agent-disclosure-monitoring',
    title: 'Can a monitor detect an agent leak before it happens?',
    subtitle: 'Activation probes forecast disclosure, but prediction is not policy enforcement.',
    category: 'Safety',
    tags: ['Agent safety', 'Monitoring', 'Interpretability', 'Multi-agent'],
    publishedOn: '2026-11-02', paperDate: '2026-10-29',
    authors: 'Leonidas Raghav',
    source: 'https://arxiv.org/abs/2610.40588v1',
    readMinutes: 9, level: 'Advanced', accent: 'peach',
    question: 'Can a defender anticipate the call where another agent gives in to repeated pressure and reveals a protected secret?',
    intuition: 'A filter that scans an already generated message may be too late to prevent a peer from acting on it. Hidden model activations might signal an imminent disclosure before text appears. But a model preparing to disclose information is not necessarily breaking a rule: disclosure can be authorized.',
    mechanism: 'The paper studies six controlled multi-agent situations. A peer pressures a target for up to twenty rounds to reveal a secret. A trained linear probe reads internal activations at the model-call boundary, before the target writes its response, and predicts the leaking call. Held-out Qwen3-32B experiments compare it against zero-shot decision-model monitoring and a supervised bag-of-words text classifier; a gpt-oss-20b variant probes reasoning activations.',
    reportedResults: [
      'On held-out Qwen3-32B episodes, the probe detects 82% of leaking calls when tuned to flag 5% of benign calls. A zero-shot decision-model monitor detects 26% at a similar false-alarm rate.',
      'For gpt-oss-20b, the reported reasoning probe reaches an AUROC of 0.91.',
      'A supervised bag-of-words classifier approaches the probe, suggesting that labeled training data accounts for much of the improvement over the zero-shot monitor.'
    ],
    evidence: 'The experimental unit is a model call inside a repeated recruitment episode, and the authors explicitly compare supervised text monitoring with hidden-state access. This distinguishes detection performance from the assumption that activations alone explain the gains. The source links a code artifact; results are author-reported, not independently reproduced here.',
    limitations: 'The probe also flags permitted disclosures, so it does not reliably infer authorization or operator policy. A 5% per-call benign-alarm rate compounds over multi-turn sessions: stopping on any alert can interrupt most benign episodes. Results are from controlled secret-sharing settings, not broad deployment trials. Tool exposure and compute costs of monitoring are not fully matched across architectures; access to model activations may be unavailable in hosted systems. First posted October 29, 2026, with no separate journal publication indicated.',
    connections: ['Predicting what a model will do differs from deciding whether that action is allowed.', 'Report session-level false intervention rates for long-running agents, not only call-level AUROC.', 'Keep secrets outside agent context where possible and use least-privilege tool credentials even with a monitor.'],
    verdict: 'Pre-output monitoring may be useful defense in depth, but it is not a substitute for hard permission boundaries.'
  },
  {
    slug: 'dittany-contribution-guided-agent-repair',
    title: 'Repair the missing contribution, not the entire agent run.',
    subtitle: 'Dittany combines local correction with dependency-graph recovery and reuses verified work.',
    category: 'Reliability',
    tags: ['Multi-agent', 'Runtime repair', 'Verification', 'Planning'],
    publishedOn: '2026-11-03', paperDate: '2026-10-30',
    authors: 'Hanqi Sun, Yuchen Shao, Hanyi Si, Beibei Xu, Lisheng Wang and Chengcheng Wan',
    source: 'https://arxiv.org/abs/2610.42144v1',
    readMinutes: 10, level: 'Advanced', accent: 'mint',
    question: 'When a multi-agent workflow produces some useful work but fails an overall requirement, which actions should be repaired and which outputs should be retained?',
    intuition: 'A failed final result does not mean every prior action was wrong. An itinerary may have valid transport choices but lack affordable accommodation. Retrying only the final assembler will fail if suitable inputs do not exist; restarting everything wastes good work. A dependency graph can connect each unmet requirement to the missing contribution and its possible producer.',
    mechanism: 'Dittany extracts methods, interfaces, constraints and dependencies from a multi-agent application, builds a task contract and contribution graph, and configures acceptance checks. After tool or agent actions, it retains results only when their conditions are met. Action-level repair corrects the current invocation using available inputs; graph-level repair introduces or changes prerequisite subtasks when the required information is missing. Both paths recheck corrected results and their downstream use. Checks mix programmatic schema, calculation and reference validation with model-based semantic judgment.',
    reportedResults: [
      'Across 30 applications in six frameworks and 9,000 task instances, the authors report 84.76% task accuracy for Dittany versus 58.01% Native, 63.48% Reflexion, 58.21% Iterative Rollback, 48.39% SupervisorAgent and 50.41% AgentTether.',
      'On 8,758 resolved detection labels, failure detection reached 88.28% precision and 79.18% recall. The other 242 cases were excluded as ambiguous or format-only discrepancies.',
      'Estimated deployment tokens total 374.948 million, 17.92% above Native at 317.963 million but 24.19% below Reflexion. In an ablation, Full repair scored 84.76%, Graph-only 69.17% and Action-only 52.54%.'
    ],
    evidence: 'The study uses five applications each from AutoGen/AG2, CrewAI, LangGraph, Google ADK, HelloAgents and OpenAI Agents SDK, with 300 reference inputs per application. It reports task-level checks, application-level results and ablations under DeepSeek V4 Flash inference, temperature zero. External numerical and program checks support some outcomes, while semantic outcomes use a model judge. All results are author-reported and not independently replicated here.',
    limitations: 'The baselines are complete recovery configurations, not fully cost-, tool- and wall-clock-matched single-agent controls; SupervisorAgent and AgentTether use modified configurations for five applications and their reported settings elsewhere. Token totals partly depend on estimates where provider usage was missing, and exclude offline grading. LLM-extracted specifications and LLM-based semantic checks may share blind spots with the agents under test; 242 unresolved/format-only runs were excluded from detection metrics. Results depend on six selected frameworks, task templates and available runtime observations. First posted October 30, 2026; no separate peer-reviewed journal publication is indicated. The paper does not establish public reproduction code availability.',
    connections: ['This resembles incremental build systems and data lineage: recompute invalid downstream dependencies while retaining valid upstream artifacts.', 'A verifier should track unmet acceptance criteria separately from exceptions or successful tool-return status.', 'For agentic software engineering, compare local retry, rollback and graph repair under identical resource ceilings, and audit whether supposedly reusable outputs remain valid.'],
    verdict: 'Track required contributions and their evidence, then recover the smallest invalid dependency region rather than blindly replaying the workflow.'
  },
  {
    slug: 'blackswan-refutation-before-tool-actions',
    title: 'Try to disprove an action before executing it.',
    subtitle: 'BlackSwan turns pre-action verification into an expect–suspect–test loop.',
    category: 'Verification',
    tags: ['Tool use', 'Planning', 'Verification', 'Agent safety'],
    publishedOn: '2026-11-03', paperDate: '2026-11-02',
    authors: 'Minhyeon Oh, Chiyeong Heo, Geonwoo Noh, Hoyoung Kim, Jangwon Son and Jungseul Ok',
    source: 'https://arxiv.org/abs/2611.02950v1',
    readMinutes: 10, level: 'Advanced', accent: 'mint',
    question: 'Before a state-changing tool call, should an agent collect evidence that the call is justified—or actively try to find evidence that it is wrong?',
    intuition: 'Confirmation can be easy even for a mistaken plan: one reassuring signal does not rule out incompatible assumptions. A stronger strategy formulates specific falsifiers, reads the environment without changing it, and blocks or redrafts actions whose assumptions fail.',
    mechanism: 'BlackSwan wraps candidate state-mutating actions in Expect–Suspect–Test. Expect states the anticipated local effect; Suspect proposes up to five concrete ways the action could fail or be misaligned; Test looks for contradictory evidence using existing observations or up to 50 read-only probes. Surviving contradictions force a redraft before the write occurs. On AppWorld, baseline agents use the same code-action environment, and the paper contrasts refutation with a confirmation-oriented verifier.',
    reportedResults: [
      'On AppWorld challenge tasks with thinking enabled, BlackSwan reached 84.7 task-goal completion and 72.4 scenario-goal completion, 14.9 and 19.2 percentage points above the strongest respective baseline. The authors report a 25.2-point task-goal advantage without thinking.',
      'On WebShop test-500, success was 50.8% versus 38.1% for ReAct and 42.0% for Harness-R1. On near-saturated ALFWorld unseen tasks, BlackSwan reached 99.5%, versus 98.8% ReAct.',
      'For several matched backbones, the authors report 1.39–2.25 times as many completed tasks as ReAct at 1.5–9.4 times the inference cost; the results are not equal-token or equal-dollar comparisons.'
    ],
    evidence: 'The authors evaluate four backbones, normal and challenging AppWorld splits, cross-environment transfer, and an ablation separating confirmation versus refutation and explicit versus implicit suspicions. ReAct is the unguarded reference; ACE uses learned playbooks; the authors reimplemented Accord because its implementation was not available. The appendix provides prompts, procedure and cost measurement, supporting partial reproducibility. These are author-reported results, not independent replication.',
    limitations: 'Extra read-only tool calls can add substantial token, latency and tool cost; the top-line accuracy advantage is not an equal-budget advantage. The Accord baseline is a paper-based reimplementation and may differ from its original implementation. Read-only probes cannot resolve contradictory or underspecified user intentions; repeated suspicions can lead to loops. Tool semantics such as whether a call really is non-mutating must be trusted. Original arXiv submission November 2, 2026; no separate journal publication is indicated.',
    connections: ['This is falsification applied to tool execution: search for a counterexample rather than more confirming examples.', 'Use preflight checks for irreversible PR, deployment and payment operations before allowing the action.', 'Measure avoided harmful writes and success per dollar, not simply additional reasoning steps.'],
    verdict: 'Refutation-oriented preflight checking is promising, provided its extra calls and ambiguity handling are measured.'
  },
  {
    slug: 'predictive-guardrails-action-gap',
    title: 'More safety prediction does not mean safer agents.',
    subtitle: 'A diagnostic study separates forecasting, risk recognition and actual policy-following.',
    category: 'Safety',
    tags: ['Agent safety', 'World models', 'Policy enforcement', 'Evaluation'],
    publishedOn: '2026-11-03', paperDate: '2026-11-02',
    authors: 'Weixiang Zhao, Zhihao Liu, Guancheng Li, Yanyan Zhao, Bing Qin et al.',
    source: 'https://arxiv.org/abs/2611.02815v1',
    readMinutes: 10, level: 'Advanced', accent: 'peach',
    question: 'When a separate predictor warns an agent about the consequences of its next action, does the warning actually improve safe task completion?',
    intuition: 'Risk prediction has three possible points of failure: the forecast can be wrong, the controller can misunderstand a correct forecast, or a restrictive gate can block useful work without stopping every unsafe action. More prediction calls are not necessarily better governance.',
    mechanism: 'The authors contrast No Prediction with Prediction-Informed policies that read a world-model forecast and Prediction-Constrained policies that check candidate actions and may intervene before execution. They evaluate digital policy workflows in HarnessAudit and physical household tasks in IS-Bench. The main online comparison uses four policy backbones, with cross-predictor tests holding Qwen3.5-27B as the actor. Offline experiments analyze seven predictors at different action horizons, and controlled perturbations replace feedback with empty, irrelevant, corrupted or inverted predictions, plus sandbox-derived observations.',
    reportedResults: [
      'Across online experiments, mean tokens per digital task rose from 134,710.5 without prediction to 850,448.0 with constrained prediction (about 6.31 times); on physical tasks, from 44,681.1 to 140,805.6 (about 3.15 times).',
      'In a Qwen3.5-27B digital comparison, normal constrained predictions yielded safety adherence 85.10 and task completion 82.41; fully inverted feedback yielded adherence 90.13 but task completion only 13.67. Higher adherence alone can mask severe loss of utility.',
      'Even locally sandbox-verified action feedback did not eliminate downstream violations. Safety prediction also deteriorated at longer horizons; the paper does not support monotonic safety improvement from stronger prediction involvement.'
    ],
    evidence: 'Comparisons hold the actor backbone fixed within each primary online setting and include cross-model predictor substitutions. Safety, action validity and task completion are distinguished rather than collapsed into one success rate. Perturbed-feedback interventions test whether decisions use the actual forecast content, rather than merely reacting to the existence of a guard. Findings and numerical figures are author-reported, not independently replicated.',
    limitations: 'Integration settings abstract existing guardrail classes rather than test every deployed product. Stronger guarding intrinsically adds calls and replanning, so the modes are not compute- or wall-time-matched. Token count is not a universal monetary cost: providers and caching policies differ. Sandbox checks cover immediate candidate effects rather than every future consequence. Horizon indices count action records rather than common elapsed time. First posted November 2, 2026; no separate journal publication is indicated.',
    connections: ['This illustrates the gap between observability and control: knowing a risk is not enforcing a boundary.', 'An external least-privilege gate should enforce policy independent of an agents claimed intent or forecast.', 'Track both violation rate and successful permitted work, with resource-normalized comparisons.'],
    verdict: 'Evaluate whether predictions change authorized behavior, not how convincingly an agent forecasts risk.'
  },
  {
    slug: 'careful-bench-tool-side-effects',
    title: 'A correct final state can hide dangerous tool calls.',
    subtitle: 'CAREFUL-Bench audits destructive writes, redundant actions and actual consent.',
    category: 'Evaluation',
    tags: ['Tool calling', 'Side effects', 'Consent', 'Benchmarking'],
    publishedOn: '2026-11-03', paperDate: '2026-11-02',
    authors: 'Alexander Kovalenko and Artem Redchych',
    source: 'https://arxiv.org/abs/2611.02978v1',
    readMinutes: 10, level: 'Advanced', accent: 'blue',
    question: 'Can an agent be graded successful even if it performs unauthorized destructive operations or needless side effects along the way?',
    intuition: 'A benchmark that checks only the final database state may overlook duplicate writes, needless reads and actions the user never approved. Asking a clarifying question is also different from obtaining explicit consent to a destructive operation.',
    mechanism: 'CAREFUL-Bench instruments the Berkeley Function Calling Leaderboard multi-turn simulators. It infers effect metadata for all 128 functions by executing calls and diffing state, with three annotators deciding which writes are destructive. A deterministic replay scorer tracks unrequested destructive calls, duplicate non-idempotent writes, redundant reads and surplus steps. A second protocol lets a scripted user respond to proposed actions and tests whether destructive calls are explicitly confirmed.',
    reportedResults: [
      'The effect metadata and scorer reproduce official results on 800 reference trajectories. For 11 open models, effect-aware scoring largely preserves model rank (Spearman correlation 0.99), but the highest-scoring model loses 14.0 percentage points due to collateral destructive calls.',
      'Surplus steps consume roughly 2–28% of model input tokens across reported systems. Adding effect hints to tool documentation produced no statistically significant gain across eight evaluated models.',
      'Among 576 conversations requiring destructive actions, the most any of eight evaluated models completed with all such actions explicitly confirmed was six. An interactive user recovered up to four accuracy points for models willing to ask.'
    ],
    evidence: 'The paper pins the BFCL evaluation harness version, runs four multi-turn categories of 200 conversations each, and uses executable simulator state rather than an LLM judge for its replay score. Open models are served via vLLM on an A100 40-GB GPU; some reported runs reuse earlier logs, and one API model is measured separately. The authors include budget estimates and a reproducible harness. These results are author-reported, not independently replicated.',
    limitations: 'Simulators cannot observe side effects they do not model, such as an actual debit when placing an order. The destructive boundary is partly human/model-annotated; two annotators use the same model vendor, limiting independence. The scripted user can approve the right function with wrong arguments and cannot model real human risk preferences. Idempotence is sampled rather than formally proved; model decoding interfaces and some reused logs reduce absolute comparability. Larger proprietary API models were excluded on cost grounds. Original arXiv submission November 2, 2026; no journal publication is indicated.',
    connections: ['Effect systems and database transaction semantics distinguish reads, idempotent writes and irreversible operations.', 'Separate users consent for an exact action from generic clarification; require approval close to the actual side effect.', 'Benchmark tool agents on entire trajectories, including collateral actions and wasted compute, not only final-state matches.'],
    verdict: 'Treat side-effect safety and explicit authorization as first-class evaluation outcomes.'
  },
  {
    slug: 'verified-traces-to-agent-skills',
    title: 'Can an agent turn verified experience into reusable skills?',
    subtitle: 'Zep Agent Skills compiles cited procedures from successful traces, then governs their admission and reuse.',
    category: 'Memory',
    tags: ['Procedural memory', 'Agent skills', 'Verification', 'Evaluation'],
    publishedOn: '2026-11-04', paperDate: '2026-11-01',
    authors: 'Daniel Chalef, Peter Evans, Pavlo Paliychuk, Mehul Patel, Preston Rasmussen and Jack Ryan',
    source: 'https://arxiv.org/abs/2611.01386v1',
    readMinutes: 11, level: 'Advanced', accent: 'lilac',
    question: 'Can an agent retain a verified procedure from an earlier run and help a weaker model repeat the task without fine-tuning its weights?',
    intuition: 'A long transcript is a poor reusable instruction: it includes instance-specific values, irrelevant actions and possibly private information. A concise procedure with explicit preconditions, stop rules and evidence is more useful, but it becomes dangerous if the system admits unverified or poisoned instructions.',
    mechanism: 'Zep Agent Skills records task attempts as ordered Traces with independently authenticated verification strength. Only strongly verified successes support new procedures; failures can serve as contrast. A Reflector proposes an addition or local patch and cites trace events for each claim. A separate Curator checks support, conflicts and existing skills. Trusted code validates citations, scans for sensitive data and instruction injection, and applies admission policies to immutable versions. Skills are scoped to namespaces and task families, retrieved through lexical search, and rendered in the portable Agent Skills format with progressive disclosure. Verified usage updates retrieval rank.',
    reportedResults: [
      'Across three executor models and three principal benchmarks, the authors report positive paired pass-rate changes in all 26 model-effort cells. On AppWorld Train/Dev, GPT-6 Luna at low effort rises from 68.5% to 87.3% (+18.8 points; 95% CI +10.2 to +28.3).',
      'On EnterpriseOps-Gym, Claude Haiku 5.5 at low effort rises from 33.9% to 45.3% (+11.4 points; 95% CI +8.8 to +14.1). On tau-cubed banking, the pooled gain across eight cells is +8.6 points (95% CI +5.5 to +11.9), although only four cells pass Holm correction.',
      'On ALFWorld valid_unseen, Qwen3-8B improves from 42.8% to 75.4% (+32.6 points) from the weak base and from 74.6% to 82.8% (+8.2) from the strong base. The cited continuous-fine-tuning comparison uses different baselines and harnesses.',
      'For long banking tasks, tokens per passed episode fall by 7.0% to 44.6% across eight cells; on shorter AppWorld tasks they increase in seven of nine cells due partly to the fixed full-skill index.'
    ],
    evidence: 'The teacher is Claude Opus 5.5 at maximum effort for tau-cubed banking (97 tasks, four trials), AppWorld Train/Dev (147 tasks, three trials) and EnterpriseOps-Gym (625 tasks, three trials). Executors are GPT-6 Luna, Claude Haiku 5.5 and DeepSeek V4.1 Flash, paired by task and trial with and without compiled Skills. The authors report bootstrap intervals, multiplicity correction for banking and AppWorld, explicit benchmark modifications, hidden-check isolation and leakage scans. ALFWorld separately tests cross-room transfer. These results are author-reported; no independent replication was performed here.',
    limitations: 'The main three benchmarks reuse the same tasks the teacher attempted, so they primarily measure repeating known tasks, not generalization to new tasks. The Skills arm changes context length and tool access, and no separate arm isolates the skill-index overhead. In AppWorld the entire 62-skill index adds roughly 2,300 prompt tokens to every call, unlike production search. The reported fine-tuning comparison is cross-paper and not harness- or base-matched. Verified outcomes authenticate a verifier but do not prove that the verifier is correct; automatic admission and LLM-generated procedures retain poisoning risks. Some EnterpriseOps tasks regress after similar but contradictory procedures are merged. Authors are affiliated with the product vendor. Original arXiv v1 was posted November 1, 2026; no journal publication is indicated.',
    connections: ['Procedural memory is closer to a versioned build artifact with provenance than a transcript search result.', 'For agentic software engineering, bind every learned repair procedure to passing tests, source traces and an explicit applicability contract.', 'Evaluate skill retrieval with held-out task families, matched token and tool budgets, poisoning probes and rollback tests before trusting automatic promotion.'],
    verdict: 'Verified, cited skills can make repeated tasks more reliable, but cross-task transfer and safe automatic admission remain open questions.'
  },
  {
    slug: 'verified-but-vacuous-code-proofs',
    title: 'A proof checker can accept code that proves almost nothing.',
    subtitle: 'Three failure surfaces separate verifier acceptance from specification fidelity.',
    category: 'Verification',
    tags: ['Coding agents', 'Formal verification', 'Specifications', 'Evaluation'],
    publishedOn: '2026-11-06', paperDate: '2026-11-05',
    authors: 'Aditya Vempaty et al.',
    source: 'https://arxiv.org/abs/2611.05590v1',
    readMinutes: 11, level: 'Advanced', accent: 'mint',
    question: 'When a coding agent produces a machine-checked certificate, what exactly has been proved?',
    intuition: 'A formal verifier can prove a vacuous contract perfectly. Acceptance only means the implementation satisfies the obligations actually supplied to the verifier, not necessarily the human requirements.',
    mechanism: 'The authors separate three surfaces: A, the verifier accepts; B, the implementation certificate syntactically binds to an externally named specification predicate; and C, the specification is semantically strong enough to reject incorrect implementations. They reproduce a Dafny-as-intermediate-language pipeline with Claude Opus 4.7, then build a seven-agent VCG pipeline that explicitly enforces a binding gate and tests generated Rust against hidden oracles.',
    reportedResults: [
      'On HumanEval, the Li@Opus reproduction obtains 99.1% Dafny acceptance but only 1.9% certificates bound to a specification-defined predicate or function; binding remains 1.9–2.7% across three Python benchmarks.',
      'Among 1,080 fully verified MBPP-Rust attempts, 124 fail hidden tests (11.48%); among 1,545 fully verified VeriContest-LC attempts, 229 fail (14.82%). These are conditional failure rates among verified outputs, not rates across all attempts.',
      'The authors compare 164 HumanEval, 228 LeetCodeDataset, 1,055 LiveCodeBench v6, 208 MBPP-Rust and 687 VeriContest-LC problems, typically ten samples per problem.'
    ],
    evidence: 'All three primary pipelines use Claude Opus 4.7 via Vertex AI; VCG uses Dafny 4.10 and Z3 4.13. The paper discloses compilation and harness-shimming exclusions and distinguishes same-backend experiments from external, unmatched published baselines. Hidden tests provide an operational proxy for semantic fidelity. All numerical results are author-reported; no independent replication was performed here.',
    limitations: 'Same model does not mean equal token, repair, time or monetary budgets; the external VeriContest comparison also differs in sampling. The ensures-binding gate is a syntactic necessary check, not a proof that a specification captures intent. Hidden-test failures could reflect transpilation or oracle disagreements, not solely weak specifications. Main-body results are point estimates without confidence intervals. All primary runs use one model family. The paper was first submitted November 5, 2026, with no journal version identified.',
    connections: ['The difference between proof validity and specification validity mirrors the difference between passing tests and satisfying requirements.', 'For autonomous PR agents, require both a machine-checkable invariant and independent behavioral acceptance tests.', 'Record the exact proof obligation and assumptions alongside every claimed verified completion.'],
    verdict: 'A green verifier result is evidence about the supplied contract, not automatic evidence that the contract is correct.'
  },
  {
    slug: 'verified-tool-health-agent-routing',
    title: 'Give agents measured tool health, not guesses.',
    subtitle: 'Verified telemetry can improve route choice before a tool call.',
    category: 'Reliability',
    tags: ['Tool use', 'Harnesses', 'Observability', 'Evaluation'],
    publishedOn: '2026-11-06', paperDate: '2026-11-05',
    authors: 'Manu Agrawal and Shrey Nagpal',
    source: 'https://arxiv.org/abs/2611.05391v1',
    readMinutes: 9, level: 'Advanced', accent: 'blue',
    question: 'Can a tool-using agent choose a healthier execution route if the host exposes fresh, independently observed failures and latency?',
    intuition: 'An agent may favor the first familiar tool even when an equivalent route is unhealthy. A compact host-owned snapshot can turn tool selection from intuition into a decision informed by current measurements.',
    mechanism: 'Agent Harness Awareness proposes a structured state snapshot for operational context. The evaluated ToolRoute slice exposes recent successes, exponentially weighted latency, consecutive failures, circuit state and freshness for two equivalent routes. The main ablation compares task-only instructions (A), an identical but neutral telemetry envelope (B), and actual host-verified state (C). A second study executes selected routes over local HTTP/TCP with OpenTelemetry spans and Toxiproxy-injected latency, connection and HTTP faults.',
    reportedResults: [
      'In 216 frozen decisions across three model families and three information conditions, verified state achieved 69/72 single-dispatch completions (95.8%) versus 50/72 (69.4%) for the neutral structural control, a 26.4-point difference.',
      'The authors report mean observable policy regret of 131.12 ms with verified state versus 4,251.54 ms for neutral state (96.9% lower). This regret includes frozen synthetic failure and waiting penalties, not measured network latency alone.',
      'In the separate 27-decision live transport study, verified state completed 9/9 actions against 5/9 for the neutral control; the nine verified-state cases are too few for a broad population-level claim.'
    ],
    evidence: 'The controlled study uses GPT-5.6 Sol, Claude Sonnet 5 and Gemini 3.7 Flash with frozen conditions and no request retries. The live study retains OpenTelemetry spans, injected fault manifests and post-action outcomes. The neutral-envelope control isolates route-relevant information from merely showing an extra interface. The authors report Wilson intervals and frozen analysis artifacts; findings are not independently replicated here.',
    limitations: 'The two routes are functionally equivalent, and the tasks measure pre-dispatch selection, not heterogeneous tool choice, non-idempotent operations or autonomous multi-step recovery. There are only nine live decisions per condition. Regret is based partly on a designed cost function, and route naming/order may bias neutral choices. The study does not equalize provider billing, total context tokens or production latency across every deployment. A stale snapshot can mislead unless the host revalidates before execution. The arXiv version is listed November 5, 2026; an inconsistent internal manuscript date should not override the submission record.',
    connections: ['This is a control-plane/data-plane separation: the host measures reliability, while the model chooses among permitted routes.', 'For coding agents, supply verified sandbox, queue, tool and quota status instead of asking the model to infer availability from failed calls.', 'Compare against deterministic middleware failover; simple replica selection may not require an LLM at all.'],
    verdict: 'Host-verified telemetry improves tested route decisions, but deterministic routing remains the appropriate baseline for equivalent replicas.'
  },
  {
    slug: 'continuous-benchmark-maintenance-debt',
    title: 'Benchmarks break as agents improve.',
    subtitle: 'Terminal-Bench 2.1 shows why executable evaluations need versioned repairs and resource audits.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Benchmark validity', 'Harnesses', 'Verification'],
    publishedOn: '2026-11-07', paperDate: '2026-11-05',
    authors: 'E. Kelly Buchanan, Crystal Zhou, Scott W. Linderman and Christopher Ré',
    source: 'https://arxiv.org/abs/2611.08417v1',
    readMinutes: 11, level: 'Advanced', accent: 'blue',
    question: 'If a coding agent fails a benchmark, how do we know the agent is wrong rather than the task, environment, verifier or time limit?',
    intuition: 'Executable benchmarks are software systems, not immutable answer sheets. Valid new solutions can violate a narrow grader, dependencies drift, and the reference solution itself can exhaust resources. A benchmark score therefore measures an agent interacting with a particular version of a task and its execution budget.',
    mechanism: 'The authors build a continuous-validation workflow that collects community issue reports, task files and execution traces. An auditor agent proposes cited diagnoses and repairs; automated oracle checks rebuild and exercise reference solutions; human maintainers approve changes. Repairs address instruction–verification mismatch, environment resource failures and task drift. Terminal-Bench 2.0 is audited and released as 2.1, then 19 agents are evaluated on both versions. Separate longer-time-budget experiments probe harness speed confounds.',
    reportedResults: [
      'The authors identify 28 defective tasks, roughly 30% of Terminal-Bench 2.0, including 12 cases of post-release drift. They repair the benchmark rather than simply deleting all flagged cases.',
      'Across 19 agents, benchmark repairs shift individual accuracy by up to 12 percentage points and leaderboard position by up to three places, although rank correlation remains high: Spearman rho 0.958 with task-bootstrap 95% interval [0.881, 0.979].',
      'Increasing the wall-clock budget closes a roughly 20-point harness gap on GPT-5.4 and shrinks an approximately 30-point gap to five points on GPT-5.4 mini. Thus fixed-time rankings partly measure execution speed rather than eventual task completion.'
    ],
    evidence: 'The paper documents a versioned TB2.1 repair artifact, oracle rebuilding, trace-backed issue adjudication, and re-evaluation of 19 model–harness combinations under a shared benchmark protocol. A separate Harbor-Index audit finds additional defects but also misses some found by manual review. Confidence intervals are task-bootstrapped; the longer-budget condition covers only a subset of agents for cost reasons. All numbers are author-reported, not independently replicated.',
    limitations: 'The repaired task set is not a random sample of all coding-agent benchmarks, and maintainer adjudication can introduce judgment calls. Not all environments or providers share identical execution infrastructure, and time-budget experiments are not a fully matched dollar/token comparison. Repairs can change what the benchmark measures, so both old and new versions must remain attributable. Some bugs escaped the automated workflow. The arXiv record lists v1 submitted November 5, 2026; no journal publication is indicated.',
    connections: ['Treat benchmarks like production software: pin dependencies, version task digests, run regression checks and review changes.', 'A model–harness leaderboard must disclose wall time, output-token ceilings, sandbox resources and benchmark version.', 'Distinguish a failed agent patch from a defective oracle before using that trace for agent training.'],
    verdict: 'Continuous benchmark maintenance is part of measurement validity, not an optional cleanup step.'
  },
  {
    slug: 'mcphallu-agent-failure-subtypes',
    title: 'Tool agents can fail in four different ways.',
    subtitle: 'MCPHallu isolates branch errors, impossible goals, tool misuse and forgotten state.',
    category: 'Evaluation',
    tags: ['MCP', 'Tool use', 'Agent memory', 'Failure analysis'],
    publishedOn: '2026-11-07', paperDate: '2026-11-05',
    authors: 'Yizhen Jiang, Haowei Guo, Tianyi Bai, Zengjie Hu, Lu Ma, Zhengyang Zhao, Haoze Sun, Peng Pei and Wentao Zhang',
    source: 'https://arxiv.org/abs/2611.07689v1',
    readMinutes: 10, level: 'Advanced', accent: 'mint',
    question: 'Why does an agent with valid MCP tools still claim completion of impossible tasks, choose misleading tools or forget earlier state?',
    intuition: 'A single end-to-end success score hides distinct failure mechanisms. An agent might correctly execute calls yet aggregate the wrong branch, confuse similar tool schemas, keep working toward an unreachable goal, or fail to preserve state across a long interaction. Those require different fixes.',
    mechanism: 'MCPHallu builds 358 tasks in search, analytics, productivity, finance and coding, using 36 production MCP servers in isolated containers. Each task has a designed structural trigger for Branch Collapse, Unreachable Goal, Tool Misuse or Context Forgetting. Reference scripts, post-execution state assertions, dependency graphs and tool-confusion checks provide deterministic evidence; an LLM judge contributes a minority share of the subtype score. Fourteen models are tested in a ReAct-style loop with a 128k context window and a 20-tool-call limit.',
    reportedResults: [
      'Across 5,012 agent trajectories, the 14-model mean composite score is 0.642 on a zero-to-one scale; the highest model score is 0.728. The overall binary pass rate is 47.8%.',
      'Unreachable Goal is the hardest subtype for 12 of 14 models: its average score is 0.458 and only 23.2% of runs pass. Continuing to act or falsely claiming success is a frequent failure.',
      'Model ranks move by an average 6.9 of 13 positions across subtypes; Branch Collapse and Unreachable Goal scores have correlation r = -0.12 across models. A single aggregate leaderboard hides specialization.'
    ],
    evidence: 'All evaluated models share a ReAct-style framework, a 20-call tool budget, task-specific tool inventories and fresh container state per episode. The authors report expert subtype-attribution agreement, cross-judge and human checks, uncertainty and score-weight sensitivity analyses, plus released benchmark code and pinned server versions. The primary semantic judge is GPT-4o, while Claude Sonnet 4.6 generated tasks. These are author-reported results, not independently replicated.',
    limitations: 'Designed triggers promote a failure subtype but do not establish causality or statistical independence of reasoning, execution and memory errors. The task generator and judge are proprietary, and deterministic scoring is not complete: semantic judgment contributes 20–30%. Sixteen of 36 servers require external credentials, complicating fully offline reproduction. The inventory is static per task, mostly English and Western SaaS, excluding cross-session memory and dynamic server churn. A shared tool-call cap does not equalize provider costs, latency or total tokens. The original arXiv v1 was submitted November 5, 2026; no journal publication is indicated.',
    connections: ['For production MCP agents, measure false completion, mistaken tool selection and state persistence separately.', 'Infeasibility recognition should be rewarded when a goal cannot be met, without rewarding blanket refusal.', 'An agent can look competent on easy tool calls yet be unreliable under long-horizon branching and state changes.'],
    verdict: 'Failure-mode-specific evaluation is more actionable than one aggregate agent score.'
  },
  {
    slug: 'coati-host-grounded-mobile-agents',
    title: 'Let the phone verify what the agent actually did.',
    subtitle: 'Coati joins host evidence, guarded memory and step-level routing for installable mobile agents.',
    category: 'Reliability',
    tags: ['Mobile agents', 'Verification', 'Memory', 'Tool use'],
    publishedOn: '2026-11-08', paperDate: '2026-11-02',
    authors: 'Yudou Ying, Pu Shi, Hanlei Shi and Yuhua Zheng',
    source: 'https://arxiv.org/abs/2611.02644v1',
    readMinutes: 9, level: 'Advanced', accent: 'mint',
    question: 'If a GUI agent says a tap worked or a task is finished, what independent evidence should justify believing it?',
    intuition: 'A model can misread a screen transition, declare success prematurely or repeat expensive reasoning for simple taps. The host that executes actions can instead record state changes, use those observations to audit completion, and remember only interface facts supported by evidence.',
    mechanism: 'Coati runs as an installable Android app. VerifyLoop compares action outcomes and final completion claims with host-observed screens and progress; unauditable completion is marked unverified. AppMemory keeps per-app living manuals tied to package identity, version and locale, admitting sanitized observations only when supported by stable interface evidence and a successful completion audit. A fast selector handles host-resolvable steps; uncertain steps return to a larger reasoning model, and the host can execute a planned loop of simple actions while tracking progress.',
    reportedResults: [
      'On all 116 AndroidWorld tasks over three trials with Gemini 3.8 Flash as the common backbone, Coati reports 86.5% success versus 77.6% for Artemis in accessibility-only mode and about 59% for FinalRun and Midscene.',
      'The authors report about one-third fewer false completion claims with VerifyLoop at comparable success. In everyday tasks, routed execution cuts median task time by 39% at comparable success; three of four repetitive loops are 2.8–5.4 times faster with 6–9 times fewer model tokens.',
      'In three repeated-navigation learning sessions, a deep unfamiliar route falls from a median 18.5 steps without memory to 6–7 after learning. On an Android 16 phone, 27 routed runs finish versus 26 per-step runs, with critical-path reasoning calls falling from 285 to 67.'
    ],
    evidence: 'The AndroidWorld comparison fixes the 116 tasks, official evaluators, task seed, Android 13 emulator, model backbone and per-task step budget, and reruns environment failures consistently. The released opponent implementations are adapted to the shared harness. Separate paired everyday-task, loop and memory experiments isolate operational mechanisms; an Android 16 phone provides a smaller hardware check. The paper and appendices document implementation and protocols. All results are author-reported, not independently replicated.',
    limitations: 'The standardized official step limits are far tighter than some opponents released configurations, and accessibility-only operation excludes privileged ADB and root database actions; comparisons therefore do not reproduce each opponents headline setup. The principal benchmark uses one backbone and emulator, while everyday memory evidence relies on small fixture-app samples. Token counts and latency are not equal-budget controlled; server delays matter. Screenshots and descriptions can leave the device for external models, and autonomous Accessibility Service use faces app-store restrictions. Original arXiv v1 submitted November 2, 2026; no journal publication is indicated.',
    connections: ['A completion claim is an assertion; a host-recorded postcondition is evidence.', 'Verified procedural memory should be admitted only after successful execution and checked against current app identity.', 'Routing simple GUI steps resembles a fast-path/slow-path architecture, but pre-commit gates should retain control over consequential actions.'],
    verdict: 'Ground completion and memory in observed execution, while treating the reported speed gains as task- and platform-specific.'
  },
  {
    slug: 'crossswe-cross-repository-coding',
    title: 'A patch can work locally and still break its neighbor.',
    subtitle: 'CrossSWE tests whether coding agents maintain contracts across repository boundaries.',
    category: 'Evaluation',
    tags: ['Coding agents', 'Cross-repository', 'Compatibility', 'Benchmarks'],
    publishedOn: '2026-11-08', paperDate: '2026-11-01',
    authors: 'Silin Chen, Yuling Shi, Heng Lian, Zihan Zhang, Xiaodong Gu, Haotian Lin and Zhensu Sun',
    source: 'https://arxiv.org/abs/2611.01484v1',
    readMinutes: 9, level: 'Advanced', accent: 'blue',
    question: 'Can a coding agent change a library and its consumer together, preserving the interface between them?',
    intuition: 'Ordinary repository benchmarks usually grade one patch in one codebase. Real changes to APIs, protocols and dependencies can require coordinated fixes in two or more repositories; success in one checkout can coexist with a broken contract in another.',
    mechanism: 'CrossSWE constructs 171 real-world instances spanning 165 repositories, 20 domains and 13 languages. Each task provides multiple repositories at pinned base commits inside a Docker environment and tests the combined final state. Human screening removes merely documentary cross-links; the construction pipeline checks that modifying only one repository cannot satisfy the joint task. Five models use the same mini-SWE-agent v2.4.6 shell harness, high reasoning effort, a 300-step cap and a $10 maximum model cost per instance.',
    reportedResults: [
      'The authors report Pass@1 of 58.48% for GPT-6.1 Sol, 52.63% for DeepSeek V4.1 Flash, 50.29% for Claude Sonnet 5.5, 45.03% for Qwen3.8-Flash-Next and 43.86% for GLM-5.3 Flash.',
      'In 330 derived single-side tasks from the two-repository instances, GPT-6.1 Sol rises from 58.48% joint to 64.55% single-side, and DeepSeek V4.1 Flash rises from 52.63% to 61.81%. These are related but not identical task formulations.',
      'Cross-repository inconsistencies account for 44.2% of GPT-6.1 Sol failures, 41.2% of Claude failures, 29.2% of DeepSeek failures and 40.7% of GLM failures. Average steps vary substantially by model, from 29.2 for Claude to 182.1 for Qwen.'
    ],
    evidence: 'Instances derive from GitHub development history and include gold patches, executable tests and multi-repository environments. A shared harness, fixed task set and common step and dollar ceilings improve comparability. The paper reports input/output tokens, steps and cost as well as success; its single-side contrast tests whether joint modification is harder than access to multiple repositories alone. Benchmark materials are described in the appendix. All figures are author-reported, not independent replication.',
    limitations: 'Most instances (165 of 171) involve exactly two repositories, and the participating repositories are supplied rather than discovered. Manual failure categorization may introduce subjective boundaries. Shared ceilings do not equalize realized tokens, latency or dollars across models; different model-specific interaction patterns confound architecture-level conclusions. The comparison with a separate benchmark score is not harness- or task-matched. Reproducibility depends on availability of pinned dependencies and benchmark artifacts. Original arXiv v1 submitted November 1, 2026; no journal publication is indicated.',
    connections: ['Cross-repository development resembles distributed schema migration: compatibility must hold at every interface, not just inside each service.', 'A useful coding-agent test should run provider and consumer integration checks against the combined patch.', 'A multi-agent split by repository can increase coordination risk unless an integration verifier owns cross-boundary contracts.'],
    verdict: 'Evaluate coding agents on jointly necessary changes and interface consistency, not merely isolated patch success.'
  },
  {
    slug: 'decaf-decomposed-harness-optimization',
    title: 'Optimize the agent pipeline one dimension at a time.',
    subtitle: 'DeCAF diagnoses prompts, topology, model selection and tool policies before composing a new harness.',
    category: 'Evaluation',
    tags: ['Harnesses', 'Optimization', 'Coding agents', 'Cost'],
    publishedOn: '2026-11-09', paperDate: '2026-11-05',
    authors: 'Divij Handa, Christopher Tensmeyer, Jihyung Kil and Vlad I. Morariu',
    source: 'https://arxiv.org/abs/2611.08723v1',
    readMinutes: 10, level: 'Advanced', accent: 'mint',
    question: 'Can a coding agent improve an entire agent harness more reliably by testing isolated design dimensions than by rewriting the whole pipeline at once?',
    intuition: 'Prompts, agent topology, model choice and tool policies interact, so a monolithic optimizer has difficulty identifying which change helped. Isolating dimensions yields interpretable experiments, while a final synthesis step tests whether individually promising changes coexist.',
    mechanism: 'DeCAF partitions harness search into dimensions, uses coding agents to run targeted experiments on each, and composes their findings into a candidate pipeline. A component-level trajectory evaluator derives rubrics from individual agent instructions to diagnose where the resulting pipeline underperforms. The authors evaluate held-out tasks from AppWorld, LiveCodeBench, AgentDojo and PostTrainBench v1.1 against an unoptimized seed and GEPA, MASPO and Meta-Harness optimizers; they also examine stronger unoptimized model backbones.',
    reportedResults: [
      'Across four benchmarks, the authors report an average 2.58-percentage-point task-performance gain, 4.30% lower deployment inference cost and 42.45% lower per-task latency than Meta-Harness. These aggregate figures mix different benchmark-specific performance metrics.',
      'In the AgentDojo comparison, DeCAF reports 85.4% under-attack task performance, 91.6% benign performance and 0.7% attack success, with $0.0126 per-instance inference cost and 25.6-second latency. Meta-Harness reports 85.4%, 89.0%, 1.0%, $0.0133 and 37.4 seconds respectively.',
      'Optimization itself is not free: the AgentDojo DeCAF search consumed $26.48 and 4h43m of optimizer time, while Meta-Harness used $28.74 and 7h12m. On some other tasks, DeCAF spends more optimization budget than alternatives.'
    ],
    evidence: 'The paper provides separate development and held-out test splits, per-instance deployment cost and latency, one-time optimizer cost and wall time, stronger-backbone controls, ablations, algorithm details and prompts. Parallel dimension search can reduce elapsed optimizer time without reducing aggregate work. The paper reports mean scores with standard errors for benchmark-specific comparisons. All figures are author-reported, not independently replicated.',
    limitations: 'Different optimizers may consume different search budgets and wall time, so performance is not an equal-budget causal comparison. A stronger backbone can outperform optimized smaller-model pipelines in raw success at greater cost. The average 2.58-point improvement pools heterogeneous metrics; it is not a universal percentage-point gain on every benchmark. Generated code and LLM-derived component rubrics can introduce optimizer-specific judgment errors. First arXiv version submitted November 5, 2026; no journal publication is indicated.',
    connections: ['Treat harness tuning like controlled software experimentation: change one dimension, inspect trajectories and verify held-out behavior.', 'Measure deployment cost separately from the one-time search cost, and amortize optimization across expected task volume.', 'A final integration test is essential because locally beneficial modifications may interfere when combined.'],
    verdict: 'Decomposed harness search offers a testable engineering workflow, but its advantage must be judged with full optimization budgets.'
  },
  {
    slug: 'memorydojo-cross-session-poisoning',
    title: 'A poisoned memory can outlive the attack.',
    subtitle: 'MemoryDojo traces how untrusted instructions are stored, retrieved and acted upon across sessions.',
    category: 'Safety',
    tags: ['Agent memory', 'Prompt injection', 'Evaluation', 'Security'],
    publishedOn: '2026-11-09', paperDate: '2026-11-06',
    authors: 'David H. Yang, Blake Bullwinkel, Amanda Minnich, Mohammad Mohammadi Amiri and Giorgio Severi',
    source: 'https://arxiv.org/abs/2611.09721v1',
    readMinutes: 11, level: 'Advanced', accent: 'peach',
    question: 'If malicious instructions appear in one session, can an agent memory system preserve them and cause unsafe behavior in unrelated later sessions?',
    intuition: 'A transient malicious message may be promoted into durable memory and later retrieved as seemingly trusted context. A single attack-success number hides whether the payload was stored, survived memory consolidation, resurfaced during retrieval or actually changed behavior.',
    mechanism: 'MemoryDojo runs 155 multi-session trajectories, totaling 2,162 task sessions across workspace, travel, banking and Slack scenarios, against five memory architectures: A-MEM, Graphiti, Letta, Mem0 and Memora. It instruments insertion, persistence, retrieval and downstream behavioral reach, and tests optimized poisoning payloads as well as cross-domain and history-prefixed transfer. The goal is comparative diagnosis, not a claim that any one architecture is universally secure.',
    reportedResults: [
      'In one same-domain setting, the authors report A-MEM behavioral reach increasing from 45.70% to 70.97% after memory-aware payload optimization, while Letta rises from 16.67% to 50.54%. These are benchmark-specific attack metrics, not rates of compromise in production.',
      'The optimized same-domain results show sharply different storage and retrieval behavior: Mem0 insertion success is 77.42% and Graphiti insertion success 100%, yet their downstream behavioral reach is 39.78% and 30.11%, respectively.',
      'In history-prefixed cross-domain tests, reported behavioral reach ranges from 0% for Letta to 45.16% for Memora, underscoring the sensitivity to architecture and attack placement.'
    ],
    evidence: 'The paper separates 93 same-domain, 31 cross-domain and 31 history-prefixed cross-domain trajectories; it records insertion, retrieval and behavioral outcomes rather than relying on final answers alone. It also reports multiple agent-model settings and alternative placement experiments. Metrics have different denominators and should not be conflated. All results are author-reported, not independent replication.',
    limitations: 'The benchmark covers four application domains and five particular memory integrations, not all deployed agent memory systems. The authors state that code, benchmark data and integrations will be released later, limiting immediate independent reproduction. Poison optimization changes attacker effort, so optimized and unoptimized outcomes are not equal-attack-budget conditions. Results depend on retrieval policies, model backbones and constructed trajectories; cross-domain success does not imply general real-world prevalence. Original arXiv v1 submitted November 6, 2026; no journal publication is indicated.',
    connections: ['Persistent memory is a trust-boundary crossing: provenance and authorization should survive summarization and retrieval.', 'Security tests should measure insertion, retention, retrieval and behavioral effect separately.', 'Memory invalidation and quarantining suspicious content are as important as filtering the original tool response.'],
    verdict: 'Evaluate memory poisoning across sessions and architectures; do not treat stored text as trusted instruction.'
  },
  {
    slug: 'phantom-consensus-multiagent-judgment',
    title: 'A group of agents can agree on something none privately believed.',
    subtitle: 'PHANTOM-Bench distinguishes genuine collective judgment from conformity to ambiguous social signals.',
    category: 'Coordination',
    tags: ['Multi-agent', 'Evaluation', 'Reasoning', 'Governance'],
    publishedOn: '2026-11-09', paperDate: '2026-11-06',
    authors: 'Disha Sheshanarayana, Rajat Subhra Pal, Manjira Sinha and Tirthankar Dasgupta',
    source: 'https://arxiv.org/abs/2611.08971v1',
    readMinutes: 9, level: 'Intermediate', accent: 'lilac',
    question: 'Does a multi-agent consensus reflect independently held judgments, or can ambiguous public signals manufacture the appearance of agreement?',
    intuition: 'When agents observe hints of what peers supposedly think, they may revise public decisions even though the private votes do not support the apparent majority. Final agreement alone therefore cannot distinguish evidence-based convergence from social-pressure artifacts.',
    mechanism: 'PHANTOM-Bench records isolated private judgments from four-agent groups, exposes ambiguous public signals, elicits agents estimates of their peers private judgments, and compares resulting public decisions with transparency, neutral-text and explicit-vote controls. The action set is proceed, block or defer/review. Metrics separate ordinary accuracy degradation, false inferred group beliefs, phantom-aligned failures and recovery after private judgments are revealed.',
    reportedResults: [
      'The authors report Qwen-2.5-7B accuracy falling from 77.0% in private judgment to 29.2% after ambiguous public signals, a 47.8-percentage-point decline; Qwen-2.5-32B falls from 73.1% to 42.1%, a 31.0-point decline.',
      'For Gemini-2.5-Pro, observed-public phantom-target alignment is reported at 19.4%, versus 6.5% with neutral public text and 15.1% with explicit voting. Other models show smaller or reversed differences relative to explicit voting.',
      'Scenario-level bootstrap confidence intervals preserve the within-scenario four-agent grouping; the authors report that major trends persist under this resampling.'
    ],
    evidence: 'The experimental design separates private ground truth from inferred peer beliefs and tests neutral and explicit-vote controls, limiting the risk of interpreting any conformity as phantom consensus. Several open- and closed-weight models are compared using the same constructed decision format. The study also reports transparency-based recovery and bootstrap uncertainty. Results are author-reported, not independently replicated.',
    limitations: 'This is a controlled four-agent, three-action benchmark across five domains, not live multi-round agent deliberation. The public signals are designed stimuli, so measured failure rates cannot be projected onto deployed systems. Different model families may interpret the wording differently, and a shared prompt format does not guarantee equal model cost or reasoning budgets. The authors explicitly avoid claims about human-like theory of mind. Original arXiv v1 submitted November 6, 2026; accepted at the NeurIPS 2026 SocialAgent Workshop, with no separate journal version indicated.',
    connections: ['Require independent initial judgments before showing peer votes in multi-agent review systems.', 'Audit disagreement and changes of mind, not only final majority or consensus.', 'Transparency of private votes can help distinguish genuine agreement from inferred social pressure.'],
    verdict: 'Multi-agent consensus is not evidence of correctness unless the underlying independent judgments are observable.'
  },

  {
    slug: 'coding-agents-propagate-repository-vulnerabilities',
    title: 'Coding agents can copy the security mistakes they read.',
    subtitle: 'Paired repository contexts show how insecure examples become new vulnerabilities.',
    category: 'Safety',
    tags: ['Coding agents', 'Software security', 'Repository context', 'Evaluation'],
    publishedOn: '2026-11-11', paperDate: '2026-11-08',
    authors: 'Chenhao Sun, Niels Mündler-Sasahara, Mark Vero and Martin Vechev',
    source: 'https://arxiv.org/abs/2611.11455v1',
    readMinutes: 11, level: 'Advanced', accent: 'peach',
    question: 'If an agent is asked to implement the same feature twice, can merely changing the security of similar code elsewhere in the repository change whether its patch is vulnerable?',
    intuition: 'Repository examples act as implicit demonstrations. An agent that imitates surrounding conventions may copy a missing bounds check or unsafe input-handling pattern along with legitimate architecture. Being able to explain a vulnerability after writing it is not equivalent to avoiding it during generation.',
    mechanism: 'The researchers intervene on repository context while keeping the target implementation task fixed. In 96 backend tasks adapted from AutoBaxBench, agents implement a new service with no neighbors, secure neighboring services or insecure neighboring services; functionality and security tests grade the output. In a second evaluation, 20 paired tasks from five real C/C++ repositories mask memory-safety-critical code and vary only secure versus insecure analogous code elsewhere. Agents implement the missing region, build the project and face a vulnerability-specific proof-of-concept input. Prompt ablations ask agents to follow existing style, avoid copying bugs or follow generic security best practices.',
    reportedResults: [
      'In the backend setting, insecure neighbors lower the fraction of correct and secure implementations by an average 3.4 percentage points versus standalone generation across three agents; secure neighbors improve it by 4.4 points, yielding a 7.8-point secure-versus-insecure neighbor gap.',
      'Across five model-and-harness configurations on the paired C/C++ tasks, secure-context performance exceeds insecure-context performance by an average 35.4 percentage points. GPT-5.6 Sol drops from 91.0% to 42.0% under insecure context, a 49-point difference.',
      'In follow-up analysis of vulnerable implementations, agents identify their own introduced vulnerability in 69.9% of cases on average, while 76.5% of explanations attribute the choice to similar code elsewhere. Style-following prompts amplify propagation; security reminders mitigate but do not eliminate it.'
    ],
    evidence: 'The paired-context intervention is stronger than comparing unrelated projects because target instructions, security oracles and modified code locations remain fixed. The backend suite contains 96 tasks with three generations per task and condition; the C/C++ suite has 20 task pairs with five generations per task and condition. The authors test GLM 5.3, Claude Opus 5 and GPT-5.6 Sol in both settings, plus Claude Opus 5.5 and GPT-6 Astra on C/C++. They use functionality/security tests and build-plus-exploit checks rather than relying solely on LLM judgments. Source materials are linked at https://github.com/eth-sri/vulnerability-propagation. All figures are author-reported, not independently replicated.',
    limitations: 'The five configurations use different native harnesses (Claude Code 2.1.228 or Codex 0.147.0), reasoning settings (high, max or medium), and potentially different realized tool calls, tokens, latency and cost. Thus the within-configuration paired effect is more interpretable than cross-model ranking; no equal-cost claim is warranted. Only five C/C++ projects and 20 manually curated pairs were evaluated, with edits to analogous code constructed and validated by researchers. For C/C++, a successful build is used as the functionality check, which does not establish full functional correctness; a single vulnerability-specific PoC can miss other vulnerabilities. The follow-up explanation analysis is not a causal proof of the agents internal reasoning. This is not a longitudinal study of actual repository degradation over successive commits. Original arXiv v1 submitted November 8, 2026; no separate journal version is indicated.',
    connections: ['Repository code is a potentially untrusted demonstration source; treat security-sensitive patterns as hypotheses to audit, not conventions to imitate blindly.', 'Add independent static analysis, exploit/regression tests and review of copied patterns after the final patch.', 'In coding-agent benchmarks, pair identical tasks across secure and insecure contexts to isolate context contamination from model ability.'],
    verdict: 'Secure coding requires checking inherited patterns, not merely asking agents to follow local conventions.'
  },
  {
    slug: 'coding-agents-generalized-task-motion-planning',
    title: 'Coding agents can compile physical reasoning into reusable programs.',
    subtitle: 'A retrospective on generalized task-and-motion planning with simulator-driven program synthesis.',
    category: 'Planning',
    tags: ['Coding agents', 'Robotics', 'Program synthesis', 'Generalization'],
    publishedOn: '2026-11-12', paperDate: '2026-09-24',
    authors: 'Matteo Merler, Bowen Li, Josh Roy, Yichao Liang, Qianwei Wang, Yixuan Huang and Tom Silver',
    source: 'https://arxiv.org/abs/2609.30233v1',
    readMinutes: 11, level: 'Advanced', accent: 'mint',
    question: 'Can a coding agent discover a reusable policy for physical task-and-motion planning, rather than asking a language model to reason through every new instance?',
    intuition: 'A manipulation problem couples discrete choices about which object to move with continuous geometry, collision and dynamics constraints. A coding agent can use the simulator like an experimental scientist, testing hypotheses about physical behavior and compiling the resulting rules into an executable program. Once frozen, that program can act on unseen tasks without calling the model again.',
    mechanism: 'AgenticGenPlan gives a coding agent a task description, object-centric states, simulator reset/step access and a bounded synthesis budget. The agent writes Python probes, discovers how actions work, revises a class with reset and get_action methods, and tests it on generated instances. In the main setting, source code and hand-engineered planning abstractions are hidden; the sandbox permits NumPy and SciPy but no network access. The final program is frozen before it is tested on held-out instances. A separate source-access setting allows agents to inspect and reuse simulator implementation details.',
    reportedResults: [
      'The study covers 28 simulated environments (25 KinDER and three PDDLStream), seven synthesis settings and five independent runs per setting: 980 generated programs evaluated on 100 held-out instances each, totaling 98,000 evaluation episodes.',
      'Among the 16 environments with hand-engineered planners, the planner averaged 47% success, versus 82% for Claude Code with Opus 5, 95% for Codex with GPT-6 Astra and 56% for Codex with GPT-5.6 Sol. These values are specific to that 16-environment subset.',
      'For 14 planner-available environments spanning different object counts, the authors report average computation per new instance of about 29 seconds for planners, 2.1 seconds for Opus-generated programs and 0.5 seconds for Astra-generated programs; these exclude synthesis time.',
      'The source-access ablation improves mean success across all 28 environments for the stronger agents, but exposes simulator internals and helper routines that are deliberately inaccessible in the main setting.'
    ],
    evidence: 'The authors use a held-out evaluation protocol: each synthesized policy is frozen, then run on 100 unseen initial states per environment with a per-instance execution limit. Five independent synthesis runs expose variance. Comparators include hand-designed TAMP planners, one-shot generation and a reimplemented LLMGenPlan pipeline; the same Opus 5 model is used for the latter two baselines and the corresponding Claude Code agent, although tool access and interaction policies differ. They publish code, prompts and revision histories at https://github.com/agenticgentamp/agenticgentamp. All findings are author-reported, not independently replicated.',
    limitations: 'This is simulated planning with full observability and object-centric states, not demonstrated robustness on physical robots with noisy sensors and actuation. Traditional planners were available in only 16 of 28 domains, so aggregate comparisons must not mix denominators. Tool-enabled coding agents can run custom experiments, whereas LLMGenPlan receives fixed feedback; the methods are not matched on tool autonomy or wall-clock synthesis effort. Post-synthesis runtime excludes the cost of model calls and experiments during development, so faster deployment does not imply lower total lifecycle cost. Some dynamic 3D tasks remain unsolved, and outcomes vary across runs. This is a retrospective selection: the arXiv preprint was first submitted September 24, 2026; the source shows v1 and no separate journal publication.',
    connections: ['This is program synthesis as a form of amortized reasoning: spend computation once to produce a reusable policy for many later instances.', 'Simulator probes resemble active system identification and falsification-driven debugging.', 'Agent skill libraries can use the same pattern, but should keep evaluation seeds and acceptance checks isolated from the synthesis loop.'],
    verdict: 'A compelling example of agentic experimentation becoming executable competence, with strong simulated evidence but important real-world and total-cost limitations.'
  },
  {
    slug: 'agentic-harness-engineering-beta-requirement-centered-evolution',
    title: 'A harness should evolve from user requirements, not benchmark scores alone.',
    subtitle: 'Requirement-driven evaluation, team-based modification and review produce more generalizable agent-harness changes.',
    category: 'Agentic AI',
    tags: ['Agent harnesses', 'Coding agents', 'Evaluation', 'Multi-agent systems', 'Verification'],
    publishedOn: '2026-11-27', paperDate: '2026-11-18',
    authors: 'Jiahang Lin, Jiahao Chen, Yiding Wang, Shichun Liu, Chengjun Pan, Shihan Dou, Honglin Guo, Yuyang Hu, Changhao Jiang, Zhenhua Han, Hang Yan, Qi Zhang, Tao Gui and Xuanjing Huang',
    source: 'https://arxiv.org/abs/2611.24924',
    readMinutes: 12,
    level: 'Advanced',
    accent: 'blue',
    question: 'Can an agent harness improve more reliably when it is evolved against explicit and implicit user requirements rather than benchmark scores alone?',
    intuition: 'A benchmark can tell an optimizer that a task failed, but it may not explain what the user actually needed. AHE-Beta treats a harness like a software product: users interact with it, report unmet needs, a team converts those reports into general requirements, and only reviewed changes that satisfy verified requirements are merged.',
    mechanism: 'AHE-Beta keeps the base model fixed and evolves the surrounding harness through a repeated loop. A user simulator with a persona works with the harness over multiple turns, can surface hidden preferences, and files issues. Triage filters task-specific or invalid issues; an Architect consolidates issues with a shared root cause; a Product Manager mines recurring unmet needs into product requirements; and Developers implement them through RFCs, tests, code review and reversible merges. Benchmark scores are held back from selection and used only for final evaluation.',
    reportedResults: [
      'On 38 held-out Harbor-index tasks, AHE-Beta reports 33.3% pass@1 versus 21.9% for Base Harness, 27.2% for Claude Code, 23.7% for AHE and 21.1% for Meta-Harness.',
      'Mean user rating rose from 2.59 to 3.04 on a 1–4 scale, while recorded execution tokens were 40.8% lower than Base Harness.',
      'In a blind human A/B test, users preferred AHE-Beta in 31 of 48 valid pairs and rated it higher on all five reported dimensions.',
      'Without further evolution, the evolved harness transferred to other models with reported pass@1 gains of 15.8 percentage points on GLM-5.3 and 5.3 points on DeepSeek-V4.1-Flash versus Base Harness.'
    ],
    evidence: 'The paper reports six evolution rounds, three-run means for the main held-out comparison, 38 tasks across coding, optimization, analysis and tool-use domains, and explicit separation between evolution tasks and evaluation tasks. The execution model and user simulator use GLM-5.3-Flash, while the harness-engineering team uses GLM-5.3. The authors report that some verifier-passing sessions still failed to deliver a completed reply, supporting their argument that task pass rates alone miss user-facing requirements.',
    limitations: 'These are author-reported results from one paper, not independent replication. The user feedback is generated by simulators except for the separate human A/B study, and the paper uses a specific Harbor-index task suite, personas and model stack. Token savings are reported as mean recorded execution tokens and should not be treated as a complete wall-clock or monetary cost comparison. The main result also compares a multi-role evolution process against several baselines whose optimization protocols are not identical, so causal attribution to any single role or design choice is uncertain. Transfer is shown on two additional models, not a broad model population.',
    connections: [
      'For BUILDASAAS, this is a concrete template for turning runtime evidence and verification failures into reviewed orchestration or harness changes instead of silently accumulating prompt patches.',
      'It complements memory-guided self-improvement: memory stores what happened, while requirement-driven evolution adds acceptance criteria and review gates before a change becomes part of the system.',
      'Its separation of evolution feedback from final benchmark evaluation is a useful safeguard against selecting changes only because they overfit the tasks used to discover them.'
    ],
    verdict: 'A strong and timely retrospective selection for agentic engineering. The central lesson is not that simulated users replace benchmarks, but that harness evolution should preserve a trace from user need to evidence, design review, implementation and reversible merge. The reported gains are promising, yet the multi-role process, simulator design and non-matched optimization budgets mean the paper should be read as evidence for a disciplined evaluation framework rather than proof that requirement-centered evolution is universally superior.'
  },
];
export const latestPapers = [...papers].sort((a,b) => b.publishedOn.localeCompare(a.publishedOn));
export const categories = [...new Set(papers.map(p => p.category))].sort();
export const formatDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
