// chat.js
function getChatRoomId(a, b){
  return [a, b].sort().join("_");
}

function sendMessage(db, roomId, sender, receiver, text){

  return db.ref("chats/" + roomId + "/messages").push({
    text,
    sender,
    receiver,
    timestamp: Date.now()
  });

}

function listenMessages(db, roomId, currentUserId, boxId){

  const box = document.getElementById(boxId);
  box.innerHTML = "";

  db.ref("chats/" + roomId + "/messages")
    .off();

  db.ref("chats/" + roomId + "/messages")
    .on("child_added", snap => {

      const m = snap.val();

      const div = document.createElement("div");

      div.style.margin = "8px 0";
      div.style.textAlign = m.sender === currentUserId ? "right" : "left";

      div.innerHTML = `
        <div style="
          display:inline-block;
          padding:8px;
          border-radius:8px;
          background:${m.sender === currentUserId ? '#7f1d1d' : '#eee'};
          color:${m.sender === currentUserId ? 'white' : 'black'};
          max-width:70%;
        ">
          ${m.text}
        </div>
      `;

      box.appendChild(div);
      box.scrollTop = box.scrollHeight;

    });
}