let records = JSON.parse(localStorage.getItem("records")) || [];
const list = document.getElementById("recordList");
document.getElementById("addBtn").onclick = () => {
 records.push({
   date: date.value,
   distance: distance.value,
   time: time.value,
   memo: memo.value
 });
 localStorage.setItem("records", JSON.stringify(records));
 show();
 date.value = distance.value = time.value = memo.value = "";
};
function show() {
 list.innerHTML = "";
 records.forEach((r, i) => {
   list.innerHTML += `
<div class="record">
       ${i+1}回目｜${r.date}｜${r.distance}km｜${r.time}分<br>
       ${r.memo}
</div>
   `;
 });
}
show();