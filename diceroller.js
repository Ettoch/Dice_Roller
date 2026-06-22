function rolldice(){
    const numdice=document.getElementById("num").value;
    const diceResult =document.getElementById("diceresult");
    const diceImages =document.getElementById("diceimages");
    const values=[];
    const images=[];

    for(let i=0; i<numdice ;i++){
        const value=Math.floor(Math.random() * 6)+1;
        values.push(value);
        images.push(`<img src="imagess/${value}.png" alt="Dice ${value}">`);
    }
    diceResult.textContent=`dice : ${values.join(' , ')}`;
    console.log(`dice : ${values.join(' , ')}`);
    diceImages.innerHTML =images.join('');
}
