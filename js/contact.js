// Enterキーによる submit を防止
document.addEventListener('keydown', (e) => {
	if (e.target.tagName === 'INPUT' && e.key === 'Enter') {
		e.preventDefault();
	}
});

function isIOS() {
	// UA-CH（将来向け）
	if (navigator.userAgentData) {
		const { platform } = navigator.userAgentData;
		if (platform === 'iOS') return true;
	}

	// fallback
	const ua = navigator.userAgent;
	const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

	const isiPhone = /iPhone/.test(ua);
	const isiPod = /iPod/.test(ua);
	const isiPad =
		/iPad/.test(ua) ||
		(/Macintosh/.test(ua) && isTouch);

	return isiPhone || isiPod || isiPad;
}

function validateForm() {
	// privacy checkbox
	const privacyCheckedCount =
		document.querySelectorAll('input[type="checkbox"].privacy-agree:checked').length;

	// Q1 radio
	const q1CheckedCount =
		document.querySelectorAll('.radioQ1 input[type="radio"]:checked').length;

	// Q2 text
	const q2Input = document.querySelector('.textQ2 input[type="text"]');
	const q2Length = q2Input ? q2Input.value.length : 0;

	// Q3 textarea
	const q3Textarea = document.querySelector('.textQ3 textarea');
	const q3Length = q3Textarea ? q3Textarea.value.length : 0;

	// Q4 text（2項目）
	const q4Input1 = document.querySelector('.textQ4 input.textQ4-1');
	const q4Input2 = document.querySelector('.textQ4 input.textQ4-2');

	const q4Value1 = q4Input1 ? q4Input1.value : '';
	const q4Value2 = q4Input2 ? q4Input2.value : '';

	const submitButton = document.querySelector('.control button[type="submit"]');
	const q4Error = document.querySelector('.textQ4 .error');

	if (!submitButton) return;

	// Q4 未入力
	if (q4Value2.length === 0) {
		disableSubmit(submitButton);
		return;
	}

	// Q4 不一致
	if (q4Value1 !== q4Value2) {
		if (q4Error) q4Error.style.display = 'block';
		disableSubmit(submitButton);
		return;
	}

	// Q4 OK
	if (q4Error) q4Error.style.display = 'none';

	// 全体チェック
	const isValid =
		privacyCheckedCount > 0 &&
		q1CheckedCount > 0 &&
		q2Length > 0 &&
		q3Length > 0 &&
		q4Value1.length > 0;

	if (isValid) {
		enableSubmit(submitButton);
	} else {
		disableSubmit(submitButton);
	}
}

function enableSubmit(button) {
	button.classList.remove('BtnSolidArrowGray');
	button.classList.add('BtnSolidArrow');
}

function disableSubmit(button) {
	button.classList.remove('BtnSolidArrow');
	button.classList.add('BtnSolidArrowGray');
}

// 入力監視
document.addEventListener('change', (e) => {
	if (e.target.matches('input, select')) {
		validateForm();
	}
});

document.addEventListener('input', (e) => {
	if (e.target.matches('input, textarea')) {
		validateForm();
	}
});

// 初期判定
window.addEventListener('load',function(){
	validateForm();

	// iOS のときは capture を削除
	if (isIOS()) {
		document.querySelectorAll('input[type="file"][capture]')
			.forEach(input => {
				input.removeAttribute('capture');
			});
	}
});
