document.addEventListener('DOMContentLoaded', function() {

    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            
            event.preventDefault();

            const owner = document.getElementById('ownerName').value;
            const dog = document.getElementById('dogName').value;

            alert("شكراً لك يا " + owner + "! تم استلام طلب حجز الكلب (" + dog + ") بنجاح. سنتواصل معك قريباً.");
            
            bookingForm.reset();
        });
    }
});