const listE1 = document.getElementById("list") 
const detail = document.getElementById("detail") 
function showList() {
     // ① kifuList を取り出す（さっき書いた1行をここに移動）
const kifuList = JSON.parse(localStorage.getItem('kifuList')) || [];

  // ② 箱を空にする
listE1.innerHTML = "" ;
  // ③ 1個ずつ <li> を作って追加する
for (let i = 0; i < kifuList.length; i++) {
    const item = kifuList[i];
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";
    const li = document.createElement("li");
    li.textContent = item.title;
    li.appendChild(deleteButton);
    deleteButton.addEventListener("click", (event) => {
    const ok = confirm("削除しますか？");
    if (ok === false ) {
         return;
     }
    kifuList.splice(i, 1);
    localStorage.setItem('kifuList', JSON.stringify(kifuList));
    showList();
    }); 
    li.addEventListener("click", () => {
    detail.textContent = item.kif;
    });

    listE1.appendChild(li);}
    }

showList();

