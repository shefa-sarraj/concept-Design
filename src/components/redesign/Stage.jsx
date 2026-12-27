import { useRef } from 'react';
import { useLang } from '../../lib/prefs';
import { useMirror } from './useMirror';
import { H } from './useStage';

/**
 * One laptop section: its 1440×900 board, scaled by useStageFit(). In Arabic the board is mirrored,
 * unless keep is set: then it keeps the English layout and only its text reads right to left.
 */
export default function Stage({ fit, tone = '#F4EDE2', keep = false, children }) {
  const { k, bleed } = fit;
  const board = useRef(null);
  useMirror(board, useLang() === 'ar');
  return (
    <div className="rd-frame" style={{ height: H * k, background: tone }}>
      <div
        className="rd-stage"
        style={{ transform: `scale(${k})`, left: bleed * k, '--bleed': `${bleed}px` }}
      >
        <div className={keep ? 'rd-board keep' : 'rd-board'} ref={board}>
          {children}
        </div>
      </div>
    </div>
  );
}
