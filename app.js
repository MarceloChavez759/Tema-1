// Generar número de factura automático al cargar
document.addEventListener('DOMContentLoaded', () => {
    const nroFactura = document.getElementById('nro-factura');
    const aleatorio = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    nroFactura.innerText = `001-001-${aleatorio}`;
    
    // Setear fecha de hoy por defecto
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fecha-emision').value = hoy;

    // Agregar una fila inicial
    agregarFila();
});

function agregarFila() {
    const tbody = document.getElementById('detalle-productos');
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td><input type="text" class="input-desc" placeholder="Producto/Servicio" required></td>
        <td><input type="number" class="input-qty" value="1" min="1" oninput="calcularTotales()"></td>
        <td><input type="number" class="input-price" value="0" min="0" oninput="calcularTotales()"></td>
        <td class="subtotal-celda">0.00</td>
        <td class="no-print"><button class="btn-danger" onclick="eliminarFila(this)">Eliminar</button></td>
    `;
    
    tbody.appendChild(tr);
    calcularTotales();
}

function eliminarFila(btn) {
    const fila = btn.parentNode.parentNode;
    if (document.querySelectorAll('#detalle-productos tr').length > 1) {
        fila.remove();
        calcularTotales();
    } else {
        alert("La factura debe tener al menos un producto.");
    }
}

function calcularTotales() {
    const filas = document.querySelectorAll('#detalle-productos tr');
    let subtotalGeneral = 0;

    filas.forEach(fila => {
        const qty = parseFloat(fila.querySelector('.input-qty').value) || 0;
        const price = parseFloat(fila.querySelector('.input-price').value) || 0;
        
        const subtotalFila = qty * price;
        fila.querySelector('.subtotal-celda').innerText = subtotalFila.toLocaleString('es-PY', { minimumFractionDigits: 2 });
        
        subtotalGeneral += subtotalFila;
    });

    const iva = subtotalGeneral * 0.10;
    const totalFinal = subtotalGeneral + iva;

    // Actualizar labels
    document.getElementById('res-subtotal').innerText = subtotalGeneral.toLocaleString('es-PY', { minimumFractionDigits: 2 });
    document.getElementById('res-iva').innerText = iva.toLocaleString('es-PY', { minimumFractionDigits: 2 });
    document.getElementById('res-total').innerText = totalFinal.toLocaleString('es-PY', { minimumFractionDigits: 2 });
}

function imprimirFactura() {
    const cliente = document.getElementById('cliente-nombre').value;
    const ruc = document.getElementById('cliente-ruc').value;

    // Validación básica
    if (!cliente || !ruc) {
        alert("Por favor, complete los datos del cliente antes de imprimir.");
        return;
    }

    // Disparar ventana de impresión del navegador
    window.print();
}