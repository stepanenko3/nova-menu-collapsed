// Sets the default open/closed state of collapsable menu sections and groups.
// A state the user chose (stored by Nova in localStorage) is never overridden.

const storageKey = (menuItem) => `nova.navigation.${menuItem.key}.collapsed`;

export function applyDefaultState(menu, collapsed = true, storage = window.localStorage) {
    if (!Array.isArray(menu)) {
        return;
    }

    menu.filter((menuItem) => menuItem && menuItem.collapsable && Array.isArray(menuItem.items) && menuItem.items.length > 0)
        .forEach((menuItem) => {
            // Nova 4.20+ reads this flag (MenuSection/MenuGroup::collapsedByDefault()).
            menuItem.collapsedByDefault = collapsed;

            // Older Nova versions only read the remembered state.
            if (menuItem.key && storage.getItem(storageKey(menuItem)) === null) {
                storage.setItem(storageKey(menuItem), JSON.stringify(collapsed));
            }

            applyDefaultState(menuItem.items, collapsed, storage);
        });
}

if (typeof Nova !== "undefined") {
    Nova.booting(() => {
        applyDefaultState(Nova.config("mainMenu"), Nova.config("novaMenuCollapsed") !== false);
    });
}
