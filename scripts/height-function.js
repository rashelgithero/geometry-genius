function heightValue(id){
    const heightValueInput = document.getElementById(id);
    const heightValue = heightValueInput.value;
    const height = parseInt(heightValue);
    return height;
}