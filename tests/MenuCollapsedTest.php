<?php

namespace Stepanenko3\NovaMenuCollapsed\Tests;

use Laravel\Nova\Nova;
use Orchestra\Testbench\TestCase;
use PHPUnit\Framework\Attributes\Test;
use Stepanenko3\NovaMenuCollapsed\MenuCollapsed;
use Stepanenko3\NovaMenuCollapsed\ToolServiceProvider;

class MenuCollapsedTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        Nova::flush();
    }

    #[Test]
    public function it_provides_the_configured_state_and_its_script(): void
    {
        (new MenuCollapsed())->boot();

        $this->assertSame(['novaMenuCollapsed' => true], Nova::$jsonVariables);
        $this->assertFileExists(Nova::$scripts['nova-menu-collapsed']);
        $this->assertNull((new MenuCollapsed())->menu(request()));
    }

    #[Test]
    public function the_state_can_be_configured(): void
    {
        config(['nova-menu-collapsed.collapsed' => false]);

        (new MenuCollapsed())->boot();

        $this->assertSame(['novaMenuCollapsed' => false], Nova::$jsonVariables);
    }

    protected function getPackageProviders($app): array
    {
        return [ToolServiceProvider::class];
    }
}
