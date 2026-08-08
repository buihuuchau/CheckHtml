document.addEventListener('DOMContentLoaded', function () {
	// モーダル表示／非表示
	function showModalByClass(className) {
		const modal = document.querySelector('.modal-' + className);
		if (modal) modal.style.display = 'block';
	}
	function closeModal(modal) {
		if (modal) modal.style.display = 'none';
	}

	// グローバルに公開
	window.showModal = showModalByClass;
	window.closeModal = closeModal;

	// data-modal クリックで表示
	const modalButtons = document.querySelectorAll('[data-modal]');
	modalButtons.forEach(function (btn) {
		btn.addEventListener('click', function () {
			showModalByClass(this.getAttribute('data-modal'));
		});
	});

	// .modal-close クリックで親の modal を閉じる
	const closeButtons = document.querySelectorAll('.modal-close');
	closeButtons.forEach(function (btn) {
		btn.addEventListener('click', function () {
			const modal = this.closest('div.modal');
			closeModal(modal);
		});
	});

	// モーダル背景クリックで閉じる
	const modals = document.querySelectorAll('div.modal');
	modals.forEach(function (modal) {
		modal.addEventListener('click', function (e) {
			if (e.target === modal) closeModal(modal);
		});
	});
});
