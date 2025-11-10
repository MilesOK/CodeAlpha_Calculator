const input = document.querySelector('input')

function btnDisplay(button) {
    input.value += button
}

function btnClear() {
    input.value = ''
}

function sqrtDisplay() {
  const sqrtResult = Math.sqrt(Number(input.value));
  // console.log(sqrtResult);
  if(isNaN(sqrtResult)) {
    input.value = 'Error';
    return;
  }
  else{
    input.value = sqrtResult;
  }
}
function btnCal() {
    try {
      
      if (input.value.trim() === '') return;
      const result = eval(input.value);
      input.value = result; 
      afterCal = true
    } catch (error) {
      input.value = 'Error';
      afterCal = true
    }
  }
