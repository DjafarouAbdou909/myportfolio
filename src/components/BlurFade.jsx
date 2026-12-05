import { useEffect, useRef, useState } from 'react';

export default function BlurFade({ delay = 0, className = '', children, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { rootMargin: '-40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`blur-fade${visible ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={{ '--delay': `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
