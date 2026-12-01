<!-- markdownlint-disable-next-line MD041 -->

Con todas las escenas armadas y el `game_manager` configurado, ya se puede probar el resultado:

1. Abrir la escena `game_manager`.
2. Ir a **Proyecto → Configuración del Proyecto → Ejecutar** y verificar que la **Escena Principal** sea `game_manager.tscn` (así, al presionar F5, es la primera escena que carga).
3. Presionar **F5** (o el botón ▶️ arriba a la derecha) para ejecutar el proyecto completo.

Si todo está bien configurado, debería aparecer el jugador en primera persona, los tres bots persiguiéndolo, el contador de tiempo en pantalla, y el disparo (raycasting o proyectiles) debería hacerles daño hasta eliminarlos.

![gif](../images/img-clase5/PrimeraPersona.gif)
