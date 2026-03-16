import './App.css'

export default function App() {
  return (
    <div className="page">
      <nav className="navbar">
        <div className="logo">⚡ CloudOps</div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#lambda">Lambda</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="hero" className="hero">
        <div className="hero-content">
          <h1>Serverless at Scale</h1>
          <p>Enterprise-grade infrastructure powered by AWS Lambda. Build, deploy, and scale without managing servers.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-outline">View Docs</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="lambda-icon">λ</div>
        </div>
      </section>

      <section id="features" className="features">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Instant Deploy</h3>
            <p>Push code and go live in seconds with zero-config Lambda deployments.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-Time Metrics</h3>
            <p>Monitor invocations, latency, and errors with built-in dashboards.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure by Default</h3>
            <p>IAM policies, VPC integration, and encryption at rest out of the box.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Pay Per Use</h3>
            <p>Only pay for compute time consumed. No idle costs, no surprises.</p>
          </div>
        </div>
      </section>

      <section id="lambda" className="lambda-section">
        <div className="lambda-content">
          <h2>Powered by AWS Lambda</h2>
          <p>Run code in response to events without provisioning or managing servers. Our platform abstracts the complexity so your team can focus on shipping features.</p>
          <div className="lambda-stats">
            <div className="stat">
              <span className="stat-number">99.99%</span>
              <span className="stat-label">Uptime SLA</span>
            </div>
            <div className="stat">
              <span className="stat-number">&lt;50ms</span>
              <span className="stat-label">Cold Start</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Concurrent Executions</span>
            </div>
          </div>
        </div>
        <div className="code-block">
          <div className="code-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="code-title">handler.js</span>
          </div>
          <pre className="code-body">{`export const handler = async (event) => {
  const { name } = JSON.parse(event.body);

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: \`Hello, \${name}!\`,
      timestamp: Date.now(),
    }),
  };
};`}</pre>
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">⚡ CloudOps</div>
            <p>Enterprise serverless infrastructure.</p>
          </div>
          <div className="footer-links">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#lambda">Lambda</a>
            <a href="#hero">Pricing</a>
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            <a href="#hero">About</a>
            <a href="#hero">Careers</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 CloudOps Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
