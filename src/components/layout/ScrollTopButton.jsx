import { faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import { cn } from '../../lib/cn';
import Icon from '../ui/Icon';

/** Round gold button that appears after 400px of scrolling and scrolls smoothly back to the top. */
export default function ScrollTopButton() {
  const visible = useScrolledPast(400);

  return (
    <button
      type="button"
      aria-label="الرجوع للأعلى"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn(
        'fixed bottom-[30px] left-[30px] z-[999] flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-[50%] border-none bg-gold-gradient text-[1rem] leading-[normal] text-black shadow-[0_10px_30px_var(--color-gold-50)] trans hover:[transform:translateY(-4px)]',
        visible
          ? '[transform:translateY(0)] opacity-100'
          : '[transform:translateY(20px)] opacity-0',
      )}
    >
      <Icon icon={faChevronUp} />
    </button>
  );
}
