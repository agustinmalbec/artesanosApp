

document.querySelectorAll('.addFriendButton').forEach(button => {
    button.addEventListener('click', async function () {
        const userId = this.dataset.id;
        this.disabled = true;
        this.textContent = 'Enviando...';
        try {
            const res = await fetch(`/notifications/friend/${userId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) throw new Error('Error al enviar la solicitud');
            this.textContent = 'Solicitud enviada';
        } catch (error) {
            this.disabled = false;
            this.textContent = 'Reintentar';
        }
    });
});