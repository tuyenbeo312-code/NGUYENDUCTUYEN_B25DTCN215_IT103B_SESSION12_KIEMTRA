let students = [
{ id: 1, name: "Nguyên Văn A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

const nuGiamDan = (students) => {
    return students.filter(student => student.gender === "Nữ").sort((a, b) => b.score - a.score);
}
console.log("cần danh sách các bạn Nữ sinh tuyên dương khen thưởng: ");
console.log(nuGiamDan(students));

const diemDatMuc = (students) => {
    return students.filter((student) => student.score >= 5.0).map((student => student.name));
}
console.log("Nhóm các sinh viên có điểm số đạt mức qua môn (từ 5.0 trở lên): ");
console.log(diemDatMuc(students));

const namTrungBinh = (students) => {
    let hocSinhNam =  students.filter(student => student.gender === "Nam");

    let total = hocSinhNam.reduce((sum, student) => sum + student.score, 0);

    return (diemTrungBinh = (total / hocSinhNam.length)).toFixed(1);
}
console.log("Kết quả học tập của nhóm sinh viên nam trong lớp: ", namTrungBinh(students));



