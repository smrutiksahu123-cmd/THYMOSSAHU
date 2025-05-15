#!/bin/bash
# generate a list of unused components for cleaning up the application

COMPONENTS_DIR="src/components"
USED_PATHS_FILE=$(mktemp)

echo "🔍 Scanning screens for imported component paths..."
echo ""

# Build the set of used component paths
find src/screens -type f -name "*.tsx" | while read screen_file; do
grep -oE 'from\s+["'"'"']([^"'"'"']*components[^"'"'"']+)["'"'"']' "$screen_file" | while read -r line; do
  import_path=$(echo "$line" | sed -E 's/from\s+["'"'"']([^"'"'"']+)["'"'"']/\1/')
  normalized=$(echo "$import_path" | sed -E 's|.*components|/components|' | sed 's|["'\'' ]||g')
  echo "$normalized" >> "$USED_PATHS_FILE"
done

done

# Deduplicate
sort "$USED_PATHS_FILE" | uniq > "${USED_PATHS_FILE}_uniq"
mv "${USED_PATHS_FILE}_uniq" "$USED_PATHS_FILE"

echo "🔎 Comparing against actual .tsx files under $COMPONENTS_DIR..."
echo ""

# Loop through all components
find "$COMPONENTS_DIR" -type f -name "*.tsx" | while read component_file; do
  # Normalize path to /components/... form
  rel_path=$(echo "$component_file" | sed -E 's|^src||; s|\.tsx$||')

  # Check if it was used
  if ! grep -q "^$rel_path\$" "$USED_PATHS_FILE"; then
    echo "🗑️ Unused: $component_file"
  fi
done

rm "$USED_PATHS_FILE"
