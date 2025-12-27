function calculateEllipseArea(){
    // get the value from input:
    const a = baseValue('ellipse-a');
    const b = heightValue('ellipse-b');

    // calculate the area:
    const area = 3.14 *a * b;
    const floatArea = parseInt(area)

    // set the area value on the calculate area:
    areaCalculation('result-area', floatArea, 'ellipse')

    document.getElementById('ellipse-a').value = '';
    document.getElementById('ellipse-b').value = '';
}