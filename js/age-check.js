const COOKIE_NAME = 'old';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const MIN_AGE = 13;

const modal = document.querySelector('.modal-age');
const form = modal.querySelector('.modal-age form');
const ageSelect = form.querySelector('select[name="age"]');
const ageLabel = form.querySelector('.select-age-label');
const submitBtn = form.querySelector('button[type="submit"]');
const registerBtns = document.querySelectorAll('[data-modal="age"]');

let activeBtn = null;

const hasAgeCookie = () =>
	document.cookie.includes(`${COOKIE_NAME}=`);

const getNextHref = type =>
	({
		'single-receipt': '/confirm_shop_receipt.html',
		'single-point-receipt': '/confirm_shop_point_receipt.html',
		'single-ec': '/confirm_shop_ec.html',
	}[type] || '#');

// Register ボタン
registerBtns.forEach(btn => {
	btn.addEventListener('click', e => {
		if (hasAgeCookie()) {
			btn.href = getNextHref(btn.dataset.type);
			return;
		}

		e.preventDefault();
		activeBtn = btn;
	});

	if (hasAgeCookie()) {
		modal.remove();
		btn.classList.remove('BtnNoEffect');
	}
});

// 年齢変更
ageSelect.addEventListener('change', () => {
	ageLabel.textContent = ageSelect.value || '年齢';
	submitBtn.classList.remove('BtnSolidArrowGray');
	submitBtn.classList.add('BtnSolidArrow');
});

// submit
form.addEventListener('submit', e => {
	e.preventDefault();
	if (!activeBtn || !ageSelect.value) return;

	const age = Number(ageSelect.value);
	const type = activeBtn.dataset.type;

	let nextHref;
	if (age >= MIN_AGE) {
		document.cookie = `${COOKIE_NAME}=${age}; max-age=${COOKIE_MAX_AGE}`;
		nextHref = getNextHref(type);
	} else {
		document.cookie = `${COOKIE_NAME}=; max-age=0`;
		nextHref = 'error_age.html';
	}

	// クラス切り替え
	submitBtn.classList.remove('BtnSolidArrowGray');
	submitBtn.classList.add('BtnSolidArrow');
	activeBtn.classList.add('BtnLineArrow');

	// ページ遷移
	window.location.href = nextHref;
});