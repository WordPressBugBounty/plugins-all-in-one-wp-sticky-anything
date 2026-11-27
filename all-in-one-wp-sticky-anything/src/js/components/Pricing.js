import Header from "./GettingStarted/Header";

const __ = (text) => wp.i18n.__(text, 'all-in-one-wp-sticky-anything');

const Tick = () => (
    <svg className="ai1wpsa-pricing__tick" viewBox="0 0 20 20" width="18" height="18" role="img" aria-label={__('Included')}>
        <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const Dash = () => <span className="ai1wpsa-pricing__dash" role="img" aria-label={__('Not included')}>&ndash;</span>;

const cell = (v) => (v === true ? <Tick /> : v === false ? <Dash /> : v);

// Whole cents, so a saving of 10 never shows as 10.000000000000014. Whole amounts drop the .00.
const cents = (n) => Math.round(n * 100);
const money = (currency, n) => {
    const c = cents(n);

    return `${currency}${c % 100 === 0 ? c / 100 : (c / 100).toFixed(2)}`;
};

/**
 * The Pricing screen: plans, a Free vs Pro table and a short FAQ. The figures come from PHP (see Pricing::data()).
 * This screen is only registered for sites without the Pro add-on.
 */
export default function Pricing() {
    const data = (window.ai1wpsa && window.ai1wpsa.pricing) || null;

    if (!data) {
        return null;
    }

    const { currency, plans, compare, faq, url, guaranteeDays } = data;

    return (
        <div className="ai1wpsa-getting-started-wrap ai1wpsa-pricing-wrap">
            <Header />

            <div className="ai1wpsa-pricing__body">
                <h2 className="ai1wpsa-pricing__title">{__('Choose your Pro plan')}</h2>
                <p className="ai1wpsa-pricing__lead">{__('Pro is an add-on for this plugin. Prices are per year and every plan has every feature; they differ only by the number of sites.')}</p>

                <div className="ai1wpsa-pricing__plans">
                    {plans.map((plan) => {
                        const saving = cents(plan.regular) > cents(plan.price) ? (cents(plan.regular) - cents(plan.price)) / 100 : 0;
                        const perSite = plan.count > 1 && plan.price > 0 ? Math.round(cents(plan.price) / plan.count) / 100 : 0;

                        return (
                            <div key={plan.key} className={`ai1wpsa-pricing__plan${plan.featured ? ' is-featured' : ''}`}>
                                {plan.featured && <span className="ai1wpsa-pricing__badge">{__('Most popular')}</span>}
                                <h3>{plan.name}</h3>
                                <p className="ai1wpsa-pricing__for">{plan.for}</p>

                                <div className="ai1wpsa-pricing__was">
                                    {saving > 0 && (
                                        <>
                                            <del>{money(currency, plan.regular)}</del>
                                            <span className="ai1wpsa-pricing__save">{wp.i18n.sprintf(__('Save %s'), money(currency, saving))}</span>
                                        </>
                                    )}
                                </div>
                                <p className="ai1wpsa-pricing__price">
                                    <strong>{money(currency, plan.price)}</strong>
                                    <span>{__('/ year')}</span>
                                </p>
                                <p className="ai1wpsa-pricing__persite">
                                    {perSite > 0 ? wp.i18n.sprintf(__('Just %s per site'), `${currency}${perSite.toFixed(2)}`) : plan.count === 0 ? __('Best for agencies') : ''}
                                </p>

                                <ul className="ai1wpsa-pricing__includes">
                                    <li className="is-strong"><Tick />{plan.sites}</li>
                                    <li><Tick />{__('All Pro features')}</li>
                                    <li><Tick />{__('Updates for 1 year')}</li>
                                    <li><Tick />{__('Priority support')}</li>
                                </ul>

                                <a className={`ai1wpsa-pricing__button${plan.featured ? '' : ' is-ghost'}`} href={plan.checkout || url} target="_blank" rel="noopener noreferrer">
                                    {__('Get Pro')}
                                    <span className="screen-reader-text"> {plan.name} {__('(opens in a new tab)')}</span>
                                </a>
                            </div>
                        );
                    })}
                </div>

                <ul className="ai1wpsa-pricing__trust">
                    {guaranteeDays > 0 && <li>{wp.i18n.sprintf(__('%d-day money-back guarantee'), guaranteeDays)}</li>}
                    <li>{__('Secure checkout')}</li>
                    <li>{__('Upgrade any time, pay only the difference')}</li>
                </ul>

                <h2 className="ai1wpsa-pricing__title">{__('Free vs Pro')}</h2>
                <p className="ai1wpsa-pricing__lead">{__('Everything in the free plugin stays free. Pro adds the extras below.')}</p>
                <table className="ai1wpsa-pricing__table">
                    <thead>
                        <tr>
                            <th scope="col">{__('Feature')}</th>
                            <th scope="col">{__('Free')}</th>
                            <th scope="col">{__('Pro')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {compare.map((row, i) => (
                            <tr key={i}>
                                <th scope="row">{row[0]}</th>
                                <td>{cell(row[1])}</td>
                                <td>{cell(row[2])}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h2 className="ai1wpsa-pricing__title">{__('Questions')}</h2>
                <p className="ai1wpsa-pricing__lead">{__('Quick answers before you buy.')}</p>
                <div className="ai1wpsa-pricing__faq">
                    {faq.map((row, i) => (
                        <details key={i}>
                            <summary>{row[0]}</summary>
                            <p>{row[1]}</p>
                        </details>
                    ))}
                </div>

                <p className="ai1wpsa-pricing__more">
                    <a className="ai1wpsa-pricing__button" href={url} target="_blank" rel="noopener noreferrer">
                        {__('See Pro on our site')}
                        <span className="screen-reader-text"> {__('(opens in a new tab)')}</span>
                    </a>
                </p>
            </div>
        </div>
    );
}
