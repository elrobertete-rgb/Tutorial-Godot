function GDScript(hljs) {
  const KEYWORDS = {
    keyword:
      "and in not or self as assert breakpoint class class_name extends is " +
      "func setget signal tool yield const enum export onready static var " +
      "break continue if elif else for pass return match while " +
      "remote sync master puppet remotesync mastersync puppetsync await",
    type:
      "bool int float String StringName NodePath Variant void " +
      "Vector2 Vector2i Vector3 Vector3i Vector4 Vector4i " +
      "Rect2 Rect2i Transform2D Transform3D Plane Quaternion Basis Color RID " +
      "Object Dictionary Array Signal Callable " +
      "PackedByteArray PackedInt32Array PackedInt64Array PackedFloat32Array " +
      "PackedFloat64Array PackedStringArray PackedVector2Array PackedVector3Array PackedColorArray " +
      "Quat Transform PoolByteArray PoolIntArray PoolRealArray PoolStringArray " +
      "PoolVector2Array PoolVector3Array PoolColorArray " +
      "Node Node2D Node3D CanvasItem CanvasLayer Control Label Button TextureRect " +
      "Sprite2D Sprite3D AnimatedSprite2D AnimationPlayer AnimationTree " +
      "CharacterBody2D CharacterBody3D RigidBody2D RigidBody3D StaticBody2D StaticBody3D " +
      "Area2D Area3D CollisionShape2D CollisionShape3D Timer Camera2D Camera3D " +
      "Theme Resource PackedScene Tween SceneTree Viewport World2D World3D " +
      "Input Time OS Engine ResourceLoader ProjectSettings " +
      "ConfigFile FileAccess DirAccess JSON Marshalls",
    literal:
      "true false null OK PI TAU INF NAN " +
      "ERR_FILE_NOT_FOUND ERR_PARSE_ERROR ERR_INVALID_DATA ERR_CANT_OPEN"
  };

  // Cualquier identificador seguido de "(" se pinta como llamada a función
  // (celeste), sea una función propia del proyecto o una del motor.
  const FUNCTION_CALL = {
    className: "built_in",
    begin: /\b[A-Za-z_]\w*(?=\()/
  };

  const NUMBER = hljs.NUMBER_MODE;
  const STRING = hljs.QUOTE_STRING_MODE;
  const COMMENT = hljs.HASH_COMMENT_MODE;
  const DOC_COMMENT = { className: "comment", begin: /"""/, end: /"""/ };
  const ANNOTATION = { className: "meta", begin: /@\w+/ };

  // Símbolo completo, para uso a nivel raíz (fuera de func/class).
  const SYMBOL = {
    className: "symbol",
    begin: /(->|:=|==|!=|<=|>=|:|=|<|>|\+|-|\*|\/|%)/
  };
  // Versión SIN ":" para usar dentro de func/class/parámetros: si esta
  // regla capturara el ":", el "end" del modo padre (que también busca
  // ":") nunca se dispararía y el modo se tragaría el resto del archivo.
  const SYMBOL_NO_COLON = {
    className: "symbol",
    begin: /(->|:=|==|!=|<=|>=|=|<|>|\+|-|\*|\/|%)/
  };

  const PARAMS = {
    className: "params",
    begin: /\(/,
    end: /\)/,
    keywords: KEYWORDS,
    contains: [NUMBER, STRING, ANNOTATION, SYMBOL_NO_COLON, FUNCTION_CALL]
  };

  const FUNC_DEF = {
    className: "function",
    beginKeywords: "func",
    end: /:/,
    excludeEnd: false,
    keywords: KEYWORDS,
    contains: [hljs.UNDERSCORE_TITLE_MODE, PARAMS, SYMBOL_NO_COLON, NUMBER, STRING]
  };

  const CLASS_DEF = {
    className: "class",
    beginKeywords: "class class_name",
    end: /:|$/,
    keywords: KEYWORDS,
    contains: [hljs.UNDERSCORE_TITLE_MODE, SYMBOL_NO_COLON]
  };

  return {
    aliases: ["godot", "gdscript"],
    keywords: KEYWORDS,
    contains: [
      NUMBER,
      COMMENT,
      DOC_COMMENT,
      STRING,
      ANNOTATION,
      SYMBOL,
      FUNC_DEF,
      CLASS_DEF,
      FUNCTION_CALL
    ]
  };
}

hljs.registerLanguage("gdscript", GDScript);

// mdBook ya corrió el highlighting antes de que este script
// registrara el lenguaje "gdscript". Volvemos a pasar hljs
// sobre los bloques que quedaron sin colorear.
document.querySelectorAll("code.language-gdscript").forEach(function (block) {
  delete block.dataset.highlighted;
  if (typeof hljs.highlightElement === "function") {
    hljs.highlightElement(block);
  } else if (typeof hljs.highlightBlock === "function") {
    hljs.highlightBlock(block);
  }
});
