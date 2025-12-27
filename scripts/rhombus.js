function calculateRhombusArea(){
    // get the b and h input value:
    const b = baseValue('rhombus-1'); 
    const h = heightValue('rhombus-2');

    // calculate the calculation:
    const area = .5 * b * h;
    console.log(area);

    // set the value on the area calculation area:
    areaCalculation('result-area', area, 'rhombus');


    document.getElementById('rhombus-1').value = '';
    document.getElementById('rhombus-2').value = '';
}