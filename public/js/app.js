// =====================================================
// API — habla con el backend Node.js/Express (que a su
// vez consulta la base MySQL real "videoclub")
// =====================================================
const API = '/api/socios';

async function apiListar(filtro) {
    const url = filtro ? `${API}?q=${encodeURIComponent(filtro)}` : API;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al listar socios');
    return res.json();
}

async function apiObtener(id) {
    const res = await fetch(`${API}/${id}`);
    if (!res.ok) throw new Error('Socio no encontrado');
    return res.json();
}

async function apiCrear(datos) {
    const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al crear socio');
    }
    return res.json();
}

async function apiActualizar(id, datos) {
    const res = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al actualizar socio');
    }
    return res.json();
}

async function apiEliminar(id) {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error al eliminar socio');
    return res.json();
}

// =====================================================
// NAVEGACIÓN
// =====================================================
function mostrarVista(nombre) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + nombre).classList.add('active');
    document.querySelectorAll('.navmenu button').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.navmenu button[data-view="${nombre}"]`);
    if (btn) btn.classList.add('active');

    if (nombre === 'dashboard') renderDashboard();
    if (nombre === 'listado') limpiarBusqueda();
    if (nombre === 'crear') resetFormulario();
}

// =====================================================
// RENDER: DASHBOARD
// =====================================================
async function renderDashboard() {
    try {
        const socios = await apiListar();
        document.getElementById('dash-sub').textContent =
            `Accesos rápidos a los módulos del sistema Videoclub · ${socios.length} socio(s) registrado(s)`;
        const ultimo = socios.length
            ? [...socios].sort((a, b) => b.cod_socio - a.cod_socio)[0]
            : null;
        document.getElementById('dash-ultimo').textContent =
            ultimo ? `${ultimo.nom_socio} ${ultimo.ape_socio}` : 'Sin registros aún';
    } catch (e) {
        document.getElementById('dash-sub').textContent = 'No se pudo conectar con el servidor / la base de datos.';
    }
}

// =====================================================
// RENDER: LISTADO
// =====================================================
async function ejecutarBusqueda() {
    const q = document.getElementById('buscar-input').value.trim();
    await renderTabla(q);
}

async function limpiarBusqueda() {
    document.getElementById('buscar-input').value = '';
    await renderTabla('');
}

async function renderTabla(filtro) {
    const cont = document.getElementById('tabla-socios');
    cont.innerHTML = `<div class="empty">Cargando...</div>`;

    let socios;
    try {
        socios = await apiListar(filtro);
    } catch (e) {
        cont.innerHTML = `<div class="empty">No se pudo conectar con el servidor. ¿Está corriendo <code>node server.js</code> y MySQL?</div>`;
        return;
    }

    if (socios.length === 0) {
        cont.innerHTML = `<div class="empty">No se encontraron socios${filtro ? ' para "' + escapeHtml(filtro) + '"' : ''}.</div>`;
        return;
    }

    let html = `<table><thead><tr>
        <th>#</th><th>Nombre</th><th>Apellido</th><th>Teléfono</th><th>Fecha ingreso</th><th></th>
    </tr></thead><tbody>`;

    socios.forEach(s => {
        html += `<tr>
            <td class="badge">#${s.cod_socio}</td>
            <td>${escapeHtml(s.nom_socio)}</td>
            <td>${escapeHtml(s.ape_socio)}</td>
            <td>${escapeHtml(s.tel_socio || '')}</td>
            <td>${escapeHtml(formatearFecha(s.f_ing_socio))}</td>
            <td class="row-actions">
                <button class="btn btn-outline" onclick="abrirEdicion(${s.cod_socio})">Editar</button>
                <button class="btn btn-danger" onclick="confirmarEliminar(${s.cod_socio}, '${escapeHtml(s.nom_socio)}')">Eliminar</button>
            </td>
        </tr>`;
    });

    html += `</tbody></table>`;
    cont.innerHTML = html;
}

async function confirmarEliminar(id, nombre) {
    if (!confirm(`¿Eliminar a ${nombre}?`)) return;
    try {
        await apiEliminar(id);
        mostrarMensaje('listado-msg', 'ok', 'Socio eliminado correctamente.');
        await renderTabla(document.getElementById('buscar-input').value.trim());
    } catch (e) {
        mostrarMensaje('listado-msg', 'err', e.message);
    }
}

// =====================================================
// RENDER: CREAR / EDITAR
// =====================================================
let editandoId = null;

function resetFormulario() {
    editandoId = null;
    document.getElementById('form-socio').reset();
    document.getElementById('f-id').value = '';
    document.getElementById('form-eyebrow').textContent = 'Módulo 02';
    document.getElementById('form-title').textContent = 'Nuevo socio';
    document.getElementById('form-sub').textContent = 'Completá los datos para dar de alta un socio';
    document.getElementById('btn-guardar').textContent = 'Guardar socio';
    document.getElementById('form-msg').innerHTML = '';
}

async function abrirEdicion(id) {
    let s;
    try {
        s = await apiObtener(id);
    } catch (e) {
        return;
    }
    editandoId = id;
    document.getElementById('f-id').value = id;
    document.getElementById('f-nom').value = s.nom_socio;
    document.getElementById('f-ape').value = s.ape_socio;
    document.getElementById('f-dir').value = s.dir_socio || '';
    document.getElementById('f-tel').value = s.tel_socio || '';
    document.getElementById('f-fing').value = formatearFecha(s.f_ing_socio);
    document.getElementById('form-eyebrow').textContent = 'Módulo 01 · Editar';
    document.getElementById('form-title').textContent = `Editar socio #${id}`;
    document.getElementById('form-sub').textContent = 'Modificá los datos y guardá los cambios';
    document.getElementById('btn-guardar').textContent = 'Guardar cambios';
    document.getElementById('form-msg').innerHTML = '';
    mostrarVista('crear');
}

async function guardarSocio(evt) {
    evt.preventDefault();
    const datos = {
        nom_socio: document.getElementById('f-nom').value.trim(),
        ape_socio: document.getElementById('f-ape').value.trim(),
        dir_socio: document.getElementById('f-dir').value.trim(),
        tel_socio: document.getElementById('f-tel').value.trim(),
        f_ing_socio: document.getElementById('f-fing').value
    };

    if (!datos.nom_socio || !datos.ape_socio || !datos.f_ing_socio) {
        mostrarMensaje('form-msg', 'err', 'Nombre, apellido y fecha de ingreso son obligatorios.');
        return false;
    }

    try {
        if (editandoId) {
            await apiActualizar(editandoId, datos);
            mostrarVista('listado');
            mostrarMensaje('listado-msg', 'ok', 'Socio actualizado correctamente.');
        } else {
            await apiCrear(datos);
            mostrarVista('listado');
            mostrarMensaje('listado-msg', 'ok', 'Socio registrado correctamente.');
        }
        await renderTabla('');
    } catch (e) {
        mostrarMensaje('form-msg', 'err', e.message);
    }
    return false;
}

// =====================================================
// UTILIDADES
// =====================================================
function mostrarMensaje(idCont, tipo, texto) {
    document.getElementById(idCont).innerHTML =
        `<div class="alert alert-${tipo}">${escapeHtml(texto)}</div>`;
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function formatearFecha(valor) {
    // MySQL puede devolver la fecha como objeto Date serializado o string 'YYYY-MM-DDT...'
    if (!valor) return '';
    return String(valor).substring(0, 10);
}

// =====================================================
// INICIO
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.navmenu button[data-view]').forEach(b => {
        b.addEventListener('click', () => mostrarVista(b.dataset.view));
    });
    document.getElementById('form-socio').addEventListener('submit', guardarSocio);
    document.getElementById('loading').style.display = 'none';
    mostrarVista('dashboard');
});
