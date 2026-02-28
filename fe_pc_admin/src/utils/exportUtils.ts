import * as XLSX from 'xlsx';

// Định nghĩa kiểu cho header
interface ExcelHeader {
  [key: string]: string;
}

/**
 * Xuất dữ liệu ra file Excel.
 * @param data Mảng các đối tượng cần xuất.
 * @param headers Một đối tượng map key của data với tên cột trong Excel. Ví dụ: { orderCode: 'Mã Đơn', customerName: 'Tên Khách Hàng' }.
 * @param fileName Tên file Excel (không bao gồm .xlsx).
 */
export const exportToExcel = (data: any[], headers: ExcelHeader, fileName: string) => {
  try {
    // 1. Lọc và đổi tên key của data theo headers
    const formattedData = data.map(item => {
      const newRow: { [key: string]: any } = {};
      for (const key in headers) {
        if (item.hasOwnProperty(key)) {
          newRow[headers[key]] = item[key];
        }
      }
      return newRow;
    });

    // 2. Tạo worksheet từ dữ liệu đã định dạng
    const ws = XLSX.utils.json_to_sheet(formattedData);

    // 3. Tạo workbook và thêm worksheet vào
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    // 4. Ghi file và kích hoạt tải về
    XLSX.writeFile(wb, `${fileName}.xlsx`);

  } catch (error) {
    console.error('Error exporting to Excel:', error);
    // Có thể thêm toast báo lỗi ở đây
  }
};

