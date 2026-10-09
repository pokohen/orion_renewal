import { forwardRef } from 'react';

const Footer = forwardRef(function Footer(props, ref) {
    return (
        <footer ref={ref}>
            <div className="site_map">
                <a href="#" className="mr10">법적고지</a>|
                <a href="#" className="mr10 ml10">개인정보취급방침</a>|
                <a href="#" className="ml10">이메일주소수집거부</a>
            </div>

            <div className="addr">
                서울시 용산구 백범로 90다길 13 / 전화번호 : 02-710-6000 / 상담실 : 080-023-5700 (수신자 부담) /{' '}
                <br />
                제품 구입 문의 : 02-710-6083 orionmaster@orionworld.com
            </div>

            <div className="copy">ⓒ COPYRIGHT ORION CORP. ALL RIGHT RESERVED.</div>
        </footer>
    );
});

export default Footer;
