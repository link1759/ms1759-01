document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountSpan = document.getElementById('cart-count');
    let cartCount = 0;
    let cartItems = []; // Lưu trữ chi tiết các sản phẩm trong giỏ hàng

    // Lắng nghe sự kiện click cho tất cả các nút 'Thêm vào giỏ'
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            
            // Lấy thông tin sản phẩm từ thẻ HTML data-*
            const productId = productCard.getAttribute('data-id');
            const productName = productCard.getAttribute('data-name');
            const productPrice = productCard.getAttribute('data-price');

            // 1. Cập nhật số lượng giỏ hàng
            cartCount++;
            cartCountSpan.textContent = cartCount;

            // 2. Thêm sản phẩm vào mảng (dùng cho trang thanh toán sau này)
            cartItems.push({
                id: productId,
                name: productName,
                price: parseInt(productPrice),
                quantity: 1
            });

            // 3. Thông báo cho người dùng (tạm thời)
            alert(`Đã thêm ${productName} vào giỏ hàng!`);

            // 4. Lưu giỏ hàng vào Local Storage để sử dụng ở trang thanh toán
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        });
    });

    // Lấy giỏ hàng đã lưu khi tải trang
    const storedCart = localStorage.getItem('cartItems');
    if (storedCart) {
        cartItems = JSON.parse(storedCart);
        // Cập nhật số lượng hiển thị trên icon giỏ hàng
        cartCount = cartItems.length; 
        cartCountSpan.textContent = cartCount;
    }
    
    // Xử lý sự kiện click vào icon giỏ hàng
    const cartIcon = document.getElementById('cart-icon');
    cartIcon.addEventListener('click', () => {
        // Chuyển hướng đến trang thanh toán (sẽ tạo sau)
        // window.location.href = 'checkout.html';
        alert(`Trong giỏ hàng hiện có ${cartCount} sản phẩm. (Chuyển đến trang thanh toán)`);
    });
});
