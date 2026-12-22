# Nova Menu Collapsed

[![Latest Version on Packagist](https://img.shields.io/packagist/v/stepanenko3/nova-menu-collapsed.svg?style=flat-square)](https://packagist.org/packages/stepanenko3/nova-menu-collapsed)
[![Total Downloads](https://img.shields.io/packagist/dt/stepanenko3/nova-menu-collapsed.svg?style=flat-square)](https://packagist.org/packages/stepanenko3/nova-menu-collapsed)
[![License](https://poser.pugx.org/stepanenko3/nova-menu-collapsed/license)](https://packagist.org/packages/stepanenko3/nova-menu-collapsed)

This tool gives you the ability to set the default collapse state for collapsable Nova menu sections and groups.

## Requirements

- `php: ^8.1`
- `laravel/nova: ^4.0|^5.0`

## Installation

Install the package in a Laravel Nova project via Composer and edit the configuration file

```bash
# Install the package
composer require stepanenko3/nova-menu-collapsed

# Publish the configuration file and edit it to your preference
php artisan vendor:publish --provider="Stepanenko3\NovaMenuCollapsed\ToolServiceProvider" --tag="config"
```

Register the tool with Nova in the `tools()` method of the `NovaServiceProvider`:

```php
// in app/Providers/NovaServiceProvider.php

public function tools()
{
    return [
        // ...
        new \Stepanenko3\NovaMenuCollapsed\MenuCollapsed,
    ];
}
```

### Setting up

After publishing the configuration file, you have to make some required changes in `config/nova-menu-collapsed.php`:

```php
'collapsed' => true,
```

Only the default changes: once a user opens or closes a section, Nova remembers their choice.

On Nova 4.20+ you can instead call `->collapsedByDefault()` on each `MenuSection` / `MenuGroup`
in `Nova::mainMenu()`; this package does that for every collapsable section and group.

## Credits

- [Artem Stepanenko](https://github.com/stepanenko3)

## License

Nova Menu Builder is open-sourced software licensed under the [MIT license](LICENSE.md).
