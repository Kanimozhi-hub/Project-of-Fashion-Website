//navtop loginicon popup:
let openBtn = document.getElementById("openLogin");
        let closeBtn = document.getElementById("closeLogin");
        let popupicon = document.getElementById("popupicon");

        // Open popup
        openBtn.onclick = function () {
            popupicon.style.display = "flex";
        }

        // Close popup using close icon
        closeBtn.onclick = function () {
            popupicon.style.display = "none";
        }

        // Close popup when clicking outside box
        window.onclick = function (e) {
            if (e.target == popupicon) {
                popupicon.style.display = "none";
            }
        }

  //nav-lointext popup:
  let opentextBtn = document.getElementById("textLogin");
        let closetextBtn = document.getElementById("closetextLogin");
        let popuptext = document.getElementById("popuptext");

        // Open popup
        opentextBtn.onclick = function () {
            popuptext.style.display = "flex";
        }

        // Close popup using close icon
        closetextBtn.onclick = function () {
            popuptext.style.display = "none";
        }

        // Close popup when clicking outside box
        window.onclick = function (e) {
            if (e.target == popuptext) {
                popuptext.style.display = "none";
            }
        }      
        