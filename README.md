# Infrangible Catalog Product Option Description Hyvä

Shows the descriptions of custom options and their values in stores with a Hyvä theme, like
[Catalog Product Option Description](https://www.infrangible.dev/modules/catalog-product-option-description) in Luma.

## Features

- The short description of an option is shown below its field.
- The descriptions of the selected values replace it.
- The text of the product is shown above all options.

## How it works

The texts and their fields in the admin are in the base module. This module replaces its template for the product page, and
adds the script and the styles. It works with the CSP version of the theme, too.

## Configuration

There are no settings. The data is entered at the custom options of a product, see the base module.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-option-description` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-option-description-hyva
bin/magento module:enable Infrangible_CatalogProductOptionDescriptionHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Catalog Product Option Description Hyvä is licensed under the MIT License - see the LICENSE file for details.
