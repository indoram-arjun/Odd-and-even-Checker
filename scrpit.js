document.getElementById('getnumber').addEventListener('click', function () {
    const numberInput = document.getElementById('numberInput').value;
    const outputBox = document.querySelector('.output-box');
    const outputNumber = document.getElementById('output-number');
    const outputMessage = document.getElementById('output-message');

    if (numberInput === '') {
        alert('Please enter a number.');
        return;
    }

    outputNumber.textContent = numberInput;

    if (numberInput % 2 === 0) {
        outputMessage.textContent = 'This is an even number.';
    } else {
        outputMessage.textContent = 'This is an odd number.';
    }

    outputBox.style.display = 'block';
    outputBox.classList.add('slide-in');
    document.getElementById('numberInput').value = '';
});
resetInput = () => {
}