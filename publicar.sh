#!/usr/bin/env bash
# Publica este sitio en GitHub Pages.
#
# Uso:
#   GH_TOKEN=github_pat_xxx ./publicar.sh
#
# Crea el repo si no existe, sube el contenido y activa Pages.
# El token necesita permiso "Contents: Read and write" y "Pages: Read and write"
# sobre el repositorio.
set -euo pipefail

USUARIO="${GH_USER:-jvaingenieriaconstruccion-beep}"
REPO="${GH_REPO:-orbita}"
API="https://api.github.com"

if [ -z "${GH_TOKEN:-}" ]; then
  echo "Falta GH_TOKEN." >&2
  echo "Ejemplo: GH_TOKEN=github_pat_xxx ./publicar.sh" >&2
  exit 1
fi

auth=(-H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2022-11-28")

echo "1/4 · Comprobando el repositorio $USUARIO/$REPO"
if curl -sf "${auth[@]}" "$API/repos/$USUARIO/$REPO" >/dev/null; then
  echo "   ya existe"
else
  curl -sS -X POST "${auth[@]}" "$API/user/repos" \
    -d "{\"name\":\"$REPO\",\"description\":\"Recursos de Órbita: sistema visual y taller de DSH\",\"homepage\":\"https://$USUARIO.github.io/$REPO/\",\"private\":false}" >/dev/null
  echo "   creado"
fi

echo "2/4 · Subiendo el sitio"
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$USUARIO/$REPO.git"
if ! git push -u origin main 2>/dev/null; then
  echo "ERROR: el repositorio ya tiene contenido incompatible." >&2
  echo "Si quieres reemplazarlo: git push -u origin main --force" >&2
  git remote set-url origin "https://github.com/$USUARIO/$REPO.git"
  exit 1
fi
git remote set-url origin "https://github.com/$USUARIO/$REPO.git"

echo "3/4 · Activando GitHub Pages"
if curl -sf "${auth[@]}" "$API/repos/$USUARIO/$REPO/pages" >/dev/null; then
  echo "   ya estaba activo"
else
  curl -sS -X POST "${auth[@]}" "$API/repos/$USUARIO/$REPO/pages" \
    -d '{"source":{"branch":"main","path":"/"}}' >/dev/null
  echo "   activado"
fi

echo "4/4 · Esperando a que se publique"
for _ in $(seq 1 40); do
  estado=$(curl -s "${auth[@]}" "$API/repos/$USUARIO/$REPO/pages" \
    | python3 -c "import sys,json;print(json.load(sys.stdin).get('status',''))" 2>/dev/null || true)
  [ "$estado" = "built" ] && break
  sleep 6
done

echo
echo "Listo: https://$USUARIO.github.io/$REPO/"
