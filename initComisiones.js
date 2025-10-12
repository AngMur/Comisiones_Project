// Función para inicializar comisiones
function inicializarComisiones() {
    // Array para almacenar las comisiones
    let comisiones = [];

    // Referencias a elementos
    const modal = document.getElementById('modal');
    const btnOpenModal = document.getElementById('btnOpenModal');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnCancelar = document.getElementById('btnCancelar');
    const btnGuardar = document.getElementById('btnGuardar');
    const form = document.getElementById('comisionForm');
    const formFields = document.getElementById('formFields');
    const tableBody = document.getElementById('tableBody');

    // Verificar que los elementos existan
    if (!modal || !btnOpenModal) return;

    // Abrir modal
    btnOpenModal.addEventListener('click', function() {
        modal.classList.add('active');
    });

    // Cerrar modal
    function closeModal() {
        modal.classList.remove('active');
        if (form) form.reset();
        if (formFields) formFields.classList.remove('visible');
    }

    btnCloseModal.addEventListener('click', closeModal);
    if (btnCancelar) btnCancelar.addEventListener('click', closeModal);

    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Mostrar campos al seleccionar tipo de comisión
    document.querySelectorAll('input[name="tipoComision"]').forEach(radio => {
        radio.addEventListener('change', function() {
            setTimeout(() => {
                if (formFields) formFields.classList.add('visible');
            }, 10);
        });
    });

    // Guardar comisión
    if (btnGuardar) {
        btnGuardar.addEventListener('click', function() {
            if (form && form.checkValidity()) {
                // Obtener datos del formulario
                const tipoComision = document.querySelector('input[name="tipoComision"]:checked')?.value;
                const desarrollo = document.getElementById('desarrollo')?.value;
                const fecha = document.getElementById('fecha')?.value;
                const concepto = document.getElementById('concepto')?.value;
                const vendedor = document.getElementById('vendedor')?.value;
                const cliente = document.getElementById('cliente')?.value;
                const departamento = document.getElementById('departamento')?.value;
                const precio = parseFloat(document.getElementById('precio')?.value || 0);
                const porcentaje = parseFloat(document.getElementById('porcentaje')?.value || 0);
                
                if (!tipoComision) {
                    alert('Por favor selecciona un tipo de comisión');
                    return;
                }
                
                // Calcular comisión
                const comision = precio * (porcentaje / 100);
                
                // Crear objeto de comisión
                const nuevaComision = {
                    id: Date.now(),
                    tipo: tipoComision,
                    desarrollo,
                    fecha,
                    concepto,
                    vendedor,
                    cliente,
                    departamento,
                    precio,
                    porcentaje,
                    comision
                };
                
                // Agregar a array
                comisiones.push(nuevaComision);
                
                // Actualizar tabla
                actualizarTabla();
                
                alert('¡Comisión guardada exitosamente!');
                
                // Limpiar formulario pero mantener modal abierto
                form.reset();
                if (formFields) formFields.classList.remove('visible');
            } else if (form) {
                form.reportValidity();
            }
        });
    }

    // Actualizar tabla
    function actualizarTabla() {
        if (!tableBody) return;
        
        if (comisiones.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">
                        <div class="preview-empty">
                            <div class="preview-empty-icon">📋</div>
                            <p>No hay comisiones registradas</p>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tableBody.innerHTML = comisiones.map(com => `
                <tr>
                    <td><span class="badge badge-${com.tipo}">${com.tipo.charAt(0).toUpperCase() + com.tipo.slice(1)}</span></td>
                    <td>${com.vendedor}</td>
                    <td>${com.cliente}</td>
                    <td><strong>${com.departamento}</strong></td>
                    <td class="currency">$${com.comision.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    <td><button class="btn-delete" onclick="eliminarComision(${com.id})">🗑️</button></td>
                </tr>
            `).join('');
        }
        
        // Actualizar estadísticas
        actualizarEstadisticas();
    }

    // Actualizar estadísticas
    function actualizarEstadisticas() {
        const totalComisiones = comisiones.reduce((sum, com) => sum + com.comision, 0);
        const totalElement = document.getElementById('totalComisiones');
        const registrosElement = document.getElementById('cantidadRegistros');
        
        if (totalElement) {
            totalElement.textContent = '$' + totalComisiones.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2});
        }
        if (registrosElement) {
            registrosElement.textContent = comisiones.length;
        }
    }

    // Eliminar comisión (hacerla global)
    window.eliminarComision = function(id) {
        if (confirm('¿Estás seguro de eliminar esta comisión?')) {
            comisiones = comisiones.filter(com => com.id !== id);
            actualizarTabla();
        }
    };

    // Inicializar tabla
    actualizarTabla();
}