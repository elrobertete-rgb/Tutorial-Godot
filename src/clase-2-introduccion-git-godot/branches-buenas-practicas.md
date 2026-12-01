# Ramas de Git

Las ramas copian la totalidad o una parte del código del repositorio con el fin de trabajar en forma paralela sin tener que ensuciar la rama principal (main) de trabajo.

## Crear una rama o cambiarse a otra

Para crear una rama nueva y moverte a ella en el mismo paso:

```bash
git checkout -b nombre-de-la-rama
```

Si la rama ya existe y solo querés cambiarte a ella, se usa el comando `checkout` (o `switch`, la versión más nueva y recomendada):

```bash
git checkout nombre-de-la-rama
```

Igual que con main, a las ramas también se les puede hacer pull para traer cambios que otro desarrollador subió a esa misma rama:

```bash
git pull
```

## Ejemplo de ramas

![Ejemplo Ramas](../images/img-clase2/rama-ejemplo.jpg)

## Consideraciones

- Nunca se debe subir algo que no pueda ejecutarse, así no se molesta a los demás miembros del equipo.
- En proyectos grandes los cambios que se manden al repositorio para que impacten (pull requests) pueden estar sujetos a aprobación de desarrolladores más experimentados.
- El archivo .gitignore permite especificar qué extensiones de archivo no se subirán con el fin de ahorrar espacio en el repositorio remoto.
- Las tareas para los desarrolladores (reportar/solucionar bugs, agregar features) pueden ser asignadas desde la página que hostea al repositorio remoto.
- Los commits deben ser atómicos y con una descripción acorde.
