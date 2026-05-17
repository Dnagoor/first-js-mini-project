function rolldice() {
    const numofdice=document.getElementById('numofdice').value;
    const diceres= document.getElementById('diceres');
    const diceimage=document.getElementById('dice');
    const values=[];
    const images=[];

    for(let i=0; i<numofdice;i++){
        const valuess=Math.floor(Math.random()*6)+1;
        values.push(valuess);
        images.push(`<img src="dice_images/${valuess}.png" alt="Dice ${valuess}">`);

    }

    diceres.textContent=`dice:${values.join(', ')}`;
    diceimage.innerHTML=images.join('');
}