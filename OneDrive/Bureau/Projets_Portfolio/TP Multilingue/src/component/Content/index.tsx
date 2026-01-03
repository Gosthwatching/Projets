import { useTranslation } from 'react-i18next';
import './Content.css';

const characters = [
  'Legolas', 'Aragorn', 'Gandalf',
  'Frodo', 'Sam', 'Gimli',
  'Merry', 'Boromir', 'Pippin'
];

export default function Content() {
  const { t } = useTranslation();

  return (
    <main>
      <div>
        <button>{t('button.tolo')}</button>
        <button>{t('button.aragorn')}</button>
      </div>

      <h2>{t('section.title')}</h2>
      <div className="grid">
        {characters.map((name) => (
          <div key={name} className="character">
            <img src={`/assets/${name.toLowerCase()}.jpg`} alt={name} />
            <p>{name}</p>
          </div>
        ))}
      </div>

      <div className="cta">
        <p>{t('cta.question')}</p>
        <p>{t('cta.answer')}</p>
        <button>{t('button.join')}</button>
      </div>
    </main>
  );
}