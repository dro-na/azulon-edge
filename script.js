// Dropdown Toggle

const dropbtn = document.querySelector('#dropbtn');
const dropdown = document.querySelector('.dropdown');

let isOpen = false;

dropbtn.onclick = function OpendropDown(){
isOpen = !isOpen;
if(isOpen){
    dropdown.style.display = 'block'
}else{
    dropdown.style.display = 'none'
}
};

// CLOSE WHEN CLICKING OUTSIDE
document.onclick = function (e) {
  if (!dropdown.contains(e.target) && e.target !== dropbtn) {
    dropdown.style.display = 'none';
    isOpen = false;
  }
};

