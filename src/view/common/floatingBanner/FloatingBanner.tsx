import { useEffect, useState } from 'react';
import { MdClose } from 'react-icons/md';

const bannerImages = Object.values(import.meta.glob('../../../../public/banners/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default'
})) as string[];

export function FloatingBanner() {
    const [imageIndex, setImageIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if (bannerImages.length === 0) return;

        const interval = window.setInterval(() => {
            setImageIndex((current) => (current + 1) % bannerImages.length);
            setIsVisible(true);
        }, 30000);

        return () => window.clearInterval(interval);
    }, []);

    if (bannerImages.length === 0 || !isVisible) return null;

    return (
        <aside
            aria-label="Featured promotion"
            className="floating-banner"
            style={{
                position: 'fixed',
                right: '10px',
                top: '44%',
                zIndex: 9997,
                width: 'min(220px, calc(100vw - 150px))',
                transform: 'translateY(-50%)',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.28)',
                border: '2px solid rgba(255, 255, 255, 0.9)',
                animation: 'fadeInUp 0.45s ease'
            }}
        >
            <button
                type="button"
                onClick={() => setIsVisible(false)}
                aria-label="Close promotion"
                style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    borderRadius: '50%',
                    background: 'rgba(15, 23, 42, 0.78)',
                    color: '#fff',
                    cursor: 'pointer',
                    zIndex: 2
                }}
            >
                <MdClose size={17} />
            </button>

            <img
                src={bannerImages[imageIndex]}
                alt="Ceylon Visit Tours promotion"
                style={{
                    display: 'block',
                    width: '100%',
                    maxHeight: '320px',
                    objectFit: 'cover'
                }}
            />
        </aside>
    );
}
