document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('transfer-form');
    const resultContainer = document.getElementById('result-container');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // ป้องกันการรีโหลดหน้าเว็บ

        // 1. ดึงข้อมูลจากฟอร์ม
        const vehicleType = document.getElementById('vehicle-type').value;
        const regDate = new Date(document.getElementById('reg-date').value);
        const carPrice = parseFloat(document.getElementById('car-price').value);
        const engineCC = parseFloat(document.getElementById('engine-cc').value);
        const taxDueDate = new Date(document.getElementById('tax-due-date').value);

        // 2. กำหนดค่าธรรมเนียมคงที่
        const transferFee = 100;
        const applicationFee = 5;
        const stampDutyRate = 0.005; // 0.5%

        // 3. คำนวณค่าอากรแสตมป์
        const stampDuty = carPrice * stampDutyRate;

        // 4. คำนวณค่าตรวจสภาพรถ (ตามอายุรถ)
        let inspectionFee = 0;
        const today = new Date();
        const vehicleAgeInYears = today.getFullYear() - regDate.getFullYear();

        if (vehicleType === 'car' && vehicleAgeInYears > 7) {
            inspectionFee = 200;
        } else if (vehicleType === 'motorcycle' && vehicleAgeInYears > 5) {
            inspectionFee = 100;
        }

        // 5. คำนวณภาษีรถประจำปี (ถ้าหมดอายุ)
        let annualTax = 0;
        if (today > taxDueDate) {
            if (vehicleType === 'car') {
                if (engineCC <= 600) {
                    annualTax = engineCC * 0.5;
                } else if (engineCC <= 1800) {
                    annualTax = (600 * 0.5) + ((engineCC - 600) * 1.5);
                } else {
                    annualTax = (600 * 0.5) + (1200 * 1.5) + ((engineCC - 1800) * 4);
                }
            } else if (vehicleType === 'motorcycle') {
                annualTax = 100;
            }
        }

        // 6. คำนวณยอดรวมทั้งหมด
        const totalCost = transferFee + applicationFee + stampDuty + inspectionFee + annualTax;

        // 7. แสดงผลลัพธ์
        document.getElementById('transfer-fee-display').textContent = `ค่าธรรมเนียมการโอน: ${transferFee.toFixed(2)} บาท`;
        document.getElementById('stamp-duty-display').textContent = `ค่าอากรแสตมป์: ${stampDuty.toFixed(2)} บาท`;
        document.getElementById('application-fee-display').textContent = `ค่าคำขอ: ${applicationFee.toFixed(2)} บาท`;
        document.getElementById('inspection-fee-display').textContent = `ค่าตรวจสภาพรถ: ${inspectionFee.toFixed(2)} บาท`;
        document.getElementById('annual-tax-display').textContent = `ภาษีรถประจำปี: ${annualTax.toFixed(2)} บาท`;
        document.getElementById('total-cost-display').textContent = `รวมค่าใช้จ่ายทั้งหมดโดยประมาณ:${totalCost.toFixed(2)} บาท`;
        
        resultContainer.style.display = 'block';
    });
});