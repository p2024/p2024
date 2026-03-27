const plans = [
  { name: 'Free', price: '₹0', features: ['5 document drafts / month', 'Basic AI chat', 'Community support'] },
  { name: 'Pro', price: '₹999/mo', features: ['Unlimited drafts', 'Advanced AI legal chat', 'Priority support', 'Template library access'] }
];

export default function PricingPage() {
  return (
    <main className="container section">
      <h1>Pricing</h1>
      <div className="grid-3" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {plans.map((plan) => (
          <article key={plan.name} className="card">
            <h2>{plan.name}</h2>
            <p style={{ fontSize: '2rem', margin: '.5rem 0' }}>{plan.price}</p>
            <ul>
              {plan.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button className="btn btn-primary">Choose {plan.name}</button>
          </article>
        ))}
      </div>
    </main>
  );
}
