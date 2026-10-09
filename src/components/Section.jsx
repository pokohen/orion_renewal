import { forwardRef } from 'react';

const Section = forwardRef(function Section({ data, index, height, textWidth }, ref) {
    return (
        <section className={data.className} ref={ref} style={{ height }}>
            <div className="bg_box"></div>

            <div className={`text_box t_box_${index + 1}`} style={{ width: textWidth }}>
                {data.littleTitle && <div className="little_title">{data.littleTitle}</div>}

                <div className="title">{data.title}</div>

                <div className="detail">
                    {data.detail[0]}
                    <br />
                    {data.detail[1]}
                </div>

                <div className="moreTo">
                    <a href="#">더 알아보기</a>
                </div>
            </div>
        </section>
    );
});

export default Section;
