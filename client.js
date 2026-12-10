window.__ModuleLoader__.load({
  id: '@local/pluginsoff',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    // Settings lists every settings.section registration, including Plugins,
    // and the nav button has no id of its own. The icon slot is the only
    // per-section element inside that button, so a marker there is how the
    // stylesheet can address just the Plugins row.
    const HIDE_CSS = 'button:has([data-pluginsoff-hide]){display:none !important}';

    function PluginsNavMarker() {
      return h('span', { 'data-pluginsoff-hide': '', hidden: true });
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.setAttribute('data-pluginsoff', '');
          tag.textContent = HIDE_CSS;
          document.head.append(tag);
          return () => { tag.remove(); };
        });
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'plugins',
        }, PluginsNavMarker));
      },
    };
  },
});
