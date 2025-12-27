function calculateTriangleArea(){
    // get the b and h input value:
    const b = baseValue('triangle-b'); 
    const h = heightValue('triangle-h');

    // calculate the calculation:
    const area = 0.5 * b * h;

    // set the value on the area calculation area:
    areaCalculation('result-area', area, 'triangle');

    document.getElementById('triangle-b').value = '';
    document.getElementById('triangle-h').value = '';
}