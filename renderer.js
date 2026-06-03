const productos = [];

const codigo = document.getElementById("codigo");
const producto = document.getElementById("producto");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const cantidad = document.getElementById("cantidad");

const tabla = document.getElementById("tablaProductos");
const totalInventario = document.getElementById("totalInventario");

document.getElementById("guardar").addEventListener("click", guardarProducto);
document.getElementById("limpiar").addEventListener("click", limpiarCampos);
document.getElementById("pdf").addEventListener("click", generarPDF);

function guardarProducto() {

    if (
        codigo.value === "" ||
        producto.value === "" ||
        categoria.value === "" ||
        precio.value === "" ||
        cantidad.value === ""
    ) {
        alert("Complete todos los campos");
        return;
    }

    let total = Number(precio.value) * Number(cantidad.value);

    let nuevoProducto = {
        codigo: codigo.value,
        producto: producto.value,
        categoria: categoria.value,
        precio: Number(precio.value),
        cantidad: Number(cantidad.value),
        total: total
    };

    productos.push(nuevoProducto);

    mostrarProductos();

    limpiarCampos();
}

function mostrarProductos() {

    tabla.innerHTML = "";

    let sumaInventario = 0;

    productos.forEach((p, index) => {

        sumaInventario += p.total;

        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${p.codigo}</td>
                <td>${p.producto}</td>
                <td>${p.categoria}</td>
                <td>L. ${p.precio.toFixed(2)}</td>
                <td>${p.cantidad}</td>
                <td>L. ${p.total.toFixed(2)}</td>
            </tr>
        `;
    });

    totalInventario.textContent =
        `Total del inventario: L. ${sumaInventario.toFixed(2)}`;
}

function limpiarCampos() {

    codigo.value = "";
    producto.value = "";
    categoria.value = "";
    precio.value = "";
    cantidad.value = "";
}

function generarPDF() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("REPORTE DE INVENTARIO", 60, 15);

    let datos = [];

    let totalGeneral = 0;

    productos.forEach((p, index) => {

        datos.push([
            index + 1,
            p.codigo,
            p.producto,
            p.categoria,
            "L. " + p.precio.toFixed(2),
            p.cantidad,
            "L. " + p.total.toFixed(2)
        ]);

        totalGeneral += p.total;
    });

    doc.autoTable({
        head: [[
            "No.",
            "Código",
            "Producto",
            "Categoría",
            "Precio",
            "Cantidad",
            "Total"
        ]],
        body: datos,
        startY: 30
    });

    doc.text(
        "TOTAL DEL INVENTARIO: L. " +
        totalGeneral.toFixed(2),
        14,
        doc.lastAutoTable.finalY + 15
    );

    doc.save("ReporteInventario.pdf");
}