export default function MenuLabel({ strong, label }) {
    return (
        <>
            <span className={label ? 'strong mr10' : 'strong'}>{strong}</span>
            {label}
        </>
    );
}
