# Validación de resultados y salidas

## Objetivo del sistema

Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.

---

## Observación inicial

Al ingresar `Lunes`, `10`, `20` y `Ana`, el sistema muestra un mensaje de éxito con el total reportado. La salida es clara y ahora el cálculo se realiza correctamente porque los valores se convierten a número antes de sumarlos.

---

## Tabla de pruebas

| N° | Datos ingresados | Resultado esperado | Resultado obtenido | ¿Cumple? | Interpretación |
|---|---|---|---|---|---|
| 1 | Lunes, leche 10, maíz 20, Ana | Éxito | Éxito | Sí | La entrada es válida y el sistema procesa el registro correctamente. |
| 2 | Día vacío, leche 10, maíz 20, Ana | Error | Error | Sí | Falta un campo obligatorio. |
| 3 | Martes, leche abc, maíz 20, Luis | Error | Error | Sí | La cantidad de leche no es numérica. |
| 4 | Miércoles, leche -5, maíz 15, Marta | Error | Error | Sí | No se permiten cantidades negativas. |
| 5 | Jueves, leche 0, maíz 12, Pedro | Advertencia | Advertencia | Sí | El sistema acepta la entrada, pero avisa que una cantidad es cero. |
| 6 | Viernes, leche 3, maíz 8, Sofía | Advertencia | Advertencia | Sí | La producción es baja y conviene revisarla. |
| 7 | Sábado, leche 99999, maíz 2000, Elena | Advertencia | Advertencia | Sí | El sistema detecta una cantidad inusualmente alta. |

---

## Mensajes interpretados

1. Mensaje: `Error: la leche y el maíz deben ser números válidos.`
   - Interpretación: el sistema rechazó la entrada porque uno de los campos numéricos contenía texto.

2. Mensaje: `Advertencia: la producción es baja. Total registrado: 11.`
   - Interpretación: el sistema aceptó los datos, pero indicó que el resultado merece revisión por ser bajo.

---

## Mejora aplicada en el código

La mejora principal se aplicó en `js/app.js`, especialmente en `procesarRegistro()`, `interpretarMensaje()` y `validarObjetivo()`.
Ahora el sistema valida campos vacíos, convierte las cantidades a número, rechaza datos negativos y distingue entre error, advertencia y éxito.

---

## Conclusión

Después de los cambios, el sistema sí cumple el objetivo funcional.
La salida ahora es más clara, el cálculo es correcto y la comparación entre resultado esperado y obtenido funciona en los casos de prueba.
