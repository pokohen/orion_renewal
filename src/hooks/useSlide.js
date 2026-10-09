import { useEffect, useRef } from 'react';

/* jQuery slideDown / slideUp 대체 : open 값이 바뀔 때마다 높이를 애니메이션 */
export default function useSlide(ref, open, duration = 400) {
    const mounted = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // 첫 렌더에서는 CSS(display: none) 상태 그대로 둔다
        if (!mounted.current) {
            mounted.current = true;
            return;
        }

        const props = ['height', 'paddingTop', 'paddingBottom'];
        const read = () => {
            const cs = getComputedStyle(el);
            return Object.fromEntries(props.map((p) => [p, cs[p]]));
        };
        const empty = Object.fromEntries(props.map((p) => [p, '0px']));

        // 진행 중인 애니메이션은 현재 위치에서 멈추고 이어서 진행 (jQuery stop())
        const visible = getComputedStyle(el).display !== 'none';
        const from = visible ? read() : empty;
        el.getAnimations().forEach((a) => a.cancel());

        el.style.display = 'block';
        el.style.overflow = 'hidden';
        const to = open ? read() : empty;

        const anim = el.animate([from, to], { duration, easing: 'ease-in-out' });
        anim.onfinish = () => {
            el.style.overflow = '';
            if (!open) el.style.display = '';
        };
    }, [ref, open, duration]);
}
