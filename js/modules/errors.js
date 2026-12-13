// Custom error classes and error handling functions will go here

class OrderError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OrderError';
  }
}

function handleError(error) {
  const errorContainer = document.getElementById('error-container');
    console.error("Error container not found:", error.message);
    return;
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = error.message;
    errorContainer.appendChild(errorDiv);
    setTimeout(() => {
      errorDiv.remove()
    }, 3000);
}
