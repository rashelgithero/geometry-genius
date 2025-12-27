function areaCalculation(id, area, shapeName){
    const areaDisplay = document.getElementById(id);
    const h4 = document.createElement('h4');
    h4.innerText = `${shapeName} area: ${area}`;
    h4.style.textAlign = 'center';
    h4.style.fontSize = '20px';
    h4.style.color = 'white';
    h4.style.backgroundColor = 'gray';
    h4.style.borderBottom = ' 1px solid white'
    h4.style.padding = ' 5px 0 5px 0'
    areaDisplay.appendChild(h4);
    return areaDisplay;
}