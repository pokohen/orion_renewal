import { useEffect, useRef, useState } from 'react';

import Header from './components/Header';
import SideNav from './components/SideNav';
import Section from './components/Section';
import Footer from './components/Footer';
import { SECTIONS } from './data/sections';
import useWindowSize from './hooks/useWindowSize';
import { animateScroll, offsetTop } from './utils/scroll';

const NAV_OFFSET = 500; // 섹션 상단보다 이만큼 먼저 내비게이션 색상 전환
const WHEEL_DURATION = 500;

export default function App() {
    const { width, height } = useWindowSize();
    const [active, setActive] = useState(0);

    const sectionRefs = useRef([]);
    const footerRef = useRef(null);

    /* 스크롤 위치에 따라 왼쪽 내비게이션 활성화 */
    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            let idx = 0;
            sectionRefs.current.forEach((el, i) => {
                if (i > 0 && y >= offsetTop(el) - NAV_OFFSET) idx = i;
            });
            setActive(idx);
        };

        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [height]);

    /* 마우스 휠 : 한 번에 한 섹션씩 이동 */
    useEffect(() => {
        let scrolling = false;
        let lastWheel = 0;

        const onWheel = (e) => {
            const sections = sectionRefs.current;
            const idx = sections.findIndex((el) => el.contains(e.target));
            if (idx === -1) return;

            e.preventDefault();

            const now = performance.now();
            if (scrolling || now - lastWheel < WHEEL_DURATION) return;
            lastWheel = now;

            let target = null;
            if (e.deltaY > 0) {
                target = offsetTop(sections[idx + 1] ?? footerRef.current);
            } else if (e.deltaY < 0 && window.scrollY !== 0) {
                target = idx > 0 ? offsetTop(sections[idx - 1]) : 0;
            }
            if (target === null) return;

            scrolling = true;
            animateScroll(target, WHEEL_DURATION, () => {
                scrolling = false;
            });
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        return () => window.removeEventListener('wheel', onWheel);
    }, []);

    /* 왼쪽 내비게이션 클릭 */
    const goToSection = (i) => {
        animateScroll(offsetTop(sectionRefs.current[i]), 400);
    };

    return (
        <div className="wrap">
            <Header windowWidth={width} />

            <SideNav active={active} onSelect={goToSection} />

            {SECTIONS.map((sec, i) => (
                <Section
                    key={sec.className}
                    ref={(el) => (sectionRefs.current[i] = el)}
                    data={sec}
                    index={i}
                    height={height}
                    textWidth={width * 0.7}
                />
            ))}

            <Footer ref={footerRef} />
        </div>
    );
}
