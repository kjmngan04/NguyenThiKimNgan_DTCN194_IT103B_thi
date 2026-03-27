let nhanVienS = JSON.parse(localStorage.getItem("nhanVienS"));

if (!nhanVienS || nhanVienS.length === 0) {
  nhanVienS = [
    {
      id:1, 
      name:"Nguyễn Văn An",
      dob:"12/05/1990", 
      email:"an.nguyen@company.vn",
      address:"12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    },
    {
      id: 2,
      name: "Trần Thị Bích",
      dob: "23/08/1995",
      email: "bich.tran@company.vn",
      address: "45 Nguyễn Huệ, quận 1, TP.Hồ Chí Minh",
    },
    {
      id: 3,
      name: "Lê Minh Cường",
      dob: "01/11/1998",
      email: "cuong.le@company.vn",
      address: "78 Thường Tín, Hải Châu, Thường Tín",
    },
    {
      id: 4,
      name: "Phạm Thị Dung",
      dob: "17/02/1993",
      email: "dung.pham@company.vn",
      address: "23 Lê Lợi, Vũng Tàu",
    },
    {
      id: 5,
      name: "Hoàng Văn Em",
      dob: "12/05/1990",
      email: "em.hoang@company.vn",
      address: "56 Điện Biên Phủ, Bình Thạnh, TP",
    },
    {
      id: 6,
      name: "Vũ Thị Phương",
      dob: "30/12/1991",
      email: "phuong.vu@company.vn",
      address: "9 Pasteur, Quận 3, TP.HCM",
    },
    {
      id: 7,
      name: "Đặng Quang Huy",
      dob: "30/04/1993",
      email: "huy.dang@company.vn",
      address: "34 Lê Văn Lương, Thanh Xuân, Hà Nội",
    },
  ];

  localStorage.setItem("nhanVienS", JSON.stringify(nhanVienS));
}

const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const tableBody = document.getElementById("tableBody");
const btnSubmit = document.getElementById("btnSubmit");
const totalBadge = document.getElementById("totalBadge");
const searchInput = document.getElementById("searchInput");

function renderNhanVien() {
  tableBody.innerHTML = "";

  nhanVienS.forEach((nv, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${nv.name}</td>
        <td>${nv.dob}</td>
        <td>${nv.email}</td>
        <td>${nv.address}</td>
        <td>
          <button onclick="editNhanVien(${nv.id})">Sửa</button>
          <button onclick="deleteNhanVien(${nv.id})">Xóa</button>
        </td>
      </tr>
    `;
  });

  totalBadge.innerText = nhanVienS.length + " nhân viên";
}
let editId = null;

btnSubmit.onclick = function () {
  const name = inputName.value.trim();
  const dob = inputDob.value;
  const email = inputEmail.value.trim();
  const address = inputAddress.value.trim();

  if (!name || !dob || !email || !address) {
    alert("Vui lòng nhập đầy đủ!");
    return;
  }
  if (editId !== null) {
    const nv = nhanVienS.find((item) => item.id === editId);

    nv.name = name;
    nv.dob = dob;
    nv.email = email;
    nv.address = address;

    editId = null;
    btnSubmit.innerText = "Thêm nhân viên";
  } else {
    const newNV = {
      id: Date.now(),
      name,
      dob,
      email,
      address,
    };

    nhanVienS.push(newNV);
  }

  localStorage.setItem("nhanVienS", JSON.stringify(nhanVienS));

  clearForm();
  renderNhanVien();
};

function deleteNhanVien(id) {
  if (confirm("Bạn có chắc muốn xóa?")) {
    nhanVienS = nhanVienS.filter((nv) => nv.id !== id);

    localStorage.setItem("nhanVienS", JSON.stringify(nhanVienS));
    renderNhanVien();
  }
}

function editNhanVien(id) {
  const nv = nhanVienS.find((item) => item.id === id);

  inputName.value = nv.name;
  inputDob.value = nv.dob;
  inputEmail.value = nv.email;
  inputAddress.value = nv.address;

  editId = id;
  btnSubmit.innerText = "Cập nhật";
}

function clearForm() {
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";
}

function findNhanVien() {
    let keyword = searchInput.value.toLowerCase();

    let filteredNhanVien = nhanVienS.filter((nv) =>
        nv.name.toLowerCase().includes(keyword) 
    );

    renderSong(filteredNhanVien);
}

renderNhanVien();