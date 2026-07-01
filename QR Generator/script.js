const input = document.getElementById('text');
const qr = document.getElementById('qr');
const button = document.getElementById('btn');

button.addEventListener('click', () => {
  const text = input.value.trim() || 'Hello';
  QRCode.toDataURL(text, { width: 250, margin: 1 })
    .then(url => {
      qr.src = url;
      qr.alt = 'QR code for ' + text;
    })
    .catch(err => {
      console.error(err);
      alert('QR generation failed.');
    });
});
