const navPortfolio = document.querySelector(".nav_portfolio");
const navAbout = document.querySelector(".nav_about");
const navContact = document.querySelector(".nav_contact");
const navbar = document.querySelector(".navbar");
const navMenuToggler =document.querySelector(".nav_menu_toggler");
const navbarMenu = document.querySelector(".navbar-menu");


const logo = document.querySelector(".logo");

const cabinOverlay = document.querySelector(".cabin_overlay");

const cabinBtn = document.querySelector(".cabin_btn");
const cakeBtn = document.querySelector(".cake_btn");
const circusBtn = document.querySelector(".circus_btn");
const gameBtn = document.querySelector(".game_btn");
const safeBtn = document.querySelector(".safe_btn");
const submarineBtn = document.querySelector(".submarine_btn");


const titleCabinOverlay = document.querySelector(".title_cabin_overlay");
const titleCakeOverlay = document.querySelector(".title_cake_overlay");
const titleCircusOverlay = document.querySelector(".title_circus_overlay");
const titleGameOverlay = document.querySelector(".title_game_overlay");
const titleSafeOverlay = document.querySelector(".title_safe_overlay");
const titleSubmarineOverlay = document.querySelector(".title_submarine_overlay");
const imgCabinOverlay = document.querySelector(".img_cabin_overlay");
const imgCakeOverlay = document.querySelector(".img_cake_overlay");
const imgCircusOverlay = document.querySelector(".img_circus_overlay");
const imgGameOverlay = document.querySelector(".img_game_overlay");
const imgSafeOverlay = document.querySelector(".img_safe_overlay");
const imgSubmarineOverlay = document.querySelector(".img_submarine_overlay");



const closeOverlayB = document.querySelector(".close_btn_b");
const closeOverlayCabin = document.querySelector(".close_overlay_cabin");


cabinBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleCabinOverlay.classList.add("show");
    imgCabinOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleCabinOverlay.classList.remove("show");
        imgCabinOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleCabinOverlay.classList.remove("show");
        imgCabinOverlay.classList.remove("show");
    });
});


cakeBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleCakeOverlay.classList.add("show");
    imgCakeOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show")
        titleCakeOverlay.classList.remove("show");
        imgCakeOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show")
        titleCakeOverlay.classList.remove("show");
        imgCakeOverlay.classList.remove("show");
    });
});


circusBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleCircusOverlay.classList.add("show");
    imgCircusOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleCircusOverlay.classList.remove("show");
        imgCircusOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleCircusOverlay.classList.remove("show");
        imgCircusOverlay.classList.remove("show");
    });
});


gameBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleGameOverlay.classList.add("show");
    imgGameOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleGameOverlay.classList.remove("show");
        imgGameOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleGameOverlay.classList.remove("show");
        imgGameOverlay.classList.remove("show");
    });
});



safeBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleSafeOverlay.classList.add("show");
    imgSafeOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleSafeOverlay.classList.remove("show");
        imgSafeOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleSafeOverlay.classList.remove("show");
        imgSafeOverlay.classList.remove("show");
    });
});


submarineBtn.addEventListener("click", ()=>{
    cabinOverlay.classList.add("show");
    titleSubmarineOverlay.classList.add("show");
    imgSubmarineOverlay.classList.add("show");
    
    closeOverlayB.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleSubmarineOverlay.classList.remove("show");
        imgSubmarineOverlay.classList.remove("show");
    });
    
    closeOverlayCabin.addEventListener("click", ()=>{
        cabinOverlay.classList.remove("show");
        titleSubmarineOverlay.classList.remove("show");
        imgSubmarineOverlay.classList.remove("show");
    });
});

navMenuToggler.addEventListener("click", ()=>{
    navbarMenu.classList.toggle("show");
})


window.addEventListener("scroll", ()=>{
    if (window.scrollY > 100){
        navbar.classList.add("navbar_scrol");
        logo.classList.add("logo_scrol")
    } else{
        navbar.classList.remove("navbar_scrol");
        logo.classList.remove("logo_scrol");
    }
})


window.addEventListener("scroll", ()=>{
    if (window.scrollY > 300 && window.scrollY < 1100) {
        navPortfolio.classList.add("nav-scrol");
    }
    else{
        navPortfolio.classList.remove("nav-scrol")
    }
})

navPortfolio.addEventListener("click", ()=>{
    window.scrollTo({
        top: 640,
        behavior: "smooth"
    })
})

window.addEventListener("scroll", ()=>{
    if (window.scrollY > 1099 && window.scrollY < 1700){
        navAbout.classList.add("nav-scrol");
    }
    else{
        navAbout.classList.remove("nav-scrol");
    }
})

navAbout.addEventListener("click", ()=>{
    window.scrollTo({
        top: 1460,
        behavior: "smooth"
    })
})

window.addEventListener("scroll", ()=>{
    if (window.scrollY > 1699 ){
        navContact.classList.add("nav-scrol");
    }
    else{
        navContact.classList.remove("nav-scrol");
    }
})

navContact.addEventListener("click", ()=>{
    window.scrollTo({
        top: 2000,
        behavior: "smooth"
    })
});

