function calculatePentagonArea(){
    // get the b and h input value:
    const p = baseValue('pentagon-p'); 
    const b = heightValue('pentagon-b');

    // calculate the calculation:
    const area = .5 * p * b;
    console.log(area);

    // set the value on the area calculation area:
    areaCalculation('result-area', area, 'pentagon');

    document.getElementById('pentagon-p').value = '';
    document.getElementById('pentagon-b').value = '';
}