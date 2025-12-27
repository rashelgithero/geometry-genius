function calculateRectangleArea(){
    // get w and l values:
    const w = baseValue('rectangle-w') 
    const l = heightValue('rectangle-l');
    // calcute the area:
    const area = w * l;
    // set the value on the calculation area:
    areaCalculation('result-area', area, 'rectangle')

    document.getElementById('rectangle-w').value = '';
    document.getElementById('rectangle-l').value = '';
}