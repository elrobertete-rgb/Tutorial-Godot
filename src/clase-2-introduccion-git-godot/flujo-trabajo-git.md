# ¿Cómo trabajar en GIT?

Primero debemos crear un repositorio remoto desde la web si el proyecto no tiene y otorgar permisos para que los desarrolladores del equipo puedan clonarlo a sus máquinas e interactuar con el mismo.

## Clonar el repositorio

Para clonarlo, le tenés que pasar a Git la URL del repositorio y una carpeta en tu computadora donde se va a guardar:

```bash
git clone https://github.com/usuario/nombre-del-repositorio.git
```

Si ya tenías el repositorio clonado, primero hacé "fetch" para revisar si algún compañero subió cambios antes que vos:

```bash
git fetch
```

Si hubo cambios nuevos, podés fusionarlos con tu repositorio local ("merge"). Si aparece un conflicto (por ejemplo, dos personas editaron la misma línea de un archivo), Git te va a pedir que elijas cuál versión dejar: la que vino del repositorio remoto o la que tenías en tu computadora.

> Fetch + Merge = Pull. En la práctica, casi siempre vas a usar directamente:

```bash
git pull
```

## Trabajar en el juego

A medida que trabajás en el juego, vas generando cambios: agregás, borrás o modificás archivos. Git detecta esos cambios y los marca como listos para guardarse en el próximo commit ("staged"):

```bash
git add .
```

Si te das cuenta de que algo salió mal, podés revertir esos cambios ("revert") antes de seguir.

Una vez que tus cambios están listos, hacé un commit con un mensaje descriptivo para que se guarden en tu historial local:

```bash
git commit -m "Agrego sistema de salto del jugador"
```

## Subir los cambios: push

Al terminar el commit, hacé un "push" para enviar tus cambios al repositorio remoto y actualizarlo para todo el equipo:

```bash
git push
```

Si justo alguien más subió cambios a alguno de los archivos que vas a subir, primero vas a tener que bajarlos (pull) antes de poder subir los tuyos. Esto es lo que mantiene el trabajo en equipo ordenado.

## Diagrama simplificado

![diagrama](../images/img-clase2/diapo75.png)
