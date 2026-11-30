(function () {
	'use strict';

	function ready(fn) {
		if (document.readyState !== 'loading')
			fn();
		else
			document.addEventListener('DOMContentLoaded', fn);
	}

	ready(function () {
		var root = document.documentElement;

		var storage = {
			get: function (key) {
				try { return localStorage.getItem(key); } catch (e) { return null; }
			},
			set: function (key, value) {
				try { localStorage.setItem(key, value); } catch (e) {}
			}
		};

		function applyAppearance(value) {
			if (value === 'auto')
				root.removeAttribute('data-appearance');
			else
				root.setAttribute('data-appearance', value);

			document.querySelectorAll('[data-gg-appearance]').forEach(function (btn) {
				btn.classList.toggle('selected', btn.getAttribute('data-gg-appearance') === value);
			});
		}

		applyAppearance(storage.get('gg-appearance') || 'auto');

		document.querySelectorAll('[data-gg-appearance]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				var value = btn.getAttribute('data-gg-appearance');
				storage.set('gg-appearance', value);
				applyAppearance(value);
			});
		});

		function setSidebar(open) {
			document.body.classList.toggle('gg-sidebar-open', open);
		}

		var openBtn = document.getElementById('gg-menu-toggle');
		var closeBtn = document.getElementById('gg-sidebar-close');
		var scrim = document.getElementById('gg-scrim');

		if (openBtn)
			openBtn.addEventListener('click', function () { setSidebar(true); });
		if (closeBtn)
			closeBtn.addEventListener('click', function () { setSidebar(false); });
		if (scrim)
			scrim.addEventListener('click', function () { setSidebar(false); });

		document.addEventListener('keydown', function (ev) {
			if (ev.key === 'Escape')
				setSidebar(false);
		});

		function onScroll() {
			document.body.classList.toggle('gg-scrolled', window.scrollY > 4);
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

	});
})();
