// Enterキーによる submit を防止
document.addEventListener('keydown', (e) => {
	if (e.target.tagName === 'INPUT' && e.key === 'Enter') {
		e.preventDefault();
	}
});

// iOS判定
function isIOS() {
	if (navigator.userAgentData) {
		const { platform } = navigator.userAgentData;
		if (platform === 'iOS') return true;
	}
	const ua = navigator.userAgent;
	const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
	return /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && isTouch);
}

// メール形式チェック（半角英数字と標準記号のみ許可、全角はエラー）
function isValidEmail(email) {
	return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

// 15MB制限
const MAX_FILE_SIZE = 15 * 1024 * 1024;

// submit制御
function enableSubmit(button) {
	button.classList.remove('BtnSolidArrowGray');
	button.classList.add('BtnSolidArrow');
}
function disableSubmit(button) {
	button.classList.remove('BtnSolidArrow');
	button.classList.add('BtnSolidArrowGray');
}

// ===== 触ったかどうか管理 =====
let emailTouched = false;

// フォーム全体チェック
function validateForm() {
	const submitButton = document.querySelector('.control button[type="submit"]');
	if (!submitButton) return;

	// privacy checkbox
	const privacyChecked = document.querySelector('.privacy-agree:checked') !== null;

	// Q1 radio
	const q1Checked = document.querySelector('.radioQ1 input[type="radio"]:checked') !== null;

	// Q2 text
	const q2Input = document.querySelector('.textQ2 input[type="text"]');
	const q2Valid = q2Input && q2Input.value.trim().length > 0;

	// Q3 textarea
	const q3Textarea = document.querySelector('.textQ3 textarea');
	const q3Valid = q3Textarea && q3Textarea.value.trim().length > 0;

	// ===== メール =====
	const q4Input1 = document.querySelector('.textQ4 input.textQ4-1');
	const q4Input2 = document.querySelector('.textQ4 input.textQ4-2');

	const q4Value1 = q4Input1 ? q4Input1.value.trim() : '';
	const q4Value2 = q4Input2 ? q4Input2.value.trim() : '';

	const q4Error = document.querySelector('.textQ4 .error');

	let q4Valid = false;
	let q4ErrorMessage = '';

	if (!q4Value1 && !q4Value2) {
		q4Valid = false;
		if (emailTouched) {
			q4ErrorMessage = 'メールアドレスを入力してください。';
		}
	} else if (!q4Value1 || !q4Value2) {
		q4Valid = false;
		if (emailTouched) {
			q4ErrorMessage = 'メールアドレスを入力してください。';
		}
	} else if (!isValidEmail(q4Value1) || !isValidEmail(q4Value2)) {
		q4Valid = false;
		if (emailTouched) {
			q4ErrorMessage = 'メールアドレスの形式が正しくありません。';
		}
	} else if (q4Value1 !== q4Value2) {
		q4Valid = false;
		if (emailTouched) {
			q4ErrorMessage = 'メールアドレスが一致しません。';
		}
	} else {
		q4Valid = true;
	}

	if (q4Error) {
		if (!emailTouched || q4Valid) {
			q4Error.style.display = 'none';
		} else {
			q4Error.textContent = q4ErrorMessage;
			q4Error.style.display = 'block';
		}
	}

	// ===== ファイルチェック =====
	const fileInputs = document.querySelectorAll('input[type="file"]');
	const fileErrorElement = document.querySelector('fieldset .error');

	let fileValid = true;

	fileInputs.forEach(input => {
		const file = input.files[0];
		if (file && file.size > MAX_FILE_SIZE) {
			fileValid = false;
		}
	});

	if (fileErrorElement) {
		fileErrorElement.style.display = fileValid ? 'none' : 'block';
	}

	// ===== 全体判定 =====
	const isValid =
		privacyChecked &&
		q1Checked &&
		q2Valid &&
		q3Valid &&
		q4Valid &&
		fileValid;

	if (isValid) enableSubmit(submitButton);
	else disableSubmit(submitButton);
}

// ===== 入力監視 =====
document.addEventListener('input', e => {
	// メール触った判定
	if (e.target.matches('.textQ4 input')) {
		emailTouched = true;
	}

	if (e.target.matches('input, textarea')) {
		validateForm();
	}
});

document.addEventListener('change', e => {
	if (e.target.matches('input, select')) {
		validateForm();
	}
});

// ===== 初期ロード =====
window.addEventListener('load', () => {
	validateForm();

	// iOS capture削除
	if (isIOS()) {
		document.querySelectorAll('input[type="file"][capture]').forEach(input => {
			input.removeAttribute('capture');
		});
	}

	// ファイル選択専用 change
	document.querySelectorAll('input[type="file"]').forEach(input => {
		input.addEventListener('change', () => {
			validateForm();
		});
	});
});