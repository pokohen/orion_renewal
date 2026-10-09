import { useLayoutEffect, useRef, useState } from 'react';

import { MENUS } from '../data/menu';
import useSlide from '../hooks/useSlide';
import MenuLabel from './MenuLabel';

import hamImg from '../assets/img/common/ham.png';
import closeImg from '../assets/img/common/close.png';
import logoImg from '../assets/img/common/OrionLogo.png';

const ACTIVE_STYLE = { color: '#e3051a' };

export default function Header({ windowWidth }) {
    const [pcOpen, setPcOpen] = useState(false);
    const [tabOpen, setTabOpen] = useState(false);
    const [pcHover, setPcHover] = useState(null);
    const [tabHover, setTabHover] = useState(null);
    const [subMenuWidth, setSubMenuWidth] = useState();

    const pcMenuRef = useRef(null);
    const pcHiddenRef = useRef(null);
    const tabMenuRef = useRef(null);

    useSlide(pcHiddenRef, pcOpen, 400);
    useSlide(tabMenuRef, tabOpen, 500);

    // 서브 메뉴 폭을 상단 메뉴 폭에 맞춘다
    useLayoutEffect(() => {
        setSubMenuWidth(pcMenuRef.current.offsetWidth);
    }, [windowWidth]);

    return (
        <header onMouseLeave={() => setPcOpen(false)}>
            <div className="menu_wrap">
                <div className="tab_ham">
                    <img
                        src={tabOpen ? closeImg : hamImg}
                        alt="ham"
                        className="ham"
                        onClick={() => setTabOpen((v) => !v)}
                    />
                </div>
                <div className="logo_box">
                    <a href="#"><img src={logoImg} alt="OrionLogo" className="logo" /></a>
                </div>
                <ul className="pc_menu" ref={pcMenuRef}>
                    {MENUS.map((menu, i) => (
                        <li className="pc_menu_li" key={i}>
                            <a
                                href="#"
                                style={pcHover === i ? ACTIVE_STYLE : undefined}
                                onMouseEnter={() => setPcOpen(true)}
                            >
                                <MenuLabel strong={menu.strong} label={menu.pcLabel ?? menu.label} />
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="lang_box">
                    <a href="#" className="mr10">Korean</a> |{' '}
                    <a href="#" className="ml10">English</a>
                </div>
            </div>

            <div className="pc_hidden_menu" ref={pcHiddenRef}>
                <ul className="pc_sub_menu" style={{ width: subMenuWidth }}>
                    {MENUS.map((menu, i) => (
                        <li
                            className={`sub_menu_li ${menu.subClass}`}
                            key={i}
                            onMouseEnter={() => setPcHover(i)}
                            onMouseLeave={() => setPcHover(null)}
                        >
                            {menu.subs.map((sub) => (
                                <a href="#" key={sub}>{sub}</a>
                            ))}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="tab_menu" ref={tabMenuRef}>
                <div className="tab_menu_box">
                    <ul className="tab_main_menu">
                        {MENUS.map((menu, i) => (
                            <li className={`tab_main_li ${menu.tabClass ?? ''}`} key={i}>
                                <a href="#" style={tabHover === i ? ACTIVE_STYLE : undefined}>
                                    <MenuLabel strong={menu.strong} label={menu.label} />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <ul className="tab_sub_menu">
                        {MENUS.map((menu, i) => (
                            <li
                                className={`tab_sub_li ${menu.tabSubClass ?? ''}`}
                                key={i}
                                onMouseEnter={() => setTabHover(i)}
                                onMouseLeave={() => setTabHover(null)}
                            >
                                {menu.subs.map((sub) => (
                                    <p key={sub}><a href="#">{sub}</a></p>
                                ))}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
}
