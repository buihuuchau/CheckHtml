document.addEventListener("DOMContentLoaded", function () {
	const $input = document.getElementById("input-image");
	const $form = document.getElementById("uploadForm");
	const $label = document.querySelectorAll("label[for='input-image']");
	const $loading = document.querySelector(".BtnLoading");

	function isIOS() {
		// UA-CH が使える場合は優先（iPhone / iPad / iPadOS）
		if (navigator.userAgentData) {
			const { platform } = navigator.userAgentData;
			if (platform === 'iOS') return true;
		}

		// UA とタッチ情報を使った fallback 判定
		const ua = navigator.userAgent;
		const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

		const isiPhone = /iPhone/.test(ua);
		const isiPod = /iPod/.test(ua); // ← 追加
		const isiPad =
			/iPad/.test(ua) ||                 // iOS12 までの iPad
			(/Macintosh/.test(ua) && isTouch); // iPadOS13+ (Mac っぽい UA + タッチあり)

		return isiPhone || isiPod || isiPad;
	}

	function setAcceptAttributes() {
		// accept属性は共通で image/*
		$input.setAttribute("accept", "image/*");

		// iOSのみ capture 属性を削除して、カメラ強制を避ける
		if (isIOS()) {
			$input.removeAttribute("capture");
			$input.setAttribute("accept", "image/png, image/jpeg");
		} else {
			$input.setAttribute("accept", "image/*");
		}

		// 表示切り替え
		const other = document.querySelector(".EntryFileSizeOther");
		const ios = document.querySelector(".EntryFileSize");
		if (isIOS()) {
			if (other) other.style.display = "none";
			if (ios) ios.style.display = "block";
		} else {
			if (other) other.style.display = "block";
			if (ios) ios.style.display = "none";
		}
	}

	// ラベルにクリックイベントを登録（1回だけ）
	$label.forEach(label => {
		label.addEventListener("click", (e) => {
			e.preventDefault(); // for属性による自動ダイアログを止める
			const input = document.getElementById(label.getAttribute("for"));
			if (input) input.click();

			// クリックされたラベルを渡して処理
			input.onchange = (event) => onFileSelect(event, label);
		});
	});

	// ファイル選択時の処理
	function onFileSelect(event, clickedLabel) {
		const file = event.target.files[0];
		if (!file) return; // ファイルが選択されたので、ボタンを「読み込み中」に変更し非活性化

		// ファイルが選択されたので、ボタンを「読み込み中」に変更し非活性化
		if(clickedLabel){
			clickedLabel.style.display = "none";
			$loading.style.display = "block";
		}

		// ファイルタイプチェック
		const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
		if (!validTypes.includes(file.type)) {
			alert('PNGまたはJPG形式の画像を選択してください。');
			event.target.value = '';

			// エラー時にボタン状態を復元
			clickedLabel.style.display = "block";
			$loading.style.display = "none";
			return;
		}

		// デバッグ用：フォーム送信をブロック
		if (window.IMAGE_INPUT_DEBUG === true) {
			console.log('[DEBUG] native submit blocked');
			event.preventDefault();
			return false
		}

		// バリデーション成功後にフォーム送信
		if ($form) $form.submit();
	}

	setAcceptAttributes();

	$input.addEventListener("change", onFileSelect);


	// ブラウザの「戻る」ボタンなどでページが表示された際の処理
	window.addEventListener("pageshow", (event) => {
		// BFCacheから復元された場合、ボタンと入力欄の状態をリセットする
		if (event.persisted) {
			$label.forEach(element => {
				if (element) {
					element.style.display = "block";
					$loading.style.display = "none";
				}
			});
			// inputの選択状態もクリア
			$input.value = "";
		}
		// 念のためイベントリスナーを再設定
		$input.addEventListener("change", onFileSelect);
	});
});
