const socket = io();

document.addEventListener('DOMContentLoaded', () => {
    socket.on('newNotification', data => {
        const commentsContainer = document.getElementById('commentsContainer');
        const friendsContainer = document.getElementById('friendsContainer');
        if (data.type === 'comment') {
            const newNoti = `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <img src="/${data.avatar}" alt="Avatar" class="rounded-circle" width="40" height="40">
                    <strong>Comentario de:${data.username}</strong>
                </div>
                <div class="d-flex gap-2">
                    <a href="/images/${data.image}" class="btn btn-success btn-sm">Ver comentario</a><a
                        href="/notifications/update/${data.id}" class="btn btn-danger btn-sm">X</a>
                </div>
            </li>
        `;
            commentsContainer.insertAdjacentHTML('afterbegin', newNoti);
        } else if (data.type === 'friend') {
            const newNoti = `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <img src="/${data.avatar}" alt="Avatar" class="rounded-circle" width="40" height="40">
                    <strong>Solicitud de amistad de:${data.username}</strong>
                </div>
                <div class="d-flex gap-2">
                    <form action="/friends/${data.id}" method="post" class="d-inline">
                        <input type="hidden" name="id_user_from" value="${data.user_id_send}" />
                        <input type="hidden" name="id_user_to" value="${data.user_id_receives}}" />
                        <button type="submit" class="btn btn-success btn-sm" name="action"
                            value="accept">Aceptar</button>
                        <button type="submit" class="btn btn-danger btn-sm" name="action"
                            value="decline">Rechazar</button>
                    </form>
                </div>
            </li>
        `;
            friendsContainer.insertAdjacentHTML('afterbegin', newNoti);
        } else {
            const newNoti = `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <img src="/${data.avatar}" alt="Avatar" class="rounded-circle" width="40" height="40">
                    <strong>El usuario:${data.username}</strong>
                </div>
                <div class="d-flex gap-2">
                    <p>Ha ${data.response} tu solicitud de amistad</p>
                </div>
            </li>
        `;
            friendsContainer.insertAdjacentHTML('afterbegin', newNoti);
        }
        refreshCount(+1);
    });

    async function loadNotifications() {
        try {
            const res = await fetch('/notifications');
            const data = await res.json();
            const comments = [];
            const friends = [];
            data.forEach(e => { e.type === 'comment' ? comments.push(e) : friends.push(e); });

            const commentsContainer = document.getElementById('commentsContainer');
            const friendsContainer = document.getElementById('friendsContainer');
            if (data.length === 0) {
                commentsContainer.innerHTML = '<p class="text-muted">Sin notificaciones nuevas.</p>';
            } else {
                commentsContainer.innerHTML = comments.map(n => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <img src="/${n.avatar}" alt="Avatar" class="rounded-circle" width="40" height="40">
                    <strong>Comentario de:${n.usuario_envia}</strong>
                </div>
                <div class="d-flex gap-2">
                    <a href="/images/${n.image}" class="btn btn-success btn-sm">Ver comentario</a>
                    <a href="/notifications/update/${n.id}" class="btn btn-danger btn-sm">X</a>
                </div>
            </li>
        `).join('');
                friendsContainer.innerHTML = friends.map(n => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <img src="/${n.avatar}" alt="Avatar" class="rounded-circle" width="40" height="40">
                    <strong>Solicitud de amistad de:${n.usuario_envia}</strong>
                </div>
                <div class="d-flex gap-2">
                    <form action="/friends/${n.id}" method="post" class="d-inline">
                        <input type="hidden" name="id_user_from" value="${n.user_id_send}" />
                        <input type="hidden" name="id_user_to" value="${n.user_id_receives}}" />
                        <button type="submit" class="btn btn-success btn-sm" name="action"
                            value="accept">Aceptar</button>
                        <button type="submit" class="btn btn-danger btn-sm" name="action"
                            value="decline">Rechazar</button>
                    </form>
                </div>
            </li>
        `).join('');
            }
            document.getElementById('counter').textContent = data.length;
        } catch (err) {
            console.error(err);
        }
    }
    loadNotifications();
    function refreshCount(sum) {
        const counter = document.getElementById('counter');
        counter.textContent = parseInt(counter.textContent || '0') + sum;
    }
}); 