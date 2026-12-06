const saveButton = document.getElementById("save");
const message= document.getElementById("message");
const output= document.getElementById("output");
saveButton.addEventListener("click", () => {
let title = prompt("タイトルを入力してください");
if (title === null) {
    return;
  }  
if (title.trim() === "") {
    title = "無題";
  }
 

const kifuList = JSON.parse(localStorage.getItem('kifuList')) || [];
  kifuList.push({ title: title, kif: message.value });
  localStorage.setItem('kifuList', JSON.stringify(kifuList));

   output.textContent = message.value;
});
