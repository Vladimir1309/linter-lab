const basePrice = 1000;
const discount = 100;
let finalPrice = basePrice;

if (discount === 100) {
    finalPrice += discount;
    console.log(`Скидка применена: ${discount}`);
}

console.log(`Итого к оплате: ${finalPrice}`);