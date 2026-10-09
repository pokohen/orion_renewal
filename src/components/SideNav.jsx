import { Fragment } from 'react';

import { SECTIONS } from '../data/sections';

export default function SideNav({ active, onSelect }) {
    return (
        <ul className="left_go">
            {SECTIONS.map((sec, i) => (
                <li
                    key={sec.className}
                    className={`left_go_list ${active === i ? sec.navClass : ''}`}
                    onClick={() => onSelect(i)}
                >
                    {i + 1}
                    <p className="go_detail">
                        {sec.navLabel.map((line, j) => (
                            <Fragment key={j}>
                                {j > 0 && <br />}
                                {line}
                            </Fragment>
                        ))}
                    </p>
                </li>
            ))}
        </ul>
    );
}
