const { useState, useRef, useEffect } = wp.element;

const __ = (text) => wp.i18n.__(text, 'all-in-one-wp-sticky-anything');

// Copy text to the clipboard. The async API needs a secure page; an older textarea copy covers the rest.
const copyText = async (text) => {
    try {
        await navigator.clipboard.writeText(text);

        return true;
    } catch (e) {
        const box = document.createElement('textarea');

        box.value = text;
        box.setAttribute('readonly', '');
        box.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(box);
        box.select();

        let done = false;

        try {
            done = document.execCommand('copy');
        } catch (err) { /* no clipboard at all */ }

        document.body.removeChild(box);

        return done;
    }
};

/**
 * The Pro early-bird offer, under the tab list: the discount and a coupon code that is copied on click. The settings
 * come from PHP (see Enqueue::get_promo()), which turns it off for anyone running the Pro add-on. It cannot be closed;
 * it goes away when the offer is switched off.
 */
export default function PromoCard() {
    const promo = (window.ai1wpsa && window.ai1wpsa.promo) || {};
    const [state, setState] = useState('idle'); // idle | copied | failed
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    if (!promo.active || !promo.coupon) {
        return null;
    }

    const copy = async () => {
        setState((await copyText(promo.coupon)) ? 'copied' : 'failed');
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState('idle'), 2200);
    };

    const hint = state === 'copied' ? __('Copied!') : state === 'failed' ? __('Press Ctrl+C to copy') : __('Click to copy');

    return (
        <aside className="ai1wpsa-promo" aria-label={__('Early bird offer')}>
            <span className="ai1wpsa-promo__tag">{__('Black Friday \u00b7 Early bird')}</span>
            <strong className="ai1wpsa-promo__big">{wp.i18n.sprintf(__('%d%% OFF'), promo.percent)}</strong>
            <span className="ai1wpsa-promo__text">{__('Get Sticky Anything Pro: Announcement Bar, Analytics, Smart Header and more. Use this code at checkout.')}</span>
            <button type="button" className={`ai1wpsa-promo__button${state === 'copied' ? ' is-copied' : ''}`} onClick={copy} aria-label={wp.i18n.sprintf(__('Copy coupon code %s'), promo.coupon)}>
                <span className="ai1wpsa-promo__code">{promo.coupon}</span>
                <span className="ai1wpsa-promo__hint" role="status" aria-live="polite">{hint}</span>
            </button>
            {window.ai1wpsa.pricingUrl && (
                <a className="ai1wpsa-promo__link" href={window.ai1wpsa.pricingUrl}>{__('See pricing')}</a>
            )}
        </aside>
    );
}
