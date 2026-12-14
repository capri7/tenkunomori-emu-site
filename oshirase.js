// oshirase.txt を読んで「お知らせ」の欄に並べます。
// このファイルは書き換える必要はありません。
(function () {
  var list = document.getElementById('news-list');
  if (!list) return;

  function show(message) {
    list.innerHTML = '';
    var p = document.createElement('p');
    p.className = 'news-empty';
    p.textContent = message;
    list.appendChild(p);
  }

  fetch('oshirase.txt', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.text();
    })
    .then(function (text) {
      var lines = text.replace(/\r\n?/g, '\n').split('\n')
        .filter(function (line) { return !/^\s*#/.test(line); });

      // --- だけの行で区切る
      var blocks = [];
      var current = [];
      lines.forEach(function (line) {
        if (/^\s*-{3,}\s*$/.test(line)) {
          blocks.push(current);
          current = [];
        } else {
          current.push(line);
        }
      });
      blocks.push(current);

      var items = blocks.map(function (block) {
        // 前後の空の行を取る
        while (block.length && !block[0].trim()) block.shift();
        while (block.length && !block[block.length - 1].trim()) block.pop();
        return block;
      }).filter(function (block) { return block.length > 0; });

      if (items.length === 0) {
        show('いまお知らせはありません。');
        return;
      }

      list.innerHTML = '';
      items.forEach(function (block) {
        var article = document.createElement('article');
        article.className = 'news-item';

        var date = document.createElement('p');
        date.className = 'news-date';
        date.textContent = block[0].trim();
        article.appendChild(date);

        if (block.length > 1) {
          var title = document.createElement('h3');
          title.className = 'news-title';
          title.textContent = block[1].trim();
          article.appendChild(title);
        }

        if (block.length > 2) {
          var body = document.createElement('p');
          body.className = 'news-body';
          body.textContent = block.slice(2).join('\n').trim();
          article.appendChild(body);
        }

        list.appendChild(article);
      });
    })
    .catch(function () {
      show('お知らせを読み込めませんでした。時間をおいて、もう一度開いてください。');
    });
})();
