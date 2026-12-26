import { H } from './useStage';

/** One laptop section: its 1440×900 board, scaled by useStageFit(). */
export default function Stage({ fit, tone = '#F4EDE2', children }) {
  const { k, bleed } = fit;
  return (
    <div className="rd-frame" style={{ height: H * k, background: tone }}>
      <div
        className="rd-stage"
        style={{ transform: `scale(${k})`, left: bleed * k, '--bleed': `${bleed}px` }}
      >
        {children}
      </div>
    </div>
  );
}
