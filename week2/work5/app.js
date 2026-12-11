function processsOrder(callback) {
    const orderStatus = `"จัดส่งสำเร็จแล้ว"`;
    callback(orderStatus) 
};

processsOrder(function(status){
    console.log(`สถานะสินค้าของคุณ: ${status}`)
});