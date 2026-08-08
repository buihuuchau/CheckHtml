// DOM読み込み後に初期化
document.addEventListener("DOMContentLoaded", () => {
	const inputs = document.querySelectorAll('.itemList__num input[type="number"]');
	const confirmBtn = document.querySelector('[data-modal="shop"]');
	const outputFields = document.querySelectorAll('.seal-amount');

	document.querySelectorAll('.js-limit').forEach(input => {
		input.addEventListener('input', () => {
			// 数字以外削除
			input.value = input.value.replace(/\D/g, "");

			// 3桁までに制限
			if (input.value.length > 3) {
				input.value = input.value.slice(0, 3);
			}
		});
	});

	// 入力内容を正規化して検証＋UI更新
	const validateAndUpdate = () => {
		let total = 0;
		let hasValidInput = false;

		inputs.forEach(input => {
			let val = input.value;

			// 先頭のゼロを除去（例: "01" -> "1"）
			if (/^0\d+/.test(val)) {
				val = val.replace(/^0+/, '') || '0';
			}
			// 整数以外の文字列を排除
			if (!/^\d+$/.test(val)) {
				val = '';
			}
			input.value = val;

			const num = parseInt(val, 10);
			const point = parseInt(input.dataset.point, 10);

			if (!isNaN(num) && num > 0) {
				total += num * point;
				hasValidInput = true;
			}
		});

		outputFields.forEach(field => {
			field.textContent = total;
		});

		if (hasValidInput) {
			confirmBtn.classList.remove('_disabled');
		} else {
			confirmBtn.classList.add('_disabled');
		}
	};

	inputs.forEach(input => {
		input.addEventListener('input', validateAndUpdate);

		// Enter キーで送信されないように制御
		input.addEventListener('keydown', (e) => {
			if (e.key === 'Enter') {
				e.preventDefault();
			}
		});
	});
});
