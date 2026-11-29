import { StatusIcon } from "./components/StatusIcon";
import { StatusForm } from "./components/StatusForm";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AI Business OS",
  inLanguage: "en",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="hero reveal">
        <div className="container">
          <h1>AI Business OS — Deployment Verification</h1>
          <p className="hero-sub">
            This site exists to verify that an AI Business OS deployment is
            live, secure, and operating as intended. It states only confirmed
            facts about itself; it does not describe products, services, or
            an audience beyond this verification purpose.
          </p>
          <a className="btn btn-primary" href="#status">
            <StatusIcon label="Operational" /> View status
          </a>
        </div>
      </section>

      <section id="status" className="container panel status-panel">
        <h2>Status</h2>
        <ul className="status-list">
          <li>
            <StatusIcon label="Secure" /> Secure delivery over HTTPS
          </li>
          <li>
            <StatusIcon label="Verified" /> Meta tags present
          </li>
          <li>
            <StatusIcon label="Modern" /> Built on a modern framework
          </li>
        </ul>
      </section>

      <section id="status-form" className="container panel form-section">
        <h2>Report an issue or ask a question</h2>
        <p className="form-scope">
          This form is scoped to status reports and questions about this
          verification deployment only.
        </p>
        <StatusForm />
      </section>
    </>
  );
}
