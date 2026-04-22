
(function(){
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode") || "sync";
  const header = params.get("header") !== "0";
  const delay = params.get("delay") || "0";
  const asyncMode = mode === "async";

  function set(msg, ok){
    const el = document.getElementById("status");
    el.className = ok ? "ok" : "ko";
    el.textContent = msg;
  }

  try {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/token?delay=" + encodeURIComponent(delay), asyncMode);
    if (header) xhr.setRequestHeader("CSRFTOKEN", "dummy-token");
    xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest");

    if (asyncMode) {
      xhr.onreadystatechange = function(){
        if (xhr.readyState === 4) {
          if (xhr.status === 200) set("ASYNC OK: POST /token returned 200", true);
          else set("ASYNC FAIL: status=" + xhr.status, false);
        }
      };
      xhr.send(null);
    } else {
      xhr.send(null);
      if (xhr.status === 200) set("SYNC OK: POST /token returned 200", true);
      else {
        alert(xhr.status + ": CSRF check failed");
        set("SYNC FAIL: status=" + xhr.status, false);
      }
    }
  } catch(e) {
    alert("exception: " + e);
    set("EXCEPTION: " + e, false);
  }
})();
