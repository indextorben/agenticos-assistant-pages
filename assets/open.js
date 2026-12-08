// Leitet auf obsidian://open weiter. Vault und Pfad stehen hinter dem "#" und verlassen das
// Gerät nicht. Das Ziel ist fest "obsidian://open", aus der Adresse kommen nur die zwei Werte.
(function () {
  "use strict";
  var empty = document.getElementById("hint").textContent;

  function render(autoOpen) {
    var params = new URLSearchParams(location.hash.slice(1));
    var vault = params.get("v"), file = params.get("f");
    var valid = Boolean(vault && file && /\.md$/i.test(file));
    var name = document.getElementById("name"), path = document.getElementById("path");
    var go = document.getElementById("go"), hint = document.getElementById("hint");

    path.hidden = go.hidden = !valid;
    name.textContent = valid ? file.split("/").pop().replace(/\.md$/i, "") : "Notiz öffnen";
    path.textContent = valid ? file : "";
    hint.textContent = valid ? "Obsidian zeigt den Stand des letzten Syncs auf diesem Gerät." : empty;
    if (!valid) { go.removeAttribute("href"); return; }

    go.href = "obsidian://open?vault=" + encodeURIComponent(vault) + "&file=" + encodeURIComponent(file);
    // Ein Versuch ohne Tippen. Blockt der Browser ihn, bleibt der Knopf.
    if (autoOpen) { location.href = go.href; }
  }

  window.addEventListener("hashchange", function () { render(false); });
  render(true);
}());
