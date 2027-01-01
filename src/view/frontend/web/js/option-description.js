/**
 * Shows the short descriptions of the custom options below their fields. The descriptions of selected values replace
 * the one of the option.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const wrapper = document.querySelector('#product-options-wrapper'),
        data = document.querySelector('[data-option-descriptions]'),
        descriptions = data ? JSON.parse(data.dataset.optionDescriptions) : {};

    if (!wrapper || !data) {
        return;
    }

    /**
     * Returns the ID of the custom option of a field.
     *
     * @param {HTMLElement} field
     *
     * @return {String}
     */
    function getOptionId(field) {
        const match = /^options(?:_|\[)(\d+)/.exec(field.getAttribute('name') || '');

        return match ? match[1] : '';
    }

    /**
     * Returns the IDs of the selected values of an option.
     *
     * @param {HTMLElement} option
     *
     * @return {String[]}
     */
    function getSelectedValues(option) {
        return Array.from(option.querySelectorAll('select option:checked, input:checked'), (field) => field.value);
    }

    /**
     * Shows the descriptions of the selected values of an option, or else the one of the option.
     *
     * @param {String} optionId
     */
    function render(optionId) {
        const option = wrapper.querySelector('#product-option-' + optionId),
            config = descriptions[optionId] || {},
            row = option ? option.firstElementChild || option : null,
            valueTexts = option ?
                getSelectedValues(option).map((value) => (config.values || {})[value]).filter(Boolean) : [],
            texts = valueTexts.length || !config.description ? valueTexts : [config.description];

        if (!option) {
            return;
        }

        option.querySelectorAll('.product-option-short-description').forEach((element) => element.remove());

        texts.forEach(function (text) {
            const element = document.createElement('div');

            element.className = 'product-option-short-description';
            element.innerHTML = text;
            (row.lastElementChild || row).append(element);
        });
    }

    wrapper.addEventListener('change', (event) => render(getOptionId(event.target)));
    Object.keys(descriptions).forEach(render);
}());
