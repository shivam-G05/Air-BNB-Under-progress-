<script>
  const form = document.getElementById('listingForm');
  form.addEventListener('submit', function (e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    }
    form.classList.add('was-validated');
    // apply red/green borders
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.classList.remove('border-red-500', 'border-green-500');
      if (!input.checkValidity()) {
        input.classList.add('border-red-500');
      } else {
        input.classList.add('border-green-500');
      }
    });
  });
</script>
