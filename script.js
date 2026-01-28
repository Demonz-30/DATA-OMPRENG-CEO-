const form = document.getElementById("dataForm");
const listData = document.getElementById("listData");

let dataOmpreng = JSON.parse(localStorage.getItem("dataCEO")) || [];

function renderData() {
  listData.innerHTML = "";
  dataOmpreng.reverse().forEach((item) => {
    const div = document.createElement("div");
    div.className = "data-item";
    div.innerHTML = `
      <b>${item.tanggal}</b><br>
      Armada: ${item.armada}<br>
      Driver: ${item.driver} | Helper: ${item.helper}<br>
      Rit ke-${item.rit} – ${item.jumlah} Ompreng<br>
      Catatan: ${item.catatan || "-"}
    `;
    listData.appendChild(div);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    tanggal: tanggal.value,
    armada: armada.value,
    driver: driver.value,
    helper: helper.value,
    rit: rit.value,
    jumlah: jumlah.value,
    catatan: catatan.value
  };

  dataOmpreng.push(data);
  localStorage.setItem("dataCEO", JSON.stringify(dataOmpreng));

  form.reset();
  renderData();
});

renderData();