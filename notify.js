/* Авторство: 7kv */
(function(){
  // Настройки (пример, в реале берутся из админки)
  var notificationText = "Привет! Это тестовое уведомление 7kv";
  var notificationDate = new Date("2026-02-01T12:00:00+03:00"); // МСК
  var storageKey = "7kv_notify_seen";

  function showNotification(isLate){
    var notif = document.createElement("div");
    notif.id = "7kv-notify";
    notif.innerHTML = notificationText;
    if(isLate){
      var now = new Date();
      notif.innerHTML += "<br><small>Отправлено в " + now.getHours() + ":" + now.getMinutes() + "</small>";
    }
    document.body.appendChild(notif);
    setTimeout(()=>notif.remove(), 10000); // исчезает через 10 секунд
    localStorage.setItem(storageKey, "seen");
  }

  var seen = localStorage.getItem(storageKey);
  var now = new Date();
  if(!seen && now >= notificationDate){
    showNotification(false);
  } else if(!seen && now < notificationDate){
    var delay = notificationDate - now;
    setTimeout(()=>showNotification(false), delay);
  }
})();
