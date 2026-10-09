/* 헤더 메뉴 (PC 메뉴 / 태블릿·모바일 메뉴 공통) */
export const MENUS = [
    {
        strong: 'New',
        label: 'Product',
        pcLabel: 'product',
        subClass: 'new_prod',
        subs: ['신메뉴/리뉴얼'],
    },
    {
        strong: 'ORION',
        label: 'Brand',
        subClass: 'orion_brand',
        subs: ['Product Info', 'CF'],
    },
    {
        strong: 'Customer',
        subClass: 'customer',
        tabClass: 'tab_main_2',
        tabSubClass: 'tab_sub_2',
        subs: ['고객소리(VOC)', '불만접수(Claim)', '의견접수(Idea)', '자주묻는질문', '영업소위치'],
    },
    {
        strong: 'Company',
        subClass: 'orion_brand',
        tabClass: 'tab_main_2',
        tabSubClass: 'tab_sub_2',
        subs: ['오리온소개', '역사관', '사업영역', 'IR정보', 'PR정보', '오시는길'],
    },
    {
        strong: 'ORION',
        label: 'Recruit',
        subClass: 'orion_brand',
        subs: ['채용공고'],
    },
];
