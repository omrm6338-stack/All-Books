


function search(){
  let input=document.querySelector(".searching").value.toLowerCase();
  let cards=document.getElementsByClassName("book-card");
  for(let i=0;i< cards.length;i++){
    let info=cards[i].querySelector(".photo-info").innerText.toLowerCase();
    if(info.includes(input)){
      cards[i].style.display="";
    }
    else{
      cards[i].style.display="none";
    }
  }
};