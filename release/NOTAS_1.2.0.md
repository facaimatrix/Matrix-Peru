# MatrixPro Peru 1.2.0

## Novedades

- **Composición de especies en la Vista del Rodal:** además de la mezcla de géneros de la ecozona, puede indicar un género dominante con su porcentaje (100 % = monocultivo) o pegar una lista propia de géneros y porcentajes. Se agregaron formas de *Eucalyptus* y *Pinus*. Solo cambia el dibujo: el crecimiento, la mortalidad, el reclutamiento y la cosecha no usan especies.
- **Rotación automática:** en la vista en perspectiva, la cámara gira alrededor del rodal (una vuelta cada 30 segundos). El video también gira y el GIF da hasta una vuelta completa.
- **Vista del Rodal más compacta:** menos cielo, la cámara se ajusta al rodal y los controles están al lado de la imagen, de modo que se ven sin desplazarse. Los videos ahora miden 1200 × 550 o 1920 × 880.
- **Botón Reiniciar:** arriba a la derecha; previa confirmación, borra los datos ingresados y los resultados para empezar de cero.

## Correcciones

- **Mapa:** ya no queda desplazado ni deja de responder al volver a Parámetros de Entrada después de cambiar el tamaño de la ventana.
- **Datos de autocompletado:** la base de datos es una cuadrícula de estimaciones (cada 0,025°, unos 2,8 km), no parcelas medidas. La aplicación y el manual ya no las llaman parcelas, y el mensaje de autocompletado indica que el rodal es una estimación.

Los resultados numéricos de las simulaciones no cambian respecto a 1.1.0 para los mismos datos de entrada.

## Para tener en cuenta

- El rodal autocompletado tiene la distribución diamétrica promedio de su zona ecológica; si tiene datos de campo, ingréselos manualmente. No hay puntos de datos al sur de 15,3° S.
- La máscara forestal es estricta: alrededor del 30 % de los puntos de la base de datos (cerca de la mitad en zonas montañosas) quedan fuera. Puede elegir un punto cercano o ingresar el rodal manualmente.
- Las alturas de *Pinus* son las promedio de la ecozona, porque el inventario solo tiene 7 árboles de ese género.
- Se necesita conexión a Internet para el mapa y los gráficos.
- Los instaladores no tienen firma digital; Windows o el antivirus pueden mostrar una advertencia.

## Archivos

| Archivo | Descripción |
|---|---|
| `MatrixPro Peru_1.2.0_x64-setup.exe` | Instalador para Windows (recomendado; no requiere permisos de administrador) |
| `MatrixPro Peru_1.2.0_x64_en-US.msi` | Instalador MSI para Windows |
| `MatrixPro_Peru_Guia_de_Uso.pdf` | Manual de uso |

Requiere Windows 10 u 11 (64 bits). No es necesario instalar R.

SHA-256:

```
7480a6e9eb448d7bfe8b5e4b809bf014bb1d466b4e1459321395c9f3db5e38e8  MatrixPro Peru_1.2.0_x64-setup.exe
b80457695b156542fc04c93fbc5aac917a163ad169f6f9baa60ac71c34ba0d3e  MatrixPro Peru_1.2.0_x64_en-US.msi
```
