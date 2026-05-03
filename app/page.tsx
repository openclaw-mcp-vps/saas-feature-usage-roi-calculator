export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          SaaS Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate the ROI of<br />
          <span className="text-[#58a6ff]">Every Product Feature</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your analytics stack, input dev costs, and instantly see which features earn their keep — and which ones don&apos;t.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $16/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Mock dashboard preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-3 h-3 rounded-full bg-[#f85149]"></div>
            <div className="w-3 h-3 rounded-full bg-[#e3b341]"></div>
            <div className="w-3 h-3 rounded-full bg-[#3fb950]"></div>
            <span className="ml-3 text-xs text-[#6e7681]">FeatureROI Dashboard</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-5">
            {[
              { label: "Top Feature ROI", value: "847%", color: "text-[#3fb950]" },
              { label: "Avg Feature ROI", value: "312%", color: "text-[#58a6ff]" },
              { label: "Underperforming", value: "3", color: "text-[#f85149]" }
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0d1117] rounded-lg p-3 text-center">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-[#6e7681] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { name: "Onboarding Flow", roi: 847, width: "w-full" },
              { name: "CSV Export", roi: 420, width: "w-1/2" },
              { name: "Team Collaboration", roi: 210, width: "w-1/4" },
              { name: "Custom Themes", roi: -12, width: "w-1/12", neg: true }
            ].map((f) => (
              <div key={f.name} className="flex items-center gap-3">
                <span className="text-xs text-[#8b949e] w-36 shrink-0">{f.name}</span>
                <div className="flex-1 bg-[#21262d] rounded h-4 overflow-hidden">
                  <div
                    className={`h-full rounded ${f.neg ? "bg-[#f85149]" : "bg-[#58a6ff]"} ${f.width}`}
                  ></div>
                </div>
                <span className={`text-xs font-mono w-14 text-right ${f.neg ? "text-[#f85149]" : "text-[#3fb950]"}`}>
                  {f.roi > 0 ? "+" : ""}{f.roi}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$16</div>
          <div className="text-[#6e7681] text-sm mb-6">per month</div>
          <ul className="text-sm text-[#8b949e] space-y-3 mb-8 text-left">
            {[
              "Unlimited features tracked",
              "Google Analytics & Mixpanel sync",
              "Dev cost input & ROI charts",
              "Actionable insights dashboard",
              "CSV export & team sharing",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial. No credit card needed.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which analytics platforms do you support?",
              a: "We currently support Google Analytics 4 and Mixpanel. Amplitude and Segment integrations are coming soon."
            },
            {
              q: "How do I input development costs?",
              a: "You manually enter dev hours and hourly rates per feature. FeatureROI then correlates this with usage data to compute ROI automatically."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} FeatureROI. All rights reserved.
      </footer>
    </main>
  );
}
