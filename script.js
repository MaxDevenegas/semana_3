let registros = JSON.parse(localStorage.getItem('registros')) || [];


function guardarRegistro() {
const rut = document.getElementById('rut').value.trim();
const nombres = document.getElementById('nombres').value.trim();
const apellidos = document.getElementById('apellidos').value.trim();
const direccion = document.getElementById('direccion').value.trim();
const ciudad = document.getElementById('ciudad').value.trim();
const telefono = document.getElementById('telefono').value.trim();
const email = document.getElementById('email').value.trim();
const fecha = document.getElementById('fecha').value;
const estado = document.getElementById('estado').value;
const comentarios = document.getElementById('comentarios').value.trim();


if (!rut || !nombres || !apellidos || !direccion || !ciudad || !telefono || !email || !fecha || !estado) {
alert('Por favor, complete todos los campos obligatorios.');
return;
}


const existente = registros.find(r => r.rut === rut);
if (existente) {
if (!confirm('El registro ya existe. ¿Desea sobrescribirlo?')) return;
Object.assign(existente, { rut, nombres, apellidos, direccion, ciudad, telefono, email, fecha, estado, comentarios });
} else {
registros.push({ rut, nombres, apellidos, direccion, ciudad, telefono, email, fecha, estado, comentarios });
}


localStorage.setItem('registros', JSON.stringify(registros));
mostrarRegistros();
document.getElementById('fichaForm').reset();
}


function mostrarRegistros() {
const tbody = document.querySelector('#tablaRegistros tbody');
tbody.innerHTML = '';
registros.forEach(r => {
const row = `<tr><td>${r.rut}</td><td>${r.nombres}</td><td>${r.apellidos}</td><td>${r.ciudad}</td><td>${r.email}</td></tr>`;
tbody.innerHTML += row;
});
}


function buscarPorApellido() {
const apellido = document.getElementById('buscarApellido').value.trim().toLowerCase();
const resultados = registros.filter(r => r.apellidos.toLowerCase().includes(apellido));
const tbody = document.querySelector('#tablaRegistros tbody');
tbody.innerHTML = '';
resultados.forEach(r => {
const row = `<tr><td>${r.rut}</td><td>${r.nombres}</td><td>${r.apellidos}</td><td>${r.ciudad}</td><td>${r.email}</td></tr>`;
tbody.innerHTML += row;
});
}


function cerrarFormulario() {
if (confirm('¿Seguro que desea cerrar el formulario?')) {
window.close();
}
}


mostrarRegistros();