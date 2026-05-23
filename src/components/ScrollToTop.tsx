import { useEffect } from 'react';

interface ScrollToTopProps {
  trigger: string;
}

export default function ScrollToTop({ trigger }: ScrollToTopProps) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [trigger]);

  return null;
}
