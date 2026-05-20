import './SectionHeader.css';

/**
 * Reusable section label + title block.
 *
 * Props:
 *  - label   {string}  Small uppercase monospace label (e.g. "01. About")
 *  - title   {string}  Large display title — wrap a word in ** for stroke style, e.g. "My **Work**"
 *  - center  {boolean} Center-aligns the label (removes trailing line)
 */
export default function SectionHeader({ label, title, center = false }) {
  // Parse **word** → <em>word</em>
  const parsedTitle = title.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <em key={i}>{part.slice(2, -2)}</em>;
    }
    return part;
  });

  return (
    <div className="sh-wrapper">
      <div className={`section-label ${center ? 'section-label--center' : ''}`}>
        {label}
      </div>
      <h2 className="section-title">{parsedTitle}</h2>
    </div>
  );
}
