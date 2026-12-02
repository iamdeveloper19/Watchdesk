chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  var tab = tabs[0];
  if (!tab || !tab.url) {
    document.getElementById('status').innerText = 'No active tab found.';
    return;
  }

  var url = tab.url;
  var isYouTube = url.indexOf('youtube.com/watch') !== -1 || url.indexOf('youtu.be/') !== -1;

  if (isYouTube) {
    document.getElementById('status').innerText = 'YouTube video detected:';
    document.getElementById('videoBox').style.display = 'block';
    document.getElementById('videoTitle').innerText = (tab.title || '').replace(' - YouTube', '');

    document.getElementById('saveBtn').onclick = function () {
      var target = 'http://localhost:5173/?url=' + encodeURIComponent(url) + '&title=' + encodeURIComponent(tab.title || '');
      chrome.tabs.create({ url: target });
      window.close();
    };
  } else {
    document.getElementById('status').innerText = 'Navigate to any YouTube video and click this extension to file it.';
    document.getElementById('saveBtn').innerText = 'Open Watchdesk';
    document.getElementById('saveBtn').onclick = function () {
      chrome.tabs.create({ url: 'http://localhost:5173/' });
      window.close();
    };
  }
});
