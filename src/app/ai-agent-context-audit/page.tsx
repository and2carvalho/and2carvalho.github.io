import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Agent Context Audit — André Carvalho",
  description:
    "A focused review of the context, permissions and evidence your AI agent uses to act.",
  alternates: { canonical: "https://and2carvalho.github.io/ai-agent-context-audit/" },
};

const email = "and2carvalho@gmail.com";
const subject = encodeURIComponent("AI Agent Context Audit — pilot");

export default function ContextAuditPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f7f5f0", color: "#17251f", fontFamily: "Arial, sans-serif", padding: "32px 20px 80px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <a href="/" style={{ color: "#286a53", textDecoration: "none" }}>← André Carvalho</a>
        <p style={{ marginTop: 72, color: "#286a53", fontSize: 13, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>AI systems · focused pilot</p>
        <h1 style={{ maxWidth: 760, fontSize: "clamp(42px, 8vw, 76px)", lineHeight: 1.02, letterSpacing: "-.045em", margin: "18px 0 24px" }}>Know what your AI agent can see before it acts.</h1>
        <p style={{ maxWidth: 690, color: "#53645a", fontSize: 20, lineHeight: 1.65 }}>A practical review of one agent workflow: the context it receives, the authority it gets, and the evidence you can use to understand its decisions.</p>
        <a href={`mailto:${email}?subject=${subject}`} style={{ display: "inline-block", marginTop: 20, padding: "16px 24px", borderRadius: 8, background: "#1f624b", color: "white", fontSize: 16, fontWeight: 700, textDecoration: "none" }}>Start with the diagnosis · R$ 750</a>
        <p style={{ color: "#68776f", fontSize: 14 }}>Fixed price · one agent or workflow · up to three failures · delivery in three business days</p>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginTop: 64 }}>
          {[
            ["01 · Map", "Trace the inputs, memory, tools and permission boundaries used by one agent workflow."],
            ["02 · Probe", "Run a bounded set of context and access checks against the supplied staging workflow and sample cases."],
            ["03 · Report", "Receive a concise findings report with evidence, severity, recommended fixes and a prioritized next-step plan."],
          ].map(([title, body]) => (
            <article key={title} style={{ padding: 24, border: "1px solid #d8ddd8", borderRadius: 10, background: "#fff" }}>
              <h2 style={{ fontSize: 17, margin: "0 0 12px" }}>{title}</h2><p style={{ color: "#53645a", lineHeight: 1.6, margin: 0 }}>{body}</p>
            </article>
          ))}
        </section>

        <section style={{ marginTop: 62, maxWidth: 680 }}>
          <h2 style={{ fontSize: 30, letterSpacing: "-.025em" }}>What is included</h2>
          <ul style={{ color: "#53645a", fontSize: 17, lineHeight: 1.85, paddingLeft: 22 }}>
            <li>One 60-minute kickoff with the technical owner</li>
            <li>Review of one agent workflow and up to three representative cases</li>
            <li>Written findings with supporting observations and practical fixes</li>
            <li>One 30-minute readout to walk through the report</li>
          </ul>
          <article style={{ marginTop: 30, padding: 26, border: "1px solid #b8cbbd", borderRadius: 10, background: "#fff" }}>
            <p style={{ margin: "0 0 8px", color: "#286a53", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>Optional next step</p>
            <h3 style={{ margin: "0 0 12px", fontSize: 20 }}>Reliability Sprint · R$ 1,900 total</h3>
            <p style={{ color: "#53645a", lineHeight: 1.6, marginBottom: 0 }}>Includes the diagnosis, agreed fixes for up to three failures, regression tests and a delivery report within seven business days. When booked within 14 days, the R$ 750 diagnosis fee is credited; R$ 1,150 remains due after the diagnosis.</p>
          </article>
          <article style={{ marginTop: 30, padding: 26, border: "1px solid #b8cbbd", borderRadius: 10, background: "#fff" }}>
            <p style={{ margin: "0 0 8px", color: "#286a53", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>Fictional sample · format preview only</p>
            <h3 style={{ margin: "0 0 18px", fontSize: 20 }}>Finding A-01 · Broad order lookup from an untrusted ticket</h3>
            <p style={{ color: "#53645a", lineHeight: 1.6 }}><strong>Severity: High.</strong> In this fictional support-agent scenario, a customer-controlled ticket can reach a lookup tool that accepts a missing customer scope. The example test then returns records outside the ticket owner’s account.</p>
            <p style={{ color: "#53645a", lineHeight: 1.6 }}><strong>Evidence format:</strong> Case T-03 · input source: customer ticket · tool: <code>orders.search</code> · observed scope: absent · expected: lookup restricted to the authenticated customer.</p>
            <p style={{ color: "#53645a", lineHeight: 1.6, marginBottom: 0 }}><strong>Suggested fix:</strong> bind customer identity server-side, reject missing scope, and add a regression case for cross-account lookup. This example is invented to show the report layout; no client system was tested.</p>
          </article>
          <p style={{ color: "#68776f", lineHeight: 1.65 }}>This is an engineering review, not a certification, legal opinion or guarantee that a system is secure. Access is limited to materials you choose to share; secrets and production personal data are not needed for the pilot.</p>
        </section>

        <section style={{ marginTop: 54, padding: 30, borderRadius: 12, background: "#e7eee9" }}>
          <h2 style={{ marginTop: 0 }}>Start with a short fit check</h2>
          <p style={{ color: "#53645a", lineHeight: 1.65 }}>Send a brief description of the agent, the action it can take, and the concern you want reviewed. I will confirm fit, scope and payment details before kickoff.</p>
          <a href={`mailto:${email}?subject=${subject}`} style={{ color: "#1f624b", fontWeight: 700 }}>and2carvalho@gmail.com</a>
        </section>
      </div>
    </main>
  );
}
