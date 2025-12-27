function CalculateParallelogramArea(){
    // get the b and h input value:
    const b = baseValue('parallelogram-b'); 
    const h = heightValue('parallelogram-h');

    // calculate the calculation:
    const area = b * h;
    console.log(area);

    // set the value on the area calculation area:
    areaCalculation('result-area', area, 'parallelogram');

    document.getElementById('parallelogram-b').value = '';
    document.getElementById('parallelogram-h').value = '';
}