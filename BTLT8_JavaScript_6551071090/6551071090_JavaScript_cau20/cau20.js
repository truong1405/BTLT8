
$(document).ready(function () {
    let currentIndex = 0;
    const totalSlides = $(".slide").length;
    const visibleSlides = 5;
    const slideWidth = 160 + 5; // Chiều rộng ảnh + margin

    // Tự động trượt
    function autoSlide() {
        currentIndex = (currentIndex + 1) % (totalSlides - visibleSlides + 1);
        updateSlider();
    }
    let autoSlideInterval = setInterval(autoSlide, 2000); // Trượt mỗi 2 giây

    // Cập nhật vị trí slider
    function updateSlider() {
        const newTransform = -currentIndex * slideWidth;
        $(".slider").css("transform", `translateX(${newTransform}px)`);
    }

    // Xử lý nút "Trước"
    $("#prevArrow").click(function () {
        clearInterval(autoSlideInterval); // Tạm dừng tự động trượt
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalSlides - visibleSlides; // Quay về cuối nếu ở đầu
        }
        updateSlider();
        autoSlideInterval = setInterval(autoSlide, 2000); // Khởi động lại tự động trượt
    });

    // Xử lý nút "Sau"
    $("#nextArrow").click(function () {
        clearInterval(autoSlideInterval); // Tạm dừng tự động trượt
        if (currentIndex < totalSlides - visibleSlides) {
            currentIndex++;
        } else {
            currentIndex = 0; // Quay về đầu nếu ở cuối
        }
        updateSlider();
        autoSlideInterval = setInterval(autoSlide, 2000); // Khởi động lại tự động trượt
    });

    // Dừng tự động trượt khi hover
    $(".slider-container").hover(
        function () {
            clearInterval(autoSlideInterval);
        },
        function () {
            autoSlideInterval = setInterval(autoSlide, 2000);
        }
    );
});