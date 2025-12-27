function baseValue(id){
    const baseValueInput = document.getElementById(id);
    const baseValue = baseValueInput.value;
    const base = parseInt(baseValue);
    return base;
}