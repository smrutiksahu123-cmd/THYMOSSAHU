#!/bin/bash
# to find out which images are not referenced at all

IMG_DIR="public/img"
UNUSED_DIR="$IMG_DIR/unused"
USED_LIST=$(mktemp)
ALL_LIST=$(mktemp)
UNUSED_LIST=$(mktemp)

echo "🔍 Scanning project files for used images..."
# Match full /img/... paths and bare filenames
grep -rhoE '(/img/)?[a-zA-Z0-9._-]+\.(png|jpg|jpeg|gif|svg|webp|avif)' src | sort | uniq | sed 's|.*/||' > "$USED_LIST"

echo "📂 Listing all images in $IMG_DIR..."
find "$IMG_DIR" -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.svg' -o -iname '*.webp' -o -iname '*.avif' \) | while read -r full_path; do
  filename=$(basename "$full_path")
  echo "$filename|$full_path" >> "$ALL_LIST"
done

echo ""
echo "🧹 Comparing and moving unused images to $UNUSED_DIR ..."

mkdir -p "$UNUSED_DIR"
moved_count=0

while IFS='|' read -r filename full_path; do
  if ! grep -q "^$filename$" "$USED_LIST"; then
    mv "$full_path" "$UNUSED_DIR/"
    echo "   ↳ Moved $filename → /img/unused/"
    ((moved_count++))
  fi
done < "$ALL_LIST"

echo ""
echo "✅ $moved_count unused image(s) moved to /img/unused."

# Cleanup
rm "$USED_LIST" "$ALL_LIST" "$UNUSED_LIST"
