import { BadgeCheck, Leaf, Gem, MessageCircle } from 'lucide-react';

const values = [
  {
    icon: BadgeCheck,
    title: 'DOH Compliant',
    text: 'All Regulator products adhere to regulations put in place by the Department of Health.'
  },
  {
    icon: Leaf,
    title: 'Pesticide Free',
    text: 'Have peace of mind knowing Regulator products are 100% pesticide free.'
  },
  {
    icon: Gem,
    title: 'Great Value',
    text: 'The perfect intersection of quality and price.'
  },
  {
    icon: MessageCircle,
    title: 'Community',
    text: 'Join our Discord with more than 1k members and have direct access to us for questions.'
  }
];

export function ValueCards() {
  return (
    <section className="section">
      <div className="sectionHeader">
        <p className="eyebrow">Why Regulator</p>
        <h2>Clean, compliant, and not trying to rob your wallet.</h2>
      </div>
      <div className="valueGrid">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <article className="valueCard" key={value.title}>
              <Icon aria-hidden="true" />
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
