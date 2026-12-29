<?php

namespace AI1WPSA;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * The Pricing screen for the free plugin: what Pro costs and what it adds.
 *
 * The figures are a bundled copy of the Sticky Anything site's pricing page (nothing is fetched from it), so a price
 * change means a plugin release. The `ai1wpsa_pricing` filter can adjust them. Anyone running the Pro add-on does not
 * get the screen at all.
 *
 * @since 1.2.2
 */
class Pricing {

    const SLUG = 'all-in-one-wp-sticky-anything-pricing';

    /**
     * Whether the Pricing screen exists for this site: only without the Pro add-on.
     *
     * @return bool
     */
    public static function available() {
        return ! defined('AI1WPSA_PRO_VERSION');
    }

    /**
     * Where a button goes. All of them open the Pro page, tagged by where the visitor came from.
     *
     * @param string $medium utm_medium value.
     * @return string
     */
    public static function url($medium) {
        return 'https://allinonewp.com/all-in-one-wp-sticky-anything-premium/?utm_source=plugin&utm_medium=' . rawurlencode($medium) . '&utm_campaign=pricing';
    }

    /**
     * Everything the screen shows.
     *
     * @return array currency, years, guaranteeDays, plans, compare, faq, promo (percent shown or 0).
     */
    public static function data() {
        $data = array(
            'currency'      => '$',
            'guaranteeDays' => 14,
            // Annual price now, the regular price (shown crossed out) and how many sites each plan covers.
            'plans'         => array(
                array('key' => '1', 'checkout' => 'https://checkout.freemius.com/plugin/45857/plan/82082/', 'count' => 1, 'name' => __('Personal', 'all-in-one-wp-sticky-anything'), 'sites' => __('1 site', 'all-in-one-wp-sticky-anything'), 'for' => __('One website, fully covered.', 'all-in-one-wp-sticky-anything'), 'price' => 29.99, 'regular' => 39.99, 'featured' => false),
                array('key' => '2', 'checkout' => 'https://checkout.freemius.com/plugin/45857/plan/82083/', 'count' => 2, 'name' => __('Essential', 'all-in-one-wp-sticky-anything'), 'sites' => __('2 sites', 'all-in-one-wp-sticky-anything'), 'for' => __('Your site and one more.', 'all-in-one-wp-sticky-anything'), 'price' => 49.99, 'regular' => 59.99, 'featured' => false),
                array('key' => '5', 'checkout' => 'https://checkout.freemius.com/plugin/45857/plan/82084/', 'count' => 5, 'name' => __('Professional', 'all-in-one-wp-sticky-anything'), 'sites' => __('Up to 5 sites', 'all-in-one-wp-sticky-anything'), 'for' => __('Freelancers and small agencies.', 'all-in-one-wp-sticky-anything'), 'price' => 89.99, 'regular' => 99.99, 'featured' => true),
                array('key' => '100', 'checkout' => 'https://checkout.freemius.com/plugin/45857/plan/82085/', 'count' => 100, 'name' => __('Business', 'all-in-one-wp-sticky-anything'), 'sites' => __('Up to 100 sites', 'all-in-one-wp-sticky-anything'), 'for' => __('Agencies with a growing client list.', 'all-in-one-wp-sticky-anything'), 'price' => 149.99, 'regular' => 199.99, 'featured' => false),
                array('key' => 'unlimited', 'checkout' => 'https://checkout.freemius.com/plugin/45857/plan/82086/', 'count' => 0, 'name' => __('Unlimited', 'all-in-one-wp-sticky-anything'), 'sites' => __('Unlimited sites', 'all-in-one-wp-sticky-anything'), 'for' => __('Every client site, one licence.', 'all-in-one-wp-sticky-anything'), 'price' => 299.99, 'regular' => 359.99, 'featured' => false),
            ),
            // Label, Free, Pro. true and false show as a tick and a dash.
            'compare'       => array(
                array(__('Sticky header and menu (point-and-click picker)', 'all-in-one-wp-sticky-anything'), true, true),
                array(__('Sticky sidebar and fixed widget', 'all-in-one-wp-sticky-anything'), true, true),
                array(__('Click to Call button', 'all-in-one-wp-sticky-anything'), true, true),
                array(__('Table of Contents', 'all-in-one-wp-sticky-anything'), true, true),
                array(__('Admin Sticky Notes', 'all-in-one-wp-sticky-anything'), true, true),
                array(__('Sticky social icons', 'all-in-one-wp-sticky-anything'), __('Dashicons', 'all-in-one-wp-sticky-anything'), __('4 premium icon libraries', 'all-in-one-wp-sticky-anything')),
                array(__('Cookie consent layouts', 'all-in-one-wp-sticky-anything'), __('Long banner', 'all-in-one-wp-sticky-anything'), __('Banner, floating, modal, compact', 'all-in-one-wp-sticky-anything')),
                array(__('Header background', 'all-in-one-wp-sticky-anything'), __('Solid colour', 'all-in-one-wp-sticky-anything'), __('Colour, gradient, image', 'all-in-one-wp-sticky-anything')),
                array(__('Disable sticky on mobile and custom z-index', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Sticky Forms (button, triggers, effects)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Form entries inbox, webhooks and auto-reply', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Sticky Chat Button (WhatsApp, Messenger, Telegram and more)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Announcement Bar (templates, countdown, coupon, schedule)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Smart Header (hide on scroll, transparent, blur, progress bar)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('WooCommerce Add to Cart bar and Store Bar', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Analytics (views, clicks, devices, sources, top pages)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Email Report (daily, weekly or monthly summary)', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Custom CSS', 'all-in-one-wp-sticky-anything'), false, true),
                array(__('Priority support and updates', 'all-in-one-wp-sticky-anything'), false, true),
            ),
            'faq'           => array(
                array(__('Do I need the free plugin too?', 'all-in-one-wp-sticky-anything'), __('Yes. Pro is an add-on that extends this plugin, so keep it installed. Everything you set up in the free version keeps working.', 'all-in-one-wp-sticky-anything')),
                array(__('What happens when my licence expires?', 'all-in-one-wp-sticky-anything'), __('Your sticky elements keep working. You just stop receiving updates and support until you renew.', 'all-in-one-wp-sticky-anything')),
                array(__('Can I upgrade my plan later?', 'all-in-one-wp-sticky-anything'), __('Yes. You can move to a plan with more sites at any time and pay only the difference.', 'all-in-one-wp-sticky-anything')),
                array(__('Is there a refund policy?', 'all-in-one-wp-sticky-anything'), __('Yes. If Pro is not right for you, ask for a refund within the guarantee period.', 'all-in-one-wp-sticky-anything')),
            ),
        );

        /**
         * Filters the Pricing screen's figures (plans, compare rows, FAQ, guarantee days, currency).
         *
         * @param array $data The screen's data.
         */
        $filtered = apply_filters('ai1wpsa_pricing', $data);
        $data     = is_array($filtered) ? $filtered : $data;

        $plans = array();

        foreach ((array) ($data['plans'] ?? array()) as $plan) {
            if (! is_array($plan) || empty($plan['key'])) {
                continue;
            }

            $plans[] = array(
                'key'      => sanitize_key($plan['key']),
                'count'    => max(0, (int) ($plan['count'] ?? 0)),
                // Where this plan's button goes; without a valid https address it falls back to the Pro page.
                'checkout' => esc_url_raw((string) ($plan['checkout'] ?? ''), array('https')) ?: self::url('pricing-page'),
                'name'     => sanitize_text_field($plan['name'] ?? ''),
                'sites'    => sanitize_text_field($plan['sites'] ?? ''),
                'for'      => sanitize_text_field($plan['for'] ?? ''),
                'price'    => (float) max(0, (float) ($plan['price'] ?? 0)),
                'regular'  => (float) max(0, (float) ($plan['regular'] ?? 0)),
                'featured' => ! empty($plan['featured']),
            );
        }

        $cell = function ($v) {
            return is_bool($v) ? $v : sanitize_text_field((string) $v);
        };

        $compare = array();

        foreach ((array) ($data['compare'] ?? array()) as $row) {
            if (is_array($row) && count($row) >= 3) {
                $compare[] = array(sanitize_text_field((string) $row[0]), $cell($row[1]), $cell($row[2]));
            }
        }

        $faq = array();

        foreach ((array) ($data['faq'] ?? array()) as $row) {
            if (is_array($row) && count($row) >= 2) {
                $faq[] = array(sanitize_text_field((string) $row[0]), sanitize_text_field((string) $row[1]));
            }
        }

        return array(
            'currency'      => sanitize_text_field((string) ($data['currency'] ?? '$')),
            'guaranteeDays' => max(0, (int) ($data['guaranteeDays'] ?? 0)),
            'plans'         => $plans,
            'compare'       => $compare,
            'faq'           => $faq,
        );
    }
}
