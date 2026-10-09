import { useEffect, useState } from 'react';

const getSize = () => ({ width: window.innerWidth, height: window.innerHeight });

export default function useWindowSize() {
    const [size, setSize] = useState(getSize);

    useEffect(() => {
        const onResize = () => setSize(getSize());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    return size;
}
