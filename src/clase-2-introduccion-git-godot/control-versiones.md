# Sistema de control de versiones

Un sistema de control de versiones, también conocido como VCS, permite gestionar los cambios realizados sobre archivos y carpetas durante el desarrollo de un proyecto.

Su función principal es registrar el historial de modificaciones, permitiendo volver a versiones anteriores, comparar cambios y coordinar el trabajo entre varias personas.

## ¿Por qué es importante?

Un sistema de control de versiones ayuda a resolver situaciones como:

- La computadora deja de funcionar.
- Varias personas trabajan sobre el mismo proyecto.
- Se quieren proteger los archivos importantes.
- Se guardaron cambios incorrectos.
- Se necesita acceder a una versión anterior.
- Se desea ver qué cambios hizo una persona específica.
- Se quiere probar una idea sin afectar la versión principal.

## Tipos de VCS

Existen dos tipos principales de sistemas de control de versiones:

| Tipo         | Descripción                                                           |
| ------------ | --------------------------------------------------------------------- |
| Centralizado | Los archivos y el historial se encuentran en un servidor central.     |
| Distribuido  | Cada máquina tiene una copia completa del repositorio y su historial. |

## VCS Centralizado

En un sistema centralizado, todos los desarrolladores trabajan conectándose a un servidor principal.

![vcs-centralizado](../images/img-clase2/diapo76.png)

**Ventajas del sistema centralizado**

- Es más fácil de administrar.
- Permite saber en qué está trabajando el resto del equipo.
- Las máquinas cliente requieren menos espacio.
- Es más difícil que el código se divulgue.
- Es común en estudios grandes de videojuegos, por ejemplo con herramientas como Perforce.

## VCS Distribuido

En un sistema distribuido, cada desarrollador tiene una copia completa del repositorio.

![vcs-distribuido](../images/img-clase2/diapo77.png)

**Ventajas del sistema distribuido**

- El trabajo no se interrumpe si el servidor remoto está caído.
- Si el servidor se rompe, el repositorio sigue existiendo en las máquinas locales.
- Se necesitan menos conexiones constantes al servidor remoto.
- Los repositorios pueden mantenerse más limpios y estables.
- Permite compartir cambios con algunos miembros del equipo antes de publicarlos para todos.
