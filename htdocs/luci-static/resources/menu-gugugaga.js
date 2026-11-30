'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		ui.menu.load().then((tree) => this.render(tree));
	},

	render(tree) {
		if (!tree)
			return;

		const modes = ui.menu.getChildren(tree);
		const request = L.env.requestpath || [];
		const mode = modes.find((m) => m.name === request[0]) || modes[0];

		if (!mode)
			return;

		this.renderModeMenu(modes, mode);
		this.renderSidebar(mode);
	},

	renderModeMenu(modes, active) {
		const ul = document.querySelector('#modemenu');
		if (!ul)
			return;

		modes.forEach((child) => {
			const li = E('li', { 'class': child.name === active.name ? 'active' : '' }, [
				E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
			]);

			ul.appendChild(li);
		});

		if (modes.length > 1)
			ul.style.display = '';
	},

	renderSidebar(mode) {
		const nav = document.querySelector('#gg-nav');
		if (!nav)
			return;

		const dispatch = L.env.dispatchpath || [];
		const groups = ui.menu.getChildren(mode);

		groups.forEach((group) => {
			const children = ui.menu.getChildren(group);
			const isGroupActive = dispatch[1] === group.name;

			if (!children.length) {
				nav.appendChild(E('a', {
					'class': 'gg-nav-item' + (isGroupActive ? ' active' : ''),
					'href': L.url(mode.name, group.name)
				}, [ _(group.title) ]));
				return;
			}

			const wrapper = E('div', {
				'class': 'gg-nav-group',
				'data-open': isGroupActive ? 'true' : 'false'
			});

			const toggle = E('button', {
				'type': 'button',
				'class': 'gg-nav-group-title'
			}, [
				document.createTextNode(_(group.title)),
				E('span', { 'class': 'gg-chevron' }, [ '⌄' ])
			]);

			toggle.addEventListener('click', () => {
				wrapper.setAttribute('data-open', wrapper.getAttribute('data-open') === 'true' ? 'false' : 'true');
			});

			const sub = E('ul', { 'class': 'gg-nav-sub' });

			children.forEach((child) => {
				const isActive = isGroupActive && dispatch[2] === child.name;
				const li = E('li');

				li.appendChild(E('a', {
					'class': 'gg-nav-item' + (isActive ? ' active' : ''),
					'href': L.url(mode.name, group.name, child.name)
				}, [ _(child.title) ]));

				sub.appendChild(li);
			});

			wrapper.appendChild(toggle);
			wrapper.appendChild(sub);
			nav.appendChild(wrapper);
		});
	}
});
