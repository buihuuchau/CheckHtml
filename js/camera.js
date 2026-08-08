/* eslint-disable */
!(function (e) {
	var t = {};

	function n(r) {
		if (t[r]) return t[r].exports;
		var i = (t[r] = {
			i: r,
			l: !1,
			exports: {},
		});
		return (e[r].call(i.exports, i, i.exports, n), (i.l = !0), i.exports);
	}
	((n.m = e),
		(n.c = t),
		(n.d = function (e, t, r) {
			n.o(e, t) ||
				Object.defineProperty(e, t, {
					enumerable: !0,
					get: r,
				});
		}),
		(n.r = function (e) {
			('undefined' != typeof Symbol &&
				Symbol.toStringTag &&
				Object.defineProperty(e, Symbol.toStringTag, {
					value: 'Module',
				}),
				Object.defineProperty(e, '__esModule', {
					value: !0,
				}));
		}),
		(n.t = function (e, t) {
			if ((1 & t && (e = n(e)), 8 & t)) return e;
			if (4 & t && 'object' == typeof e && e && e.__esModule) return e;
			var r = Object.create(null);
			if (
				(n.r(r),
				Object.defineProperty(r, 'default', {
					enumerable: !0,
					value: e,
				}),
				2 & t && 'string' != typeof e)
			)
				for (var i in e)
					n.d(
						r,
						i,
						function (t) {
							return e[t];
						}.bind(null, i)
					);
			return r;
		}),
		(n.n = function (e) {
			var t =
				e && e.__esModule
					? function () {
							return e.default;
						}
					: function () {
							return e;
						};
			return (n.d(t, 'a', t), t);
		}),
		(n.o = function (e, t) {
			return Object.prototype.hasOwnProperty.call(e, t);
		}),
		(n.p = ''),
		n((n.s = 0)));
})([
	function (e, t, n) {
		'use strict';
		var r;
		!(function (e) {
			(jQuery(window).on('pageshow', function (t) {
				e.cameraLauncher.attachCameraBtnEvents();
			}),
				(e.isIOS = function () {
					var e = window.navigator.userAgent.toLowerCase();
					return e.indexOf('iphone') >= 0 || e.indexOf('ipad') >= 0 || navigator.userAgent.indexOf('ipod') >= 0;
				}),
				(e.isAndroid = function () {
					var e = window.navigator.userAgent.toLowerCase(),
						t = e.indexOf('android') > 0;
					return (e.indexOf('android') > 0 && (t = !0), t);
				}));
		})(r || (r = {}));
		var i = (function () {
			function e() {
				if (((this._$usersfile = jQuery('#UsersFile')), (this._$cameraBtn = jQuery('#CameraBtn')), (this._$form = jQuery('#camera-form')), e._instance)) throw new Error('error');
				r.isIOS()
					? (this._$usersfile.removeAttr('capture'),
						jQuery('.EntryFileSize').css({
							display: 'block',
						}),
						jQuery('.EntryFileSizeOther').css({
							display: 'none',
						}))
					: (jQuery('.EntryFileSize').css({
							display: 'none',
						}),
						jQuery('.EntryFileSizeOther').css({
							display: 'block',
						}));
			}
			return (
				(e.getInstance = function () {
					return (e._instance || (e._instance = new e()), e._instance);
				}),
				(e.prototype.init = function () {
					this.attachCameraBtnEvents();
				}),
				(e.prototype.attachCameraBtnEvents = function () {
					var e = this;
					(e.removeCameraBtnEvents(),
						this._$usersfile.on('cancel', function (e) {}),
						this._$usersfile.on('change', this._onFileSelect.bind(this)),
						this._$cameraBtn.on('click', function (t) {
							e._$usersfile.click();
						}));
				}),
				(e.prototype.removeCameraBtnEvents = function () {
					(this._$usersfile.off('change'), this._$cameraBtn.off('click'));
				}),
				(e.prototype.deactivateCameraBtn = function () {
					this._$cameraBtn.addClass('BtnSolidArrowGray').removeAttr('id').text('画像読み取り中');
					this._$cameraBtn.attr('style', 'color: #fff !important;'); // 文字色を白に設定
					this.removeCameraBtnEvents();
				}),
				(e.prototype._onFileSelect = function (e) {
					(this.deactivateCameraBtn(), this._$form.submit());
				}),
				e
			);
		})();
		!(function (e) {
			e(document).ready(function () {
				((r.cameraLauncher = i.getInstance()), r.cameraLauncher.init());
			});
		})(jQuery);
	},
]);
