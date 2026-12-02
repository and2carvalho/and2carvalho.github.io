type Locale = "pt" | "en";

const content = {
  pt: {
    label: "UM POUCO SOBRE MIM",
    title: "A vida também acontece fora da tela.",
    description: "Música, mar e natureza fazem parte do meu jeito de recarregar as ideias e encontrar novos ritmos.",
    interests: ["Música", "Mar", "Natureza"],
  },
  en: {
    label: "A LITTLE ABOUT ME",
    title: "Life happens away from the screen, too.",
    description: "Music, the sea and time in nature help me recharge and find a fresh perspective.",
    interests: ["Music", "The sea", "Nature"],
  },
};

export function PersonalSection({ locale }: { locale: Locale }) {
  const data = content[locale];
  return (
    <section id="personal" className="personal-section" aria-labelledby="personal-title" data-reveal>
      <div className="container personal-layout">
        <div>
          <p className="section-kicker">{data.label}</p>
          <h2 id="personal-title">{data.title}</h2>
        </div>
        <div className="personal-copy">
          <p>{data.description}</p>
          <ul className="personal-interests" aria-label={locale === "pt" ? "Interesses pessoais" : "Personal interests"}>
            {data.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
