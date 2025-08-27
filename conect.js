document.addEventListener('DOMContentLoaded', function() {
  fetch("/HTML/header.html")
    .then(response => {
      // レスポンスが成功したか確認
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // レスポンスボディをテキストとして取得
      return response.text();
    })
    .then(html => {
      console.log("ヘッダーのHTMLを正常に取得しました。");
      // 取得したHTMLをDOMに挿入する処理
      insertHeaderIntoDOM(html);
    })
    .catch(error => {
      console.error('ヘッダーの取得中にエラーが発生しました:', error);
    });
});

function insertHeaderIntoDOM(html) {
  // 例: id="header"の要素に挿入
  const headerElement = document.getElementById('header');
  if (headerElement) {
    headerElement.innerHTML = html;
    console.log("ヘッダーをDOMに挿入しました。");
  } else {
    console.error("ヘッダー要素が見つかりませんでした。");
  }
}