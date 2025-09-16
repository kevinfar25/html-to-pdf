document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('converter-form');
    const htmlInput = document.getElementById('html-input');
    const filenameInput = document.getElementById('filename');
    const convertBtn = document.getElementById('convert-btn');
    const clearBtn = document.getElementById('clear-btn');
    const btnText = document.getElementById('btn-text');
    const spinner = document.getElementById('spinner');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        hideMessages();
        
        const html = htmlInput.value.trim();
        let filename = filenameInput.value.trim();
        
        if (!html) {
            showError('Please enter HTML content');
            return;
        }
        
        if (filename && !filename.endsWith('.pdf')) {
            filename += '.pdf';
        } else if (!filename) {
            filename = 'document.pdf';
        }
        
        setLoading(true);
        
        try {
            const response = await fetch('/convert', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ html, filename })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to generate PDF');
            }
            
            const blob = await response.blob();
            
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            
            showSuccess(`PDF generated successfully! Downloaded as ${filename}`);
        } catch (error) {
            showError(error.message);
        } finally {
            setLoading(false);
        }
    });
    
    clearBtn.addEventListener('click', () => {
        htmlInput.value = '';
        filenameInput.value = '';
        hideMessages();
        htmlInput.focus();
    });
    
    function setLoading(loading) {
        convertBtn.disabled = loading;
        if (loading) {
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
        } else {
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
        }
    }
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        successMessage.classList.add('hidden');
    }
    
    function showSuccess(message) {
        successMessage.textContent = message;
        successMessage.classList.remove('hidden');
        errorMessage.classList.add('hidden');
    }
    
    function hideMessages() {
        errorMessage.classList.add('hidden');
        successMessage.classList.add('hidden');
    }
});