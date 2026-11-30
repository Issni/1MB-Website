const track = document.getElementById("track");
let moving = false;

track.addEventListener("wheel", function (event) {

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {

        event.preventDefault();

        if (moving) return;
        moving = true;

        const step = window.innerWidth * 0.92;
        const direction = Math.sign(event.deltaY);

        track.scrollBy({ left: step * direction });

        setTimeout(function () { moving = false; }, 700);
    }
}, { passive: false });
